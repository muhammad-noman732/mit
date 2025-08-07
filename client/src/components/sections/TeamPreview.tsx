import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Github, Dribbble } from "lucide-react";
import { Link } from "wouter";
import type { TeamMember } from "@shared/schema";

export function TeamPreview() {
  const { data: teamMembers, isLoading } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  if (isLoading) {
    return (
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 gradient-primary text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Meet Our Expert Team</h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">Our talented professionals bring years of experience and cutting-edge expertise to every project</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers?.map((member) => (
            <div key={member.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:transform hover:-translate-y-2">
              <img 
                src={member.photo || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300`} 
                alt={member.name} 
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-bold mb-2">{member.name}</h3>
              <p className="text-accent-yellow mb-4">{member.role}</p>
              <div className="flex justify-center space-x-3">
                {member.linkedin && (
                  <a href={member.linkedin} className="text-gray-300 hover:text-accent-orange transition-colors">
                    <Linkedin size={18} />
                  </a>
                )}
                {member.twitter && (
                  <a href={member.twitter} className="text-gray-300 hover:text-accent-orange transition-colors">
                    <Twitter size={18} />
                  </a>
                )}
                {member.github && (
                  <a href={member.github} className="text-gray-300 hover:text-accent-orange transition-colors">
                    <Github size={18} />
                  </a>
                )}
                {member.behance && (
                  <a href={member.behance} className="text-gray-300 hover:text-accent-orange transition-colors">
                    <Dribbble size={18} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/team">
            <Button className="gradient-accent text-white hover:shadow-xl transition-all duration-300 text-lg px-8 py-4">
              View Full Team
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
