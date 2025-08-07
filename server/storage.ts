import { 
  type User, 
  type InsertUser,
  type Contact,
  type InsertContact,
  type Newsletter,
  type InsertNewsletter,
  type TeamMember,
  type InsertTeamMember,
  type BlogPost,
  type InsertBlogPost
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletters(): Promise<Newsletter[]>;
  
  getTeamMembers(): Promise<TeamMember[]>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;
  private newsletters: Map<string, Newsletter>;
  private teamMembers: Map<string, TeamMember>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.newsletters = new Map();
    this.teamMembers = new Map();
    this.blogPosts = new Map();
    
    this.initializeData();
  }

  private initializeData() {
    // Initialize team members
    const team: InsertTeamMember[] = [
      {
        name: "Mujahid Hussain",
        role: "CEO & Business Developer",
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        linkedin: "#",
        twitter: "#",
        order: 1
      },
      {
        name: "Muhammad Abbas",
        role: "Co‑Founder, Team Leader & Senior Flutter Developer",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        linkedin: "#",
        github: "#",
        order: 2
      },
      {
        name: "Hadia Zafar",
        role: "Senior Graphics & UI/UX Designer",
        photo: "https://images.unsplash.com/photo-1494790108755-2616b2e03fec?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        linkedin: "#",
        behance: "#",
        order: 3
      },
      {
        name: "Hamza Ashraf",
        role: "Flutter Developer",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
        linkedin: "#",
        github: "#",
        order: 4
      }
    ];

    team.forEach(member => {
      const id = randomUUID();
      this.teamMembers.set(id, { 
        ...member, 
        id,
        order: member.order || 0,
        photo: member.photo || null,
        linkedin: member.linkedin || null,
        twitter: member.twitter || null,
        github: member.github || null,
        behance: member.behance || null
      });
    });

    // Initialize blog posts
    const posts: InsertBlogPost[] = [
      {
        title: "The Rise of AI-Powered Mobile Apps: Transforming User Experiences",
        slug: "ai-powered-mobile-apps",
        excerpt: "Discover how artificial intelligence is revolutionizing mobile app development and creating more intuitive, personalized user experiences...",
        content: "Full blog content here...",
        image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "Mobile Development",
        published: true
      },
      {
        title: "Why Flutter is the Future of Cross-Platform Development",
        slug: "flutter-future",
        excerpt: "Explore the benefits of Flutter framework and why it's becoming the preferred choice for modern mobile app development...",
        content: "Full blog content here...",
        image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "Flutter",
        published: true
      },
      {
        title: "The Role of AI in Modern Mobile App Development",
        slug: "ai-mobile-development",
        excerpt: "Learn how artificial intelligence is shaping the future of mobile applications and improving business outcomes...",
        content: "Full blog content here...",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        category: "AI Development",
        published: true
      }
    ];

    posts.forEach(post => {
      const id = randomUUID();
      this.blogPosts.set(id, { 
        ...post, 
        id, 
        createdAt: new Date(),
        image: post.image || null,
        published: post.published || false
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date(),
      phone: insertContact.phone || null,
      termsAccepted: insertContact.termsAccepted || false
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async createNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const newsletter: Newsletter = { 
      ...insertNewsletter, 
      id, 
      subscribedAt: new Date() 
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async getNewsletters(): Promise<Newsletter[]> {
    return Array.from(this.newsletters.values());
  }

  async getTeamMembers(): Promise<TeamMember[]> {
    return Array.from(this.teamMembers.values()).sort((a, b) => a.order - b.order);
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.published)
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }
}

export const storage = new MemStorage();
