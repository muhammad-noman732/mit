import { useState } from "react";
import { Link } from "wouter";
import { useTheme } from "@/components/ui/theme-provider";
import { Button } from "@/components/ui/button";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Code, Search, Moon, Sun, Menu, ChevronDown, Mail, MapPin, Phone, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const TopBar = () => (
  <div className="bg-gray-50 dark:bg-gray-800 py-2 text-sm hidden md:block">
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center">
        <div className="flex space-x-6">
          <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
            <Mail size={14} />
            <span>info@mitprogrammer.com</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
            <MapPin size={14} />
            <span>128 CITY ROAD LONDON EC1V 2NX</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
            <Phone size={14} />
            <span>+923036710864</span>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
          <Clock size={14} />
          <span>Mon-Fri: 10:00am - 09:00pm</span>
        </div>
      </div>
    </div>
  </div>
);

const MobileMenu = () => (
  <Sheet>
    <SheetTrigger asChild>
      <Button variant="ghost" size="icon" className="lg:hidden">
        <Menu className="h-5 w-5" />
      </Button>
    </SheetTrigger>
    <SheetContent side="right" className="w-[300px]">
      <div className="flex flex-col space-y-4 mt-8">
        <Link href="/" className="text-lg font-medium hover:text-accent-orange transition-colors">
          Home
        </Link>
        <Link href="/about-us" className="text-lg font-medium hover:text-accent-orange transition-colors">
          About Us
        </Link>
        <div className="space-y-2">
          <div className="text-lg font-medium text-gray-500">Pages</div>
          <div className="pl-4 space-y-2">
            <Link href="/projects" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Projects
            </Link>
            <Link href="/team" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Our Team
            </Link>
            <Link href="/features" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Features
            </Link>
            <Link href="/work-process" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Work Process
            </Link>
            <Link href="/page-integration" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Page Integration
            </Link>
            <Link href="/coming-soon" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Coming Soon
            </Link>
            <Link href="/privacy-policy" className="block text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
        <Link href="/blog" className="text-lg font-medium hover:text-accent-orange transition-colors">
          Blog
        </Link>
        <Link href="/contact" className="text-lg font-medium hover:text-accent-orange transition-colors">
          Contact
        </Link>
      </div>
    </SheetContent>
  </Sheet>
);

const DesktopNavigation = () => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors px-4 py-2">
          Home
        </Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link href="/about-us" className="text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors px-4 py-2">
          About Us
        </Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <NavigationMenuTrigger className="text-gray-700 dark:text-gray-300 hover:text-accent-orange">
          Pages
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <div className="w-48 p-2">
            <Link href="/projects">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Projects
              </NavigationMenuLink>
            </Link>
            <Link href="/team">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Our Team
              </NavigationMenuLink>
            </Link>
            <Link href="/features">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Features
              </NavigationMenuLink>
            </Link>
            <Link href="/work-process">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Work Process
              </NavigationMenuLink>
            </Link>
            <Link href="/page-integration">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Page Integration
              </NavigationMenuLink>
            </Link>
            <Link href="/coming-soon">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Coming Soon
              </NavigationMenuLink>
            </Link>
            <Link href="/privacy-policy">
              <NavigationMenuLink className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-accent-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                Privacy Policy
              </NavigationMenuLink>
            </Link>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors px-4 py-2">
          Blog
        </Link>
      </NavigationMenuItem>
      
      <NavigationMenuItem>
        <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-accent-orange transition-colors px-4 py-2">
          Contact
        </Link>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <TopBar />
      <header className="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="text-2xl font-bold text-primary-800 dark:text-accent-orange">
                <Code className="inline mr-2" size={24} />
                MIT Programmer
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex">
              <DesktopNavigation />
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              
              <Button 
                className="bg-accent-orange hover:bg-orange-600 text-white font-semibold px-6 py-2 hidden lg:flex"
                asChild
              >
                <a href="/contact">Join For Free Trial</a>
              </Button>
              
              <Button className="hidden sm:inline-flex gradient-accent text-white hover:shadow-lg transition-all duration-300">
                Join For Free Trial
              </Button>

              <MobileMenu />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
