import { Apple, MessageCircle, Mail, ShoppingCart, Zap, Music } from "lucide-react";

export function ClientsTrust() {
  const clients = [
    { icon: Apple, name: "Apple" },
    { icon: MessageCircle, name: "Google" },
    { icon: Mail, name: "Microsoft" },
    { icon: ShoppingCart, name: "Amazon" },
    { icon: Zap, name: "Facebook" },
    { icon: Music, name: "Spotify" },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Trusted by Leading Companies</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Join hundreds of businesses that trust our AI-powered solutions</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-70">
          {clients.map((client, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <client.icon className="h-10 w-10 text-gray-400 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
