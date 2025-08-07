import { Badge } from "../ui/badge";

export function TechnologyShowcase() {
  const technologies = [
    { name: "React", color: "bg-blue-100 text-blue-800" },
    { name: "React Native", color: "bg-cyan-100 text-cyan-800" },
    { name: "Flutter", color: "bg-indigo-100 text-indigo-800" },
    { name: "Node.js", color: "bg-green-100 text-green-800" },
    { name: "TypeScript", color: "bg-blue-100 text-blue-800" },
    { name: "Python", color: "bg-yellow-100 text-yellow-800" },
    { name: "Firebase", color: "bg-orange-100 text-orange-800" },
    { name: "AWS", color: "bg-gray-100 text-gray-800" },
    { name: "MongoDB", color: "bg-green-100 text-green-800" },
    { name: "PostgreSQL", color: "bg-blue-100 text-blue-800" },
    { name: "Docker", color: "bg-blue-100 text-blue-800" },
    { name: "Kubernetes", color: "bg-purple-100 text-purple-800" }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Technologies We Use
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
            We leverage cutting-edge technologies to build robust, scalable, and future-proof solutions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, index) => (
            <Badge 
              key={index} 
              className={`${tech.color} px-6 py-2 text-sm font-medium hover:scale-105 transition-transform cursor-default`}
            >
              {tech.name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}