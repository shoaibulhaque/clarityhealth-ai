import { Button } from "@/components/ui/button";

interface FooterProps {
  logo: React.ReactNode;
  brandName: string;
  socialLinks: Array<{
    icon: React.ReactNode;
    href: string;
    label: string;
  }>;
  mainLinks: Array<{
    href: string;
    label: string;
  }>;
  legalLinks: Array<{
    href: string;
    label: string;
  }>;
  copyright: {
    text: string;
    license?: string;
  };
}

export function Footer({
  logo,
  brandName,
  socialLinks,
  mainLinks,
  legalLinks,
  copyright,
}: FooterProps) {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col space-y-8 md:flex-row md:items-start md:justify-between md:space-y-0 mb-8 sm:mb-12">
          <a
            href="/"
            className="flex items-center gap-x-2 sm:gap-x-3"
            aria-label={brandName}
          >
            {logo}
            <span
              className="font-bold text-xl sm:text-2xl text-gray-900 tracking-tight"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              {brandName}
            </span>
          </a>
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-y-0">
            <p className="text-sm sm:text-base font-medium text-gray-600 sm:mr-4">
              Follow us:
            </p>
            <ul className="flex list-none space-x-3 sm:space-x-4">
              {socialLinks.map((link, i) => (
                <li key={i}>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 sm:h-11 sm:w-11 rounded-full border-gray-300 hover:border-gray-400 hover:bg-gray-100 transition-all duration-200"
                    asChild
                  >
                    <a href={link.href} target="_blank" aria-label={link.label}>
                      {link.icon}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 sm:pt-8 space-y-8 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0">
          <div className="lg:col-span-2">
            <nav>
              <h3
                className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {mainLinks.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-sm sm:text-base font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200 block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:mt-0">
            <h3
              className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Legal
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {legalLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-sm sm:text-base font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200 block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 sm:pt-8 mt-8 sm:mt-12">
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <div className="text-sm sm:text-base text-gray-600 font-medium">
              <div>{copyright.text}</div>
              {copyright.license && (
                <div className="mt-1 text-xs sm:text-sm text-gray-500">
                  {copyright.license}
                </div>
              )}
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-500">
                Made with ❤️ for healthcare professionals
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
