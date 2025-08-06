import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Send, User, Bot, Copy, ThumbsUp, ThumbsDown } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

interface ChatInterfaceProps {
  uploadedFiles: string[];
}

// Helper function to format text with basic markdown-like formatting
const formatContent = (content: string) => {
  // Split content into lines for processing
  const lines = content.split("\n");
  const formattedLines = lines.map((line, index) => {
    // Handle headers
    if (line.startsWith("# ")) {
      return (
        <h3 key={index} className="text-lg font-bold mb-2 mt-3 text-gray-900">
          {line.substring(2)}
        </h3>
      );
    }
    if (line.startsWith("## ")) {
      return (
        <h4
          key={index}
          className="text-base font-semibold mb-1 mt-2 text-gray-800"
        >
          {line.substring(3)}
        </h4>
      );
    }

    // Handle bullet points
    if (line.startsWith("• ") || line.startsWith("- ")) {
      return (
        <li key={index} className="ml-4 mb-1 text-gray-700">
          {line.substring(2)}
        </li>
      );
    }

    // Handle numbered lists
    if (/^\d+\.\s/.test(line)) {
      return (
        <li key={index} className="ml-4 mb-1 text-gray-700 list-decimal">
          {line.replace(/^\d+\.\s/, "")}
        </li>
      );
    }

    // Handle bold text **text**
    if (line.includes("**")) {
      const parts = line.split("**");
      return (
        <p key={index} className="mb-2 text-gray-700">
          {parts.map((part, i) =>
            i % 2 === 1 ? (
              <strong key={i} className="font-semibold">
                {part}
              </strong>
            ) : (
              part
            )
          )}
        </p>
      );
    }

    // Handle empty lines
    if (line.trim() === "") {
      return <div key={index} className="h-2" />;
    }

    // Regular paragraphs
    return (
      <p key={index} className="mb-2 text-gray-700 leading-relaxed">
        {line}
      </p>
    );
  });

  return <div className="space-y-1">{formattedLines}</div>;
};

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  uploadedFiles,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (uploadedFiles.length > 0 && messages.length === 0) {
      // Add welcome message when documents are uploaded
      const welcomeMessage: Message = {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: `🎉 **Great! Your document${
          uploadedFiles.length > 1 ? "s have" : " has"
        } been successfully processed.**

I'm powered by **Groq's lightning-fast AI** and I'm ready to help you analyze your document content. I can:

• **Summarize** key information and findings
• **Extract** specific data points and recommendations  
• **Answer** detailed questions about the content
• **Explain** complex concepts in simple terms
• **Find** connections between different sections

**What would you like to know about your document${
          uploadedFiles.length > 1 ? "s" : ""
        }?**`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [uploadedFiles, messages.length]);

  useEffect(() => {
    // Only scroll to bottom when new messages are added, not during streaming content updates
    scrollToBottom();
  }, [messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim() || isLoading || uploadedFiles.length === 0) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    const assistantMessageId = `assistant-${Date.now()}`;
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/v1/documents/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: userMessage.content,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let accumulatedContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();

              if (data === "[DONE]") {
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, isStreaming: false }
                      : msg
                  )
                );
                // Scroll to bottom when streaming is complete
                setTimeout(scrollToBottom, 100);
                break;
              }

              if (data && data !== "") {
                // Backend sends chunks with proper spacing, add them directly
                accumulatedContent += data;

                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, content: accumulatedContent.trim() }
                      : msg
                  )
                );
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content:
                  "Sorry, I encountered an error while processing your question. Please try again.",
                isStreaming: false,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [inputValue]);

  if (uploadedFiles.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg border border-gray-200">
        <div className="text-center">
          <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Document Uploaded
          </h3>
          <p className="text-gray-500">
            Upload a document to start asking questions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-[500px] max-h-[700px] bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Assistant</h3>
              <p className="text-xs text-gray-600">Powered by Groq</p>
            </div>
          </div>
          {uploadedFiles.length > 0 && (
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">
                {uploadedFiles.length} document
                {uploadedFiles.length > 1 ? "s" : ""} ready
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-4 py-3 ${
                message.role === "user"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white border border-gray-200 text-gray-900 shadow-sm"
              }`}
            >
              <div className="flex items-start space-x-3">
                {message.role === "assistant" && (
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <Bot className="h-3 w-3 text-blue-600" />
                  </div>
                )}
                {message.role === "user" && (
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-0.5">
                    <User className="h-3 w-3 text-white" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  {message.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none">
                      {formatContent(message.content)}
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  )}
                  {message.isStreaming && (
                    <div className="flex items-center mt-2">
                      <div className="flex space-x-1">
                        <div
                          className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        ></div>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">
                        AI is thinking...
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {message.role === "assistant" &&
                !message.isStreaming &&
                message.content && (
                  <div className="flex items-center justify-end space-x-1 mt-3 pt-2 border-t border-gray-100">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(message.content)}
                      className="h-7 px-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                      title="Copy response"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-gray-400 hover:text-green-600 hover:bg-green-50"
                      title="Good response"
                    >
                      <ThumbsUp className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-gray-400 hover:text-red-600 hover:bg-red-50"
                      title="Poor response"
                    >
                      <ThumbsDown className="h-3 w-3" />
                    </Button>
                  </div>
                )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex space-x-3">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about your document..."
                className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 placeholder-gray-500"
                style={{ minHeight: "44px" }}
                disabled={isLoading}
              />
              {isLoading && (
                <div className="absolute right-3 top-3">
                  <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>
            <Button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="h-11 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Press Enter to send, Shift+Enter for new line</span>
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Groq AI Ready</span>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
