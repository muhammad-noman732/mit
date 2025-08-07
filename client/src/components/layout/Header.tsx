import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "../ui/button";
import { 
  Menu, 
  X, 
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Clock
} from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { 
      name: "Pages", 
      href: "#",
      dropdown: [
        { name: "About Us", href: "/about-us" },
        { name: "Projects", href: "/projects" },
        { name: "Team", href: "/team" },
        { name: "Features", href: "/features" },
        { name: "Work Process", href: "/work-process" },
        { name: "Page Integration", href: "/page-integration" },
        { name: "Coming Soon", href: "/coming-soon" },
        { name: "Privacy Policy", href: "/privacy-policy" }
      ]
    },
    { 
      name: "Blog", 
      href: "#",
      dropdown: [
        { name: "Blog", href: "/blog" },
        { name: "Blog Details", href: "/blog/1" }
      ]
    },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between text-sm text-gray-600 dark:text-gray-300">
            <div className="flex flex-wrap items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Mail size={14} />
                <span>info@mitprogrammer.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={14} />
                <span>128 City Road, London EC1V 2NX</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={14} />
                <span>+92 303 671 0864</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={14} />
                <span>Mon–Fri: 10:00am – 09:00pm</span>
              </div>
            </div>
            <Button 
              className="bg-accent-orange hover:bg-orange-600 text-white text-sm px-4 py-1 h-auto"
              size="sm"
            >
              Join For Free Trial
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent-orange rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                MIT Programmer
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Professional Solutions
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <div className="relative">
                    <button className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
                      <span>{item.name}</span>
                      <ChevronDown size={16} />
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="py-2">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-accent-orange transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors ${
                      location === item.href ? "text-accent-orange" : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700">
            <div className="pt-4 space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div>
                      <div className="text-gray-700 dark:text-gray-300 font-medium py-2">
                        {item.name}
                      </div>
                      <div className="pl-4 space-y-1">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-accent-orange transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors ${
                        location === item.href ? "text-accent-orange" : ""
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}