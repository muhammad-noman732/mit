import { Button } from "../ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Ideas Into Reality?
          </h2>
          <p className="text-xl text-orange-100 mb-8 leading-relaxed">
            Let's discuss your project and create something amazing together. 
            Get a free consultation and project estimate today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold group">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 text-lg">
              <Phone className="mr-2 w-5 h-5" />
              Call Us Now
            </Button>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-8 text-orange-100">
            <div className="flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              <span>info@mitprogrammer.com</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              <span>+92 303 671 0864</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}