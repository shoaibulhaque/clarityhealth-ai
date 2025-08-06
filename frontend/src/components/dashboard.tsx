import { useState } from "react";
import DocumentUpload from "./document-upload";
import { ChatInterface } from "./chat-interface";
import { FileText, MessageCircle } from "lucide-react";

export default function Dashboard() {
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const handleUploadComplete = (fileName: string) => {
    setUploadedFiles((prev) => [...prev, fileName]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-3">
            <h1 className="text-3xl font-bold text-gray-900">
              AI Document Analysis
            </h1>
            <div className="flex items-center space-x-2 px-3 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-blue-700">
                Powered by Groq
              </span>
            </div>
          </div>
          <p className="text-lg text-gray-600">
            Upload medical documents and get instant AI-powered insights with
            lightning-fast responses from Groq's advanced language models.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid xl:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Document Upload */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Document Upload
              </h2>
            </div>

            <DocumentUpload onUploadComplete={handleUploadComplete} />

            {/* Document Status */}
            {uploadedFiles.length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-800">
                    Documents Ready
                  </span>
                </div>
                <p className="text-sm text-green-700 mt-1">
                  {uploadedFiles.length} document
                  {uploadedFiles.length > 1 ? "s" : ""}{" "}
                  {uploadedFiles.length > 1 ? "have" : "has"} been processed and{" "}
                  {uploadedFiles.length > 1 ? "are" : "is"} ready for analysis.
                </p>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">
                How it works:
              </h3>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Upload a PDF document (max 10MB)</li>
                <li>Our AI processes and indexes the content</li>
                <li>Ask questions in the chat interface</li>
                <li>Get instant, accurate answers based on your document</li>
              </ol>
            </div>

            {/* Sample Questions - moved here and made responsive */}
            {uploadedFiles.length > 0 && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 mb-3 flex items-center">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Try these example questions:
                </h3>
                <div className="grid gap-2">
                  <button className="text-left text-sm text-blue-700 hover:text-blue-800 hover:bg-blue-100 p-2 rounded-md transition-colors">
                    "What are the main findings and conclusions?"
                  </button>
                  <button className="text-left text-sm text-blue-700 hover:text-blue-800 hover:bg-blue-100 p-2 rounded-md transition-colors">
                    "Provide a detailed summary of key recommendations"
                  </button>
                  <button className="text-left text-sm text-blue-700 hover:text-blue-800 hover:bg-blue-100 p-2 rounded-md transition-colors">
                    "List all medications, dosages, and contraindications"
                  </button>
                  <button className="text-left text-sm text-blue-700 hover:text-blue-800 hover:bg-blue-100 p-2 rounded-md transition-colors">
                    "Explain the methodology used in this research"
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Chat Interface */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <MessageCircle className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">AI Chat</h2>
            </div>

            <div className="min-h-[600px]">
              <ChatInterface uploadedFiles={uploadedFiles} />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Smart Document Processing
            </h3>
            <p className="text-gray-600">
              Advanced AI extracts and understands content from medical
              documents with high accuracy using state-of-the-art NLP.
            </p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Natural Language Q&A
            </h3>
            <p className="text-gray-600">
              Ask questions in plain English and get precise, well-formatted
              answers powered by Groq's lightning-fast inference.
            </p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <div className="h-6 w-6 text-purple-600 flex items-center justify-center font-bold text-lg">
                ⚡
              </div>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Lightning-Fast Responses
            </h3>
            <p className="text-gray-600">
              Experience blazing-fast AI responses with Groq's optimized
              hardware, delivering answers in milliseconds, not seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
