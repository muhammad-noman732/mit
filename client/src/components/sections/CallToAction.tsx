import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

interface CallToActionProps {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  variant?: "primary" | "secondary";
}

export function CallToAction({ 
  title = "Ready to Transform Your Ideas into Reality?",
  subtitle = "Let's build something amazing together. Get started with your mobile app development project today.",
  primaryButtonText = "Start Your Project",
  primaryButtonLink = "/contact",
  secondaryButtonText = "Schedule a Call",
  secondaryButtonLink = "/contact",
  variant = "primary"
}: CallToActionProps) {
  const bgClass = variant === "primary" 
    ? "gradient-primary text-white" 
    : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700";

  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl lg:text-4xl font-bold mb-6 ${
            variant === "primary" ? "text-white" : "text-gray-900 dark:text-white"
          }`}>
            {title}
          </h2>
          <p className={`text-lg mb-10 leading-relaxed ${
            variant === "primary" ? "text-gray-200" : "text-gray-600 dark:text-gray-300"
          }`}>
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              asChild 
              size="lg" 
              className={`${
                variant === "primary" 
                  ? "bg-white text-primary-900 hover:bg-gray-100" 
                  : "bg-accent-orange text-white hover:bg-orange-600"
              } font-semibold px-8 py-3`}
            >
              <a href={primaryButtonLink} className="inline-flex items-center">
                <MessageCircle className="mr-2" size={20} />
                {primaryButtonText}
                <ArrowRight className="ml-2" size={20} />
              </a>
            </Button>

            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className={`${
                variant === "primary" 
                  ? "border-white text-white hover:bg-white hover:text-primary-900" 
                  : "border-accent-orange text-accent-orange hover:bg-accent-orange hover:text-white"
              } font-semibold px-8 py-3`}
            >
              <a href={secondaryButtonLink} className="inline-flex items-center">
                <Phone className="mr-2" size={20} />
                {secondaryButtonText}
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm opacity-80">
            <div className="flex items-center">
              ✓ Free consultation
            </div>
            <div className="flex items-center">
              ✓ 30-day money-back guarantee
            </div>
            <div className="flex items-center">
              ✓ Ongoing support included
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}