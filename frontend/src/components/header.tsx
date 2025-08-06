import { Link, useLocation } from "react-router-dom";
import Logo from "@/components/navbar-components/logo";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Navigation links array to be used in both desktop and mobile menus
const navigationLinks = [
  { href: "/", label: "Home", active: false },
  { href: "/dashboard", label: "Dashboard", active: false },
  { href: "#features", label: "Features", active: false },
  { href: "#pricing", label: "Pricing", active: false },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50 px-3 sm:px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
        {/* Left side */}
        <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1">
          {/* Mobile menu trigger */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className="group size-8 md:hidden flex-shrink-0"
                variant="ghost"
                size="icon"
              >
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-48 p-1 md:hidden">
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-start gap-0">
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index} className="w-full">
                      <Link
                        to={link.href}
                        className="py-2.5 px-3 text-sm font-medium w-full text-left block hover:bg-gray-100 rounded"
                      >
                        {link.label}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>
          {/* Main nav */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 min-w-0">
            <Link
              to="/"
              className="text-primary hover:text-primary/90 transition-colors flex-shrink-0"
            >
              <Logo />
            </Link>
            {/* Navigation menu */}
            <NavigationMenu className="max-md:hidden">
              <NavigationMenuList className="gap-1">
                {navigationLinks.map((link, index) => (
                  <NavigationMenuItem key={index}>
                    <Link
                      to={link.href}
                      className={`py-2 px-2 lg:px-3 text-sm lg:text-base font-medium transition-colors rounded-md hover:bg-blue-50 whitespace-nowrap ${
                        location.pathname === link.href
                          ? "text-blue-600 bg-blue-50"
                          : "text-gray-700 hover:text-blue-600"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
        {/* Right side */}
        <div className="flex items-center gap-1 sm:gap-2 lg:gap-3 flex-shrink-0">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-sm lg:text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 px-2 sm:px-3 lg:px-4 hidden sm:inline-flex"
          >
            <a href="#">Sign In</a>
          </Button>
          <Button
            asChild
            size="sm"
            className="text-sm lg:text-base font-medium bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 lg:px-6 py-2 h-9 lg:h-10 whitespace-nowrap"
          >
            <Link to="/dashboard">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
