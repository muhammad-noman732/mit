import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PortfolioGallery } from "@/components/sections/PortfolioGallery";
import { CallToAction } from "@/components/sections/CallToAction";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ExternalLink, Github, Search, Filter } from "lucide-react";

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");

  const projects = [
    {
      title: "AI-Powered E-Commerce App",
      description: "A comprehensive mobile shopping platform with AI-driven product recommendations and personalized shopping experiences.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      tags: ["Flutter", "AI/ML", "E-Commerce", "Firebase"],
      category: "Mobile App"
    },
    {
      title: "Smart Healthcare Platform",
      description: "An intelligent healthcare management system with AI diagnostics, appointment scheduling, and patient monitoring.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      tags: ["Flutter", "Healthcare", "AI", "Real-time"],
      category: "Healthcare"
    },
    {
      title: "Financial Analytics Dashboard",
      description: "A powerful financial management app with AI-powered insights, investment tracking, and budget optimization.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      tags: ["Flutter", "FinTech", "Analytics", "Security"],
      category: "Finance"
    },
    {
      title: "Social Learning Platform",
      description: "An innovative education platform combining social features with AI-personalized learning paths and progress tracking.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      tags: ["Flutter", "Education", "Social", "AI"],
      category: "Education"
    },
    {
      title: "IoT Smart Home Controller",
      description: "A comprehensive home automation app with AI-driven energy optimization and intelligent device management.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      tags: ["Flutter", "IoT", "Smart Home", "AI"],
      category: "IoT"
    },
    {
      title: "Travel & Adventure Companion",
      description: "An AI-powered travel app with personalized itineraries, local recommendations, and real-time travel assistance.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      tags: ["Flutter", "Travel", "AI", "Maps"],
      category: "Travel"
    }
  ];

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const technologies = ["All", ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
    const matchesTech = selectedTech === "All" || project.tags.includes(selectedTech);
    
    return matchesSearch && matchesCategory && matchesTech;
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Projects</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Explore our portfolio of innovative mobile applications and AI-powered solutions that have transformed businesses across various industries.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="py-12 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(category => (
                      <Button
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(category)}
                        className={selectedCategory === category ? "bg-accent-orange hover:bg-orange-600" : ""}
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Technology
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {technologies.slice(0, 6).map(tech => (
                      <Button
                        key={tech}
                        variant={selectedTech === tech ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTech(tech)}
                        className={selectedTech === tech ? "bg-accent-orange hover:bg-orange-600" : ""}
                      >
                        {tech}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Results Count */}
              <div className="mt-6 text-center">
                <p className="text-gray-600 dark:text-gray-300">
                  Showing {filteredProjects.length} of {projects.length} projects
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-4">
                        <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-colors">
                          <ExternalLink className="text-white" size={20} />
                        </button>
                        <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-colors">
                          <Github className="text-white" size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary" className="text-accent-orange bg-accent-orange/10">
                        {project.category}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No projects found matching your criteria.
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All");
                    setSelectedTech("All");
                  }}
                  className="mt-4"
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Enhanced Portfolio Gallery */}
        <PortfolioGallery />

        {/* Call to Action */}
        <CallToAction 
          title="Ready to Start Your Project?"
          subtitle="Let's discuss your mobile app idea and create something amazing together."
          primaryButtonText="Get Started"
          primaryButtonLink="/contact"
          secondaryButtonText="View Process"
          secondaryButtonLink="/work-process"
        />
      </main>
      <Footer />
    </div>
  );
}
