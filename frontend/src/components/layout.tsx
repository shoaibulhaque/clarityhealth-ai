import Header from "./header";
import { Footer } from "./ui/footer";
import { Github, Twitter, Linkedin } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const footerData = {
    logo: (
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
        <span className="text-white font-bold text-xl">C</span>
      </div>
    ),
    brandName: "ClarityHealth AI",
    socialLinks: [
      {
        icon: <Github className="h-5 w-5" />,
        href: "https://github.com",
        label: "GitHub",
      },
      {
        icon: <Twitter className="h-5 w-5" />,
        href: "https://twitter.com",
        label: "Twitter",
      },
      {
        icon: <Linkedin className="h-5 w-5" />,
        href: "https://linkedin.com",
        label: "LinkedIn",
      },
    ],
    mainLinks: [
      { href: "#", label: "Home" },
      { href: "#", label: "Features" },
      { href: "#", label: "Pricing" },
      { href: "#", label: "About" },
      { href: "#", label: "Contact" },
      { href: "#", label: "Documentation" },
      { href: "#", label: "API" },
      { href: "#", label: "Support" },
    ],
    legalLinks: [
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Terms of Service" },
      { href: "#", label: "Cookie Policy" },
      { href: "#", label: "Accessibility" },
    ],
    copyright: {
      text: "© 2025 ClarityHealth AI. All rights reserved.",
      license: "Licensed under MIT",
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer {...footerData} />
    </div>
  );
}
