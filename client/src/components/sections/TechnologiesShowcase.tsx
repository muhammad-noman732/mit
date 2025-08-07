import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Technology {
  name: string;
  logo: string;
  category: string;
  description: string;
  level: "Expert" | "Advanced" | "Proficient";
}

const technologies: Technology[] = [
  {
    name: "Flutter",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    category: "Mobile Development",
    description: "Cross-platform mobile app development framework",
    level: "Expert"
  },
  {
    name: "Dart",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
    category: "Programming Language",
    description: "Modern programming language for Flutter development",
    level: "Expert"
  },
  {
    name: "Firebase",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    category: "Backend Services",
    description: "Comprehensive app development platform",
    level: "Expert"
  },
  {
    name: "TensorFlow",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    category: "AI/ML",
    description: "Machine learning and AI integration",
    level: "Advanced"
  },
  {
    name: "React Native",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    category: "Mobile Development",
    description: "Alternative cross-platform development",
    level: "Advanced"
  },
  {
    name: "Node.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    category: "Backend",
    description: "Server-side JavaScript runtime",
    level: "Expert"
  },
  {
    name: "MongoDB",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    category: "Database",
    description: "NoSQL database for scalable applications",
    level: "Advanced"
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    category: "Database",
    description: "Robust relational database system",
    level: "Advanced"
  },
  {
    name: "AWS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    category: "Cloud Services",
    description: "Cloud infrastructure and services",
    level: "Advanced"
  },
  {
    name: "Google Cloud",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    category: "Cloud Services",
    description: "Google's cloud computing platform",
    level: "Advanced"
  },
  {
    name: "Docker",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    category: "DevOps",
    description: "Containerization and deployment",
    level: "Proficient"
  },
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    category: "Version Control",
    description: "Version control and collaboration",
    level: "Expert"
  }
];

const categories = Array.from(new Set(technologies.map(tech => tech.category)));

function TechCard({ tech }: { tech: Technology }) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Advanced": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Proficient": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
      <CardContent className="p-6 text-center">
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <img 
            src={tech.logo} 
            alt={tech.name}
            className="w-12 h-12 object-contain group-hover:scale-110 transition-transform"
          />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          {tech.name}
        </h3>
        <Badge className={`mb-3 ${getLevelColor(tech.level)}`}>
          {tech.level}
        </Badge>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
          {tech.description}
        </p>
        <p className="text-xs text-accent-orange font-medium uppercase tracking-wide">
          {tech.category}
        </p>
      </CardContent>
    </Card>
  );
}

export function TechnologiesShowcase() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Technologies We Master
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
            We leverage cutting-edge technologies and frameworks to build robust, scalable, and innovative mobile applications that meet modern business needs.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Badge variant="outline" className="px-4 py-2 bg-accent-orange text-white border-accent-orange">
            All Technologies
          </Badge>
          {categories.map(category => (
            <Badge key={category} variant="outline" className="px-4 py-2 hover:bg-accent-orange hover:text-white transition-colors cursor-pointer">
              {category}
            </Badge>
          ))}
        </div>

        {/* Technologies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <TechCard key={index} tech={tech} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Need a technology that's not listed? We're always learning and adapting to new technologies.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center px-6 py-3 bg-accent-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
          >
            Discuss Your Tech Stack
          </a>
        </div>
      </div>
    </section>
  );
}