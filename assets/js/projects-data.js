/* ================================================
   ASMITRIX — Projects Data
   ================================================
   ADMIN GUIDE: To add a new project, copy any object below
   and update these fields only:
     id, name, client, industry, category, description,
     tech (array), duration, status, liveUrl, theme, layout
   Everything else (modal content) is optional but recommended.
   ================================================ */

const PROJECTS = [
  {
    id: "mediconnect",
    name: "MediConnect Portal",
    client: "HealthPlus Medical Group",
    industry: "Healthcare",
    category: "Healthcare",
    description: "A comprehensive healthcare management platform with patient records, appointment scheduling, and real-time analytics.",
    tech: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    duration: "3 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-health",
    layout: "dashboard",
    overview: "HealthPlus Medical Group needed a unified digital platform to manage patient records, staff schedules, and appointment bookings across multiple clinic locations. ASMITRIX designed and developed a secure, HIPAA-conscious portal that brought their entire operation online.",
    requirements: "The client required a system that could handle multi-location scheduling, role-based access for doctors and administrative staff, digital patient records, and real-time reporting — all while remaining intuitive enough for non-technical staff to use daily.",
    challenges: "Legacy paper-based records needed to be digitized without disrupting daily clinic operations, and the system had to support simultaneous access from multiple clinic branches without data conflicts.",
    solution: "We built a centralized React and Laravel application with role-based dashboards, real-time appointment syncing, and a guided onboarding flow that allowed staff to migrate records gradually with zero downtime.",
    features: [
      "Multi-location appointment scheduling",
      "Role-based staff & doctor dashboards",
      "Digital patient record management",
      "Real-time analytics & reporting",
      "Automated appointment reminders",
      "Secure document storage"
    ],
    results: [
      { val: "65%", label: "Faster Check-ins" },
      { val: "99.9%", label: "System Uptime" },
      { val: "3x", label: "Staff Efficiency" }
    ]
  },
  {
    id: "shopnova",
    name: "ShopNova Platform",
    client: "RetailFlow Inc.",
    industry: "eCommerce",
    category: "Business",
    description: "Full-featured eCommerce platform with product management, payment integration, inventory tracking, and advanced analytics.",
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    duration: "4 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-shop",
    layout: "shop",
    overview: "RetailFlow Inc. wanted to move from a generic eCommerce template to a fully custom platform that matched their premium brand identity while improving checkout conversion rates.",
    requirements: "A fast, SEO-friendly storefront with full inventory management, multiple payment gateways, abandoned-cart recovery, and an admin dashboard for non-technical store managers.",
    challenges: "The previous platform suffered from slow load times and high cart abandonment. We needed to rebuild the entire checkout flow while migrating thousands of existing product listings without SEO loss.",
    solution: "We built a server-rendered Next.js storefront for speed and SEO, integrated Stripe for seamless payments, and created a custom inventory dashboard that syncs in real time across warehouses.",
    features: [
      "Custom product catalog & filtering",
      "Stripe & PayPal payment integration",
      "Real-time inventory tracking",
      "Abandoned cart recovery emails",
      "Admin analytics dashboard",
      "Multi-warehouse support"
    ],
    results: [
      { val: "42%", label: "Higher Conversion" },
      { val: "2.1s", label: "Avg. Load Time" },
      { val: "$1.2M", label: "Revenue Processed" }
    ]
  },
  {
    id: "buildmax",
    name: "BuildMax CRM",
    client: "BuildForce Construction Co.",
    industry: "Construction",
    category: "Manufacturing",
    description: "A powerful CRM and project management system for construction companies with contractor management and reporting tools.",
    tech: ["Laravel", "Vue.js", "MySQL", "REST API"],
    duration: "2.5 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-crm",
    layout: "crm",
    overview: "BuildForce was managing contractors, project timelines, and client communication across spreadsheets and email threads. ASMITRIX built a unified CRM to centralize their entire workflow.",
    requirements: "A CRM tailored to construction workflows: contractor assignment, project milestone tracking, client approval flows, and automated progress reporting.",
    challenges: "Construction projects involve many moving parts — subcontractors, material orders, and inspections — that needed to be tracked together without overwhelming the user interface.",
    solution: "We designed a clean, modular CRM with project-specific pipelines, contractor profiles, and milestone-based progress tracking, all wrapped in an intuitive Vue.js interface backed by Laravel.",
    features: [
      "Contractor & subcontractor management",
      "Project milestone tracking",
      "Client approval workflows",
      "Automated progress reports",
      "Document & blueprint storage",
      "Role-based team permissions"
    ],
    results: [
      { val: "30%", label: "Faster Project Delivery" },
      { val: "18hrs", label: "Saved Weekly" },
      { val: "100%", label: "Client Satisfaction" }
    ]
  },
  {
    id: "edusphere",
    name: "EduSphere LMS",
    client: "EduSphere Academy",
    industry: "Education",
    category: "Education",
    description: "An interactive learning management system with course creation tools, student progress tracking, and live virtual classrooms.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    duration: "3.5 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-edu",
    layout: "grid",
    overview: "EduSphere Academy needed to transition from in-person classes to a hybrid learning model, requiring a robust LMS that supported both self-paced courses and live virtual classrooms.",
    requirements: "Course authoring tools, student progress dashboards, quiz/assessment modules, and real-time video classroom integration that could scale to thousands of concurrent students.",
    challenges: "Supporting real-time video and chat for large classrooms while keeping the platform responsive on lower-bandwidth connections used by many students.",
    solution: "We implemented a React-based LMS with Socket.io for real-time classroom interaction, optimized video streaming, and a flexible course builder that instructors could use without technical help.",
    features: [
      "Drag-and-drop course builder",
      "Live virtual classrooms",
      "Student progress analytics",
      "Quiz & assessment engine",
      "Certificate generation",
      "Mobile-friendly learning portal"
    ],
    results: [
      { val: "12K+", label: "Active Students" },
      { val: "94%", label: "Course Completion" },
      { val: "4.8/5", label: "Student Rating" }
    ]
  },
  {
    id: "bizconsult",
    name: "BizConsult Corporate Site",
    client: "BizConsult Advisory",
    industry: "Corporate",
    category: "Corporate",
    description: "A polished corporate website establishing authority and trust for a business consulting firm, with integrated lead capture.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    duration: "6 Weeks",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-corp",
    layout: "hero",
    overview: "BizConsult Advisory needed a corporate website that reflected their position as a premium business consulting firm, replacing an outdated site that no longer matched their brand maturity.",
    requirements: "A sophisticated, content-rich website with case studies, team profiles, service breakdowns, and a streamlined consultation request flow.",
    challenges: "Balancing rich content (case studies, insights, team bios) with fast load times and a clean, executive-level visual identity.",
    solution: "We crafted a minimal, editorial-style Next.js site with smooth Framer Motion transitions, optimized content delivery, and a conversion-focused consultation request form.",
    features: [
      "Case study showcase",
      "Team & leadership profiles",
      "Service breakdown pages",
      "Consultation request flow",
      "Blog & insights section",
      "SEO-optimized architecture"
    ],
    results: [
      { val: "55%", label: "More Inquiries" },
      { val: "98", label: "Lighthouse Score" },
      { val: "3.2x", label: "Time on Site" }
    ]
  },
  {
    id: "technexus",
    name: "TechNexus SaaS Dashboard",
    client: "TechNexus Solutions",
    industry: "Technology",
    category: "Technology",
    description: "A data-rich SaaS analytics dashboard for a B2B technology company, featuring custom reporting and team collaboration tools.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    duration: "4 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-tech",
    layout: "dashboard",
    overview: "TechNexus Solutions needed a SaaS dashboard for their B2B clients to visualize usage analytics, manage team access, and generate custom reports.",
    requirements: "A scalable dashboard architecture supporting multiple data sources, customizable widgets, team-based permissions, and exportable reports.",
    challenges: "Rendering large datasets in real time without sacrificing UI performance, while keeping the interface approachable for non-technical business users.",
    solution: "We built a TypeScript-based React dashboard with virtualized data tables, customizable chart widgets, and a Node.js/PostgreSQL backend optimized for fast aggregation queries.",
    features: [
      "Customizable analytics widgets",
      "Team-based access control",
      "Exportable PDF/CSV reports",
      "Real-time data syncing",
      "API access for integrations",
      "Dark mode interface"
    ],
    results: [
      { val: "10x", label: "Faster Reporting" },
      { val: "99.95%", label: "Uptime" },
      { val: "200+", label: "Business Clients" }
    ]
  },
  {
    id: "foodienow",
    name: "FoodieNow Ordering App",
    client: "FoodieNow Restaurants",
    industry: "Food & Beverage",
    category: "Food",
    description: "A multi-restaurant online ordering platform with real-time order tracking, table reservations, and loyalty rewards.",
    tech: ["React Native", "Laravel", "MySQL", "Stripe"],
    duration: "3 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-food",
    layout: "shop",
    overview: "FoodieNow operates a chain of restaurants and wanted a unified ordering experience across web and mobile, replacing third-party delivery apps that took a large commission cut.",
    requirements: "A direct-to-consumer ordering platform with menu management, real-time order tracking, table reservations, and a loyalty points system.",
    challenges: "Synchronizing live order status between kitchen staff, delivery drivers, and customers in real time across multiple restaurant locations.",
    solution: "We built a Laravel backend with real-time order status broadcasting, paired with a React Native app for customers and a dedicated kitchen display dashboard for staff.",
    features: [
      "Multi-restaurant menu management",
      "Real-time order tracking",
      "Table reservation system",
      "Loyalty points & rewards",
      "Kitchen display dashboard",
      "In-app payment processing"
    ],
    results: [
      { val: "38%", label: "Repeat Orders" },
      { val: "0%", label: "Commission Fees" },
      { val: "15K+", label: "Orders Processed" }
    ]
  },
  {
    id: "nestprop",
    name: "NestProp Real Estate",
    client: "NestProp Realty",
    industry: "Real Estate",
    category: "Real Estate",
    description: "A modern property listing platform with advanced search filters, virtual tours, and an agent management portal.",
    tech: ["Next.js", "Laravel", "PostgreSQL", "Mapbox"],
    duration: "3 Months",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-estate",
    layout: "grid",
    overview: "NestProp Realty wanted to differentiate from generic listing sites with a premium, map-driven property search experience and tools for their agents to manage listings independently.",
    requirements: "Advanced map-based property search, virtual tour embeds, mortgage calculators, and a self-service agent portal for listing management.",
    challenges: "Rendering thousands of map markers smoothly while keeping search filtering instant, and giving agents an easy way to manage listings without developer help.",
    solution: "We integrated Mapbox with clustered marker rendering for performance, built an instant-filter search experience, and created a dedicated agent dashboard for listing CRUD operations.",
    features: [
      "Map-based property search",
      "Virtual tour integration",
      "Mortgage calculator",
      "Agent self-service portal",
      "Saved searches & alerts",
      "Lead capture forms"
    ],
    results: [
      { val: "60%", label: "More Leads" },
      { val: "2,400+", label: "Listings Managed" },
      { val: "4.7/5", label: "Agent Satisfaction" }
    ]
  },
  {
    id: "launchpad",
    name: "LaunchPad Product Page",
    client: "LaunchPad Startup",
    industry: "SaaS Startup",
    category: "Landing Pages",
    description: "A high-converting product launch landing page with animated storytelling sections and waitlist capture.",
    tech: ["HTML5", "Tailwind CSS", "GSAP"],
    duration: "2 Weeks",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-land",
    layout: "hero",
    overview: "LaunchPad needed a high-impact landing page to build hype and capture early signups ahead of their product launch.",
    requirements: "A single-page, scroll-driven story with bold visuals, social proof, and a frictionless waitlist signup flow optimized for conversion.",
    challenges: "Creating a visually striking, animation-heavy page that still loaded instantly and performed well on mobile devices.",
    solution: "We built a lightweight, GSAP-animated landing page with scroll-triggered reveals, optimized assets, and a single-field waitlist form that maximized signup conversion.",
    features: [
      "Scroll-triggered animations",
      "Social proof section",
      "One-field waitlist capture",
      "Mobile-optimized performance",
      "A/B tested CTA placement",
      "Analytics event tracking"
    ],
    results: [
      { val: "4,800+", label: "Waitlist Signups" },
      { val: "1.4s", label: "Load Time" },
      { val: "22%", label: "Conversion Rate" }
    ]
  },
  {
    id: "studiofolio",
    name: "StudioFolio Portfolio",
    client: "Independent Design Studio",
    industry: "Creative Agency",
    category: "Portfolio",
    description: "An elegant, minimal portfolio website for a design studio, showcasing case studies with immersive image galleries.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    duration: "1 Month",
    status: "Completed",
    liveUrl: "#",
    theme: "theme-port",
    layout: "grid",
    overview: "An independent design studio needed a portfolio site that let their visual work speak for itself, with smooth transitions and a gallery-first layout.",
    requirements: "A minimal, fast-loading portfolio with immersive case study pages, lazy-loaded image galleries, and a distinctive visual identity.",
    challenges: "Showcasing large, high-resolution imagery without compromising page load speed or scroll performance.",
    solution: "We implemented progressive image loading, smooth Framer Motion page transitions, and a custom grid layout system that adapted to each project's unique visual style.",
    features: [
      "Immersive case study pages",
      "Lazy-loaded image galleries",
      "Custom grid layouts",
      "Smooth page transitions",
      "Client testimonial integration",
      "Fast, minimal codebase"
    ],
    results: [
      { val: "85%", label: "Faster Load vs. Old Site" },
      { val: "3x", label: "More Inquiries" },
      { val: "100", label: "Lighthouse Score" }
    ]
  }
];
