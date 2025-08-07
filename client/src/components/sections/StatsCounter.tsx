import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface Stat {
  number: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

const stats: Stat[] = [
  {
    number: 150,
    label: "Projects Completed",
    suffix: "+"
  },
  {
    number: 98,
    label: "Client Satisfaction",
    suffix: "%"
  },
  {
    number: 5,
    label: "Years Experience",
    suffix: "+"
  },
  {
    number: 24,
    label: "Team Members"
  }
];

function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`stat-${end}`);
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [end, isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (end - startValue) * easeOut);
      
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [end, duration, isVisible]);

  return count;
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const count = useCountUp(stat.number);

  return (
    <Card className="text-center hover:shadow-lg transition-all duration-300 hover:transform hover:-translate-y-1">
      <CardContent className="p-8">
        <div 
          id={`stat-${stat.number}`}
          className="text-4xl lg:text-5xl font-bold text-accent-orange mb-2"
        >
          {stat.prefix}{count}{stat.suffix}
        </div>
        <div className="text-gray-600 dark:text-gray-300 font-medium">
          {stat.label}
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsCounter() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            These numbers reflect our commitment to delivering exceptional mobile app development services and building lasting partnerships with our clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}