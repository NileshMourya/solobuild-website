export const contact = {
  email: "nileshmourya1204@gmail.com",
  phone: "+91 9322701690",
  phoneHref: "tel:+919322701690",
  whatsappHref: "https://wa.me/919322701690",
  location: "Mumbai, Maharashtra, India",
  linkedin: "https://www.linkedin.com/in/nilesh-mourya-16006027b/",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    n: "01",
    title: "Websites",
    copy: "Modern, responsive and high-performance websites designed to represent your business and convert visitors into customers.",
  },
  {
    n: "02",
    title: "Web Applications",
    copy: "Scalable web applications, portals, dashboards and SaaS platforms built around real business workflows.",
  },
  {
    n: "03",
    title: "Mobile Applications",
    copy: "Modern Android and iOS applications using React Native and scalable backend architecture.",
  },
  {
    n: "04",
    title: "Full-Stack Development",
    copy: "Complete frontend, backend, database and API architecture for production-ready applications.",
  },
  {
    n: "05",
    title: "API & Backend",
    copy: "Secure REST APIs, authentication, integrations, databases and backend services.",
  },
  {
    n: "06",
    title: "Custom Software",
    copy: "Business-specific tools, automation systems, dashboards and software designed around your requirements.",
  },
];

export const techStack = [
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Express",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "MongoDB",
  "SQL",
  "REST APIs",
  "Vercel",
];

export const projects = [
  {
    n: "01",
    name: "CNV Money",
    tag: "Financial Technology Platform",
    desc: "A fintech platform built with financial calculators and business logic modules for real client requirements.",
    stack: "React / Next.js / REST APIs / Financial Calculators",
    href: "https://www.cnvmoney.com/",
    image: "/projects/cnvmoney.png",
    frame: "browser" as const,
  },
  {
    n: "02",
    name: "InvestX India",
    tag: "Investment & Corporate Distribution",
    desc: "An investment platform for InvestX India Corporate Distribution Pvt. Ltd., focused on clarity and performance.",
    stack: "React / Next.js / Tailwind CSS",
    href: "https://www.investxindia.com/",
    image: "/projects/investxindia.png",
    frame: "browser" as const,
  },
  {
    n: "03",
    name: "CNV Money - Mobile App",
    tag: "React Native / Android",
    desc: "The CNV Money experience, extended to a native mobile app on the Google Play Store.",
    stack: "React Native / Node.js / REST APIs",
    href: "https://play.google.com/store/apps/details?id=com.cnvmoneyfintech.cnvmoney&hl=en_IN",
    image: "/projects/mobileapp.png",
    frame: "phone" as const,
  },
];

export const process = [
  { n: "01", title: "Discover", copy: "Understand the idea, requirements, users and business goals." },
  { n: "02", title: "Plan", copy: "Define architecture, technology, features and project scope." },
  { n: "03", title: "Design", copy: "Create clean, modern and responsive UI/UX." },
  { n: "04", title: "Build", copy: "Develop frontend, backend, APIs, database and integrations." },
  { n: "05", title: "Test", copy: "Test functionality, responsiveness, performance and edge cases." },
  { n: "06", title: "Launch", copy: "Deploy the product and help get it ready for real users." },
];

export const whySolobuild = [
  {
    title: "Business-Focused Development",
    copy: "Technology should solve a business problem, not simply exist for the sake of technology.",
  },
  {
    title: "Modern UI & UX",
    copy: "Every interface is designed with usability, responsiveness and visual quality in mind.",
  },
  {
    title: "Scalable Architecture",
    copy: "Build the foundation correctly so the product can grow.",
  },
  {
    title: "Clear Communication",
    copy: "Simple communication, regular updates and transparent progress.",
  },
  {
    title: "Performance First",
    copy: "Fast loading, optimized assets and responsive experiences.",
  },
  {
    title: "End-to-End Development",
    copy: "Frontend, backend, database, APIs and deployment handled together.",
  },
];

export const stats = [
  { value: "1+", label: "Years of Development Experience" },
  { value: "3+", label: "Production Projects Shipped" },
  { value: "Web + Mobile", label: "Development Expertise" },
  { value: "End-to-End", label: "Development Approach" },
];

export const pricing = [
  {
    name: "Basic",
    price: "₹7,000",
    features: [
      "5 Static Pages",
      "100% Responsive Design",
      "Free Deployment",
      "Domain Integration",
      "1 Month Free Support",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹10,000",
    features: [
      "6 Static Pages",
      "100% Responsive Design",
      "Free Deployment",
      "Domain Integration",
      "1 Month Free Support",
      "Email Contact Form & WhatsApp Integration",
      "Built with Next.js Framework",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "₹15,000",
    features: [
      "10 Static Pages",
      "100% Responsive Design",
      "Free Deployment",
      "Domain Integration",
      "2 Months Free Support",
      "Email Contact Form & WhatsApp Integration",
      "Built with Next.js Framework",
      "100 Business Cards",
    ],
    highlight: false,
  },
];

export const testimonials = [
  {
    quote:
      "Solobuild.in delivered exactly what we needed-clean design, smooth functionality, and on-time delivery. The attention to detail and understanding of our requirements were impressive. Highly recommended for anyone looking for reliable web development services.",
    name: "Mr. Anil Mendonca",
    role: "Chairman & Co-Founder",
    company: "CNV Money",
  },
  {
    quote:
      "Solobuild.in helped us transform our concept into a fully functional, high-quality product. The UI/UX, performance, and overall build exceeded our expectations. Excellent work and great communication throughout the project.",
    name: "Mr. Rahul Pandey",
    role: "Founder & MD",
    company: "InvestX India Corporate Distribution Pvt. Ltd.",
  },
];

export const faqs = [
  {
    q: "What kind of websites do you build?",
    a: "Business websites, landing pages, portfolios, e-commerce websites and custom web applications.",
  },
  {
    q: "Can you build mobile applications?",
    a: "Yes. Mobile applications can be developed for Android and iOS using React Native.",
  },
  {
    q: "Can you build the backend as well?",
    a: "Yes. Full-stack development includes APIs, authentication, databases and backend services.",
  },
  {
    q: "Can you work with an existing project?",
    a: "Yes. Existing applications can be reviewed, improved, maintained or extended.",
  },
  {
    q: "How does the project process work?",
    a: "Discovery → Planning → Design → Development → Testing → Launch.",
  },
  {
    q: "How much does a custom application cost?",
    a: "Custom applications are quoted based on requirements, complexity, features and integrations.",
  },
];

export const projectTypes = [
  "Website",
  "Web Application",
  "Mobile Application",
  "E-commerce",
  "Dashboard",
  "API / Backend",
  "Custom Software",
  "Other",
];
