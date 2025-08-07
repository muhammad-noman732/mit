import { Link } from "wouter";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  ArrowRight 
} from "lucide-react";
import { Button } from "../ui/button";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-accent-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">MIT Programmer</h3>
                <p className="text-sm text-gray-400">Professional Solutions</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              We transform your business ideas into reality with cutting-edge mobile apps and web solutions. 
              Your trusted development partner for innovative digital experiences.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-accent-orange transition-colors cursor-pointer">
                <Facebook size={20} />
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-accent-orange transition-colors cursor-pointer">
                <Twitter size={20} />
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-accent-orange transition-colors cursor-pointer">
                <Linkedin size={20} />
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-accent-orange transition-colors cursor-pointer">
                <Instagram size={20} />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about-us" className="text-gray-300 hover:text-accent-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-300 hover:text-accent-orange transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-gray-300 hover:text-accent-orange transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/features" className="text-gray-300 hover:text-accent-orange transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/work-process" className="text-gray-300 hover:text-accent-orange transition-colors">
                  Work Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-accent-orange transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-300">Mobile App Development</li>
              <li className="text-gray-300">Web Development</li>
              <li className="text-gray-300">UI/UX Design</li>
              <li className="text-gray-300">E-commerce Solutions</li>
              <li className="text-gray-300">Digital Marketing</li>
              <li className="text-gray-300">Technical Consulting</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent-orange mt-1" />
                <div>
                  <p className="text-gray-300">128 City Road</p>
                  <p className="text-gray-300">London EC1V 2NX</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-accent-orange" />
                <p className="text-gray-300">+92 303 671 0864</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent-orange" />
                <p className="text-gray-300">info@mitprogrammer.com</p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="text-md font-semibold mb-3">Newsletter</h5>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-orange"
                />
                <Button className="bg-accent-orange hover:bg-orange-600 px-4">
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 MIT Programmer. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-accent-orange text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-accent-orange text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-accent-orange text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}