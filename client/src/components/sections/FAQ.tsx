import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What technologies do you use for mobile app development?",
    answer: "We primarily use Flutter for cross-platform development, which allows us to create apps for both iOS and Android with a single codebase. We also integrate AI/ML capabilities using TensorFlow Lite, Firebase for backend services, and various APIs for enhanced functionality."
  },
  {
    question: "How long does it typically take to develop a mobile app?",
    answer: "Development time varies based on complexity, but typically ranges from 8-16 weeks for a standard app. Simple apps take 8-12 weeks, while complex apps with AI features may take 12-20 weeks. We provide detailed timelines during the planning phase."
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer: "Yes, we offer comprehensive post-launch support including bug fixes, feature updates, performance optimization, and compatibility updates for new OS versions. We provide different support packages to meet your specific needs."
  },
  {
    question: "Can you integrate AI features into existing apps?",
    answer: "Absolutely! We specialize in AI integration and can enhance existing apps with machine learning capabilities, chatbots, predictive analytics, computer vision, and natural language processing features."
  },
  {
    question: "What's your pricing model?",
    answer: "Our pricing is project-based and depends on the app's complexity, features, and timeline. We offer transparent pricing with detailed quotes after understanding your requirements. We also provide flexible payment plans to suit different budgets."
  },
  {
    question: "Do you help with app store submission?",
    answer: "Yes, we handle the complete app store submission process for both Google Play Store and Apple App Store, including app optimization, screenshots, descriptions, and ensuring compliance with store guidelines."
  }
];

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Find answers to common questions about our mobile app development services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                      {faq.question}
                    </h3>
                    {openItems.includes(index) ? (
                      <ChevronUp className="text-accent-orange flex-shrink-0" size={20} />
                    ) : (
                      <ChevronDown className="text-accent-orange flex-shrink-0" size={20} />
                    )}
                  </button>
                  
                  {openItems.includes(index) && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Still have questions? We're here to help!
            </p>
            <a 
              href="/contact" 
              className="inline-flex items-center px-6 py-3 bg-accent-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}