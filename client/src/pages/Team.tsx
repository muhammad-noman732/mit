import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Twitter, Github, Dribbble } from "lucide-react";
import type { TeamMember } from "@shared/schema";

export default function Team() {
  const { data: teamMembers, isLoading } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-orange mx-auto"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Meet Our Team</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Our talented professionals bring years of experience and cutting-edge expertise to every project. Get to know the people behind MIT Programmer's success.
              </p>
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers?.map((member) => (
                <Card key={member.id} className="group text-center hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
                  <CardContent className="p-8">
                    <img 
                      src={member.photo || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300`} 
                      alt={member.name} 
                      className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                    />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                    <p className="text-accent-orange mb-6 font-medium">{member.role}</p>
                    <div className="flex justify-center space-x-4">
                      {member.linkedin && (
                        <a 
                          href={member.linkedin} 
                          className="text-gray-400 hover:text-accent-orange transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                        >
                          <Linkedin size={20} />
                        </a>
                      )}
                      {member.twitter && (
                        <a 
                          href={member.twitter} 
                          className="text-gray-400 hover:text-accent-orange transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                        >
                          <Twitter size={20} />
                        </a>
                      )}
                      {member.github && (
                        <a 
                          href={member.github} 
                          className="text-gray-400 hover:text-accent-orange transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {member.behance && (
                        <a 
                          href={member.behance} 
                          className="text-gray-400 hover:text-accent-orange transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                        >
                          <Dribbble size={20} />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Join Team CTA */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Join Our Team</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                We're always looking for talented individuals who share our passion for innovation and excellence. 
                If you're ready to make an impact, we'd love to hear from you.
              </p>
              <a 
                href="mailto:careers@mitprogrammer.com" 
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-accent-orange to-accent-yellow text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold text-lg"
              >
                View Open Positions
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
