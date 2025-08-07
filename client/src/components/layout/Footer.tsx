import { Link } from "wouter";
import { Code, Facebook, Twitter, Linkedin, Github, Mail, MapPin, Phone, Clock, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="text-2xl font-bold text-accent-orange">
                <Code className="inline mr-2" size={24} />
                MIT Programmer
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              We craft premium mobile apps with cutting-edge UI and smart AI integrations — built to impress and perform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-orange transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-orange transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-orange transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about-us" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="text-gray-400 hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/team" className="text-gray-400 hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="/features" className="text-gray-400 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/work-process" className="text-gray-400 hover:text-white transition-colors">Work Process</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Mobile Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">AI Integration</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Business Consultancy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Business Promotion</a></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="text-accent-orange mt-1 mr-3 flex-shrink-0" size={16} />
                <div>
                  <div className="text-gray-300">128 City Road,</div>
                  <div className="text-gray-300">London EC1V 2NX</div>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="text-accent-orange mr-3 flex-shrink-0" size={16} />
                <a href="mailto:info@mitprogrammer.com" className="text-gray-300 hover:text-white transition-colors">
                  info@mitprogrammer.com
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="text-accent-orange mr-3 flex-shrink-0" size={16} />
                <a href="tel:+923036710864" className="text-gray-300 hover:text-white transition-colors">
                  +92 303 671 0864
                </a>
              </div>
              <div className="flex items-start">
                <Clock className="text-accent-orange mt-1 mr-3 flex-shrink-0" size={16} />
                <div className="text-gray-300">
                  Mon–Fri: 10:00am – 09:00pm
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 MIT PROGRAMMER LTD. All rights reserved. | UK-registered company no: 16413770 | Registered April 28, 2025 | Directors: Mujahid Hussain, Muhammad Irfan (Pakistani nationals)
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
