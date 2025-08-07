import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      content: "MIT Programmer transformed our business with an incredible mobile app. The AI integration exceeded our expectations and our customer engagement has tripled.",
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    },
    {
      content: "Outstanding work! The team delivered exactly what we needed. Their expertise in Flutter and AI integration is unmatched in the industry.",
      name: "Michael Chen",
      role: "CTO, InnovateNow",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    },
    {
      content: "Professional, reliable, and innovative. MIT Programmer helped us launch our startup app successfully with their comprehensive development approach.",
      name: "Emily Rodriguez",
      role: "Founder, StartupVenture",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Hear from businesses that have transformed their operations with our AI-powered solutions</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl relative">
              <div className="text-accent-orange text-4xl mb-4">
                <Quote size={32} />
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full mr-4 object-cover" 
                />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <div className="flex justify-center mt-8 space-x-2">
          <button className="w-3 h-3 rounded-full bg-accent-orange"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300"></button>
        </div>
      </div>
    </section>
  );
}
