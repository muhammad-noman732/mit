import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Calendar, 
  ArrowUp,
  Plus,
  X
} from "lucide-react";

export function FloatingActionButtons() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Show scroll to top button when user scrolls down
  useState(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const actions = [
    {
      icon: Phone,
      label: "Call Us",
      href: "tel:+15551234567",
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:hello@mitprogrammer.com",
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      href: "https://wa.me/15551234567",
      color: "bg-green-600 hover:bg-green-700"
    },
    {
      icon: Calendar,
      label: "Schedule Call",
      href: "/contact",
      color: "bg-purple-500 hover:bg-purple-600"
    }
  ];

  return (
    <>
      {/* Main FAB */}
      <div className="fixed bottom-24 right-6 z-40">
        <div className="flex flex-col items-end gap-3">
          {/* Action Buttons */}
          {isExpanded && (
            <div className="flex flex-col gap-3 animate-in slide-in-from-bottom-4 duration-300">
              {actions.map((action, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 animate-in slide-in-from-right-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="bg-white dark:bg-gray-800 px-3 py-1 rounded-lg shadow-lg text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap">
                    {action.label}
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className={`w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${action.color}`}
                  >
                    <a href={action.href} target={action.href.startsWith('http') ? '_blank' : undefined}>
                      <action.icon size={20} className="text-white" />
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Main Toggle Button */}
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${
              isExpanded 
                ? 'bg-red-500 hover:bg-red-600 rotate-45' 
                : 'bg-accent-orange hover:bg-orange-600'
            }`}
          >
            {isExpanded ? <X size={24} /> : <Plus size={24} />}
          </Button>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <div className="fixed bottom-6 left-6 z-40">
          <Button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 shadow-lg hover:shadow-xl transition-all duration-300 animate-in slide-in-from-bottom-4"
          >
            <ArrowUp size={20} className="text-white" />
          </Button>
        </div>
      )}

      {/* Overlay when expanded */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-30"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </>
  );
}