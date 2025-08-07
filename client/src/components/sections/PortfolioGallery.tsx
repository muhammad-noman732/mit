import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Play, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  screenshots: string[];
  features: string[];
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "AI-Powered E-Commerce App",
    description: "A comprehensive mobile shopping platform with AI-driven product recommendations.",
    longDescription: "This e-commerce platform revolutionizes online shopping with AI-powered personalization, advanced search capabilities, and seamless checkout experience. Built with Flutter for cross-platform compatibility and integrated with machine learning algorithms for intelligent product recommendations.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Flutter", "AI/ML", "E-Commerce", "Firebase"],
    category: "Mobile App",
    screenshots: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ],
    features: ["AI Recommendations", "Real-time Chat", "Secure Payments", "Order Tracking", "Multi-language Support"]
  },
  {
    id: "2",
    title: "Smart Healthcare Platform",
    description: "Healthcare management system with AI diagnostics and patient monitoring.",
    longDescription: "A comprehensive healthcare platform that connects patients with healthcare providers through advanced telemedicine features, AI-assisted diagnostics, and real-time health monitoring capabilities.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Flutter", "Healthcare", "AI", "Real-time"],
    category: "Healthcare",
    screenshots: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ],
    features: ["Telemedicine", "AI Diagnostics", "Appointment Scheduling", "Health Records", "Emergency Services"]
  },
  {
    id: "3",
    title: "Financial Analytics Dashboard",
    description: "Powerful financial management app with AI-powered insights.",
    longDescription: "A sophisticated financial management platform offering AI-driven investment insights, automated budget tracking, and comprehensive analytics to help users make informed financial decisions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Flutter", "FinTech", "Analytics", "Security"],
    category: "Finance",
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ],
    features: ["Investment Tracking", "Budget Analysis", "AI Insights", "Bank Integration", "Tax Planning"]
  }
];

const categories = ["All", ...Array.from(new Set(portfolioItems.map(item => item.category)))];

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState(0);

  const filteredItems = selectedCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    setSelectedScreenshot(0);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setSelectedScreenshot(0);
  };

  return (
    <>
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Portfolio Showcase
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
              Explore our featured projects and see how we've transformed ideas into successful mobile applications across various industries.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-accent-orange hover:bg-orange-600" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <Card 
                key={item.id} 
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2 cursor-pointer"
                onClick={() => openModal(item)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button className="bg-white text-black hover:bg-gray-100">
                      View Details
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge className="bg-accent-orange text-white">{item.category}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {item.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{item.tags.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {selectedItem.title}
                  </h2>
                  <Badge className="bg-accent-orange text-white">
                    {selectedItem.category}
                  </Badge>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={closeModal}
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Screenshots */}
              <div className="mb-6">
                <div className="mb-4">
                  <img 
                    src={selectedItem.screenshots[selectedScreenshot]} 
                    alt={`${selectedItem.title} screenshot ${selectedScreenshot + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {selectedItem.screenshots.map((screenshot, index) => (
                    <img 
                      key={index}
                      src={screenshot}
                      alt={`Screenshot ${index + 1}`}
                      className={`w-20 h-20 object-cover rounded cursor-pointer transition-all ${
                        selectedScreenshot === index 
                          ? 'ring-2 ring-accent-orange' 
                          : 'opacity-70 hover:opacity-100'
                      }`}
                      onClick={() => setSelectedScreenshot(index)}
                    />
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  About This Project
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {selectedItem.longDescription}
                </p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Key Features
                </h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {selectedItem.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                      <div className="w-2 h-2 bg-accent-orange rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                {selectedItem.demoUrl && (
                  <Button className="bg-accent-orange hover:bg-orange-600">
                    <ExternalLink className="mr-2" size={16} />
                    Live Demo
                  </Button>
                )}
                {selectedItem.githubUrl && (
                  <Button variant="outline">
                    <Github className="mr-2" size={16} />
                    View Code
                  </Button>
                )}
                {selectedItem.videoUrl && (
                  <Button variant="outline">
                    <Play className="mr-2" size={16} />
                    Watch Video
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}