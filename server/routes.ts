import { Router } from "express";

const router = Router();

// Mock data for team members
const teamMembers = [
  {
    id: "1",
    name: "Mujahid Hussain",
    role: "CEO & Business Development",
    bio: "Visionary leader with 10+ years of experience in business development and strategic planning.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "https://linkedin.com/in/mujahid-hussain",
    twitter: "https://twitter.com/mujahid_hussain"
  },
  {
    id: "2", 
    name: "Sarah Johnson",
    role: "Lead Mobile Developer",
    bio: "Expert mobile developer specializing in React Native and Flutter with 8+ years of experience.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "https://linkedin.com/in/sarah-johnson",
    twitter: "https://twitter.com/sarah_codes"
  },
  {
    id: "3",
    name: "Michael Chen", 
    role: "Senior Full-Stack Developer",
    bio: "Full-stack developer with expertise in React, Node.js, and cloud architecture.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "https://linkedin.com/in/michael-chen",
    twitter: "https://twitter.com/michael_dev"
  },
  {
    id: "4",
    name: "Emily Davis",
    role: "UI/UX Designer",
    bio: "Creative designer passionate about creating intuitive and beautiful user experiences.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    linkedin: "https://linkedin.com/in/emily-davis",
    twitter: "https://twitter.com/emily_designs"
  }
];

// Mock data for blog posts
const blogPosts = [
  {
    id: "1",
    title: "The Rise of AI-Powered Mobile Apps: Transforming User Experiences",
    excerpt: "Discover how artificial intelligence is revolutionizing mobile app development and creating more personalized user experiences.",
    content: "Full blog content here...",
    author: "Sarah Johnson",
    date: "2024-08-01",
    category: "Mobile Development",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["AI", "Mobile Apps", "Technology"]
  },
  {
    id: "2",
    title: "Building Scalable Web Applications: Best Practices for 2024",
    excerpt: "Learn the essential strategies and technologies for creating web applications that can grow with your business.",
    content: "Full blog content here...",
    author: "Michael Chen",
    date: "2024-07-28",
    category: "Web Development", 
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Web Development", "Scalability", "Best Practices"]
  },
  {
    id: "3",
    title: "UI/UX Design Trends That Will Dominate 2024",
    excerpt: "Explore the latest design trends and principles that are shaping the future of digital interfaces.",
    content: "Full blog content here...",
    author: "Emily Davis",
    date: "2024-07-25",
    category: "Design",
    image: "https://images.unsplash.com/photo-1558655146-364adaf25c46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["UI/UX", "Design Trends", "User Experience"]
  }
];

// Team endpoints
router.get("/team", (req, res) => {
  res.json(teamMembers);
});

router.get("/team/:id", (req, res) => {
  const member = teamMembers.find(m => m.id === req.params.id);
  if (!member) {
    return res.status(404).json({ error: "Team member not found" });
  }
  res.json(member);
});

// Blog endpoints
router.get("/blog", (req, res) => {
  res.json(blogPosts);
});

router.get("/blog/:id", (req, res) => {
  const post = blogPosts.find(p => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Blog post not found" });
  }
  res.json(post);
});

// Contact form endpoint
router.post("/contact", (req, res) => {
  const { name, email, message, subject } = req.body;
  
  // In a real app, you would save this to a database or send an email
  console.log("Contact form submission:", { name, email, subject, message });
  
  res.json({ 
    success: true, 
    message: "Thank you for your message! We'll get back to you soon." 
  });
});

export { router as apiRoutes };