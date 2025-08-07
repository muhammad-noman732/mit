import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How long does it take to develop a mobile app?",
      answer: "Development time varies based on complexity. A simple app takes 2-3 months, while complex apps with advanced features can take 6-12 months. We provide detailed timelines after understanding your requirements."
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes, we offer comprehensive post-launch support including bug fixes, updates, performance monitoring, and feature enhancements. We provide flexible maintenance packages to suit your needs."
    },
    {
      question: "Can you help with app store submissions?",
      answer: "Absolutely! We handle the entire app store submission process for both iOS App Store and Google Play Store, including compliance with guidelines, optimization, and launch strategies."
    },
    {
      question: "What's included in your development process?",
      answer: "Our process includes discovery & planning, UI/UX design, development, testing, deployment, and post-launch support. We maintain transparent communication throughout the project."
    },
    {
      question: "Do you work with startups and enterprise clients?",
      answer: "Yes, we work with businesses of all sizes - from startups to enterprise corporations. We tailor our approach and solutions based on your specific needs and budget."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
            Get answers to common questions about our development process and services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <button
                className="w-full text-left p-6 bg-white dark:bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </div>
                {openIndex === index && (
                  <div className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}