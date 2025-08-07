import { Users, Trophy, Zap, Heart } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "500+",
      label: "Happy Clients",
      color: "text-blue-600"
    },
    {
      icon: Trophy,
      value: "1000+",
      label: "Projects Completed",
      color: "text-green-600"
    },
    {
      icon: Zap,
      value: "5+",
      label: "Years Experience",
      color: "text-orange-600"
    },
    {
      icon: Heart,
      value: "99%",
      label: "Client Satisfaction",
      color: "text-red-600"
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-white dark:bg-gray-700 rounded-xl shadow-lg flex items-center justify-center">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}