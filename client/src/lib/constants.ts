export const COMPANY_INFO = {
  name: "MIT PROGRAMMER LTD",
  registrationNumber: "16413770",
  registrationDate: "April 28, 2025",
  address: {
    street: "128 City Road",
    city: "London",
    postcode: "EC1V 2NX",
    country: "United Kingdom"
  },
  contact: {
    email: "info@mitprogrammer.com",
    phone: "+92 303 671 0864",
    workingHours: "Mon–Fri: 10:00am – 09:00pm"
  },
  directors: ["Mujahid Hussain", "Muhammad Irfan"],
  nationality: "Pakistani nationals"
};

export const SOCIAL_LINKS = {
  facebook: "#",
  twitter: "#",
  linkedin: "#",
  github: "#",
  behance: "#"
};

export const PRICING_PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description: "per month",
    features: [
      { name: "Basic consultation", included: true },
      { name: "Email support", included: true },
      { name: "Project assessment", included: true },
      { name: "Priority support", included: false },
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: 49,
    description: "per month",
    features: [
      { name: "Advanced consultation", included: true },
      { name: "Phone & email support", included: true },
      { name: "UI/UX design review", included: true },
      { name: "Basic development", included: true },
    ],
    buttonText: "Choose Plan",
    popular: false,
  },
  {
    id: "business",
    name: "Business",
    price: 69,
    description: "per month",
    features: [
      { name: "Full development cycle", included: true },
      { name: "Priority support", included: true },
      { name: "AI integration", included: true },
      { name: "Testing & QA", included: true },
    ],
    buttonText: "Choose Plan",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 99,
    description: "per month",
    features: [
      { name: "Custom solutions", included: true },
      { name: "24/7 dedicated support", included: true },
      { name: "Advanced AI features", included: true },
      { name: "Ongoing maintenance", included: true },
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
];

export const INTEGRATION_SERVICES = [
  {
    title: "API Integration",
    description: "Seamless integration with third-party APIs and services",
    icon: "api"
  },
  {
    title: "Payment Gateways",
    description: "Secure payment processing with popular payment providers",
    icon: "payment"
  },
  {
    title: "Social Media",
    description: "Social login and sharing capabilities across platforms",
    icon: "social"
  },
  {
    title: "Cloud Services",
    description: "Integration with AWS, Google Cloud, and Azure services",
    icon: "cloud"
  },
  {
    title: "Analytics",
    description: "Comprehensive analytics and tracking implementations",
    icon: "analytics"
  },
  {
    title: "Push Notifications",
    description: "Real-time push notification services and management",
    icon: "notifications"
  }
];

export const BLOG_CATEGORIES = [
  "Mobile Development",
  "AI Development", 
  "Flutter",
  "UI/UX Design",
  "Business",
  "Technology"
];
