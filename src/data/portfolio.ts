export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceRole {
  title: string;
  duration: string;
  isPromotion?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  logo: string;
  logoType?: "image" | "svg";
  website: string;
  designation: string;
  duration: string;
  earlierRoles?: ExperienceRole[];
  description: string;
  responsibilities: string[];
  skills: string[];
  contextNotice?: string;
  marketFocus: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  shortDescription: string;
  marketExposure: string;
  iconName: string;
  gradient: string;
}

export interface ServiceCategory {
  category: string;
  iconName: string;
  description: string;
  items: {
    name: string;
    description: string;
    tags: string[];
  }[];
}

export const portfolioData = {
  personal: {
    name: "Muhammad Ahsan Arshad",
    shortName: "AHsan.",
    title: "Muhammad Ahsan Arshad",
    positioning: "Business Development × Technology × AI",
    headline: "Connecting Business Opportunities with Technology.",
    introShort:
      "Business Development professional with a foundation in Software Engineering, exploring opportunities across AI, emerging technologies, and digital innovation.",
    introFull: [
      "I'm Muhammad Ahsan Arshad, a Business Development professional with an academic foundation in Software Engineering and an interest in emerging technologies.",
      "I work at the intersection of business and technology, exploring opportunities where AI, software, cloud computing, and digital innovation can address real-world business challenges.",
      "My experience spans B2B lead generation, market research, prospecting, client engagement, partner coordination, and technology solution positioning across international markets.",
      "I believe successful technology adoption begins with understanding business problems and connecting them with the right solutions.",
    ],
    journeyText: [
      "My journey combines a background in Software Engineering with professional experience in business development.",
      "Over time, I've developed an interest in understanding how businesses operate, identifying growth opportunities, researching markets, and connecting organizations with technology-driven solutions.",
      "From international prospecting and client engagement to exploring emerging technologies, my work has helped me develop a perspective that brings business understanding and technological awareness together.",
      "I enjoy exploring new markets, understanding business challenges, and identifying opportunities where technology can make a meaningful difference.",
    ],
    // statusIndicator: "Open to Strategic Discussions & Collaborations",
    profileImage: "/images/ahsan-profile.jpg",
    cvFile: "/files/Ahsan-Arshad-CV.pdf",
    website: "https://ahsan.theuntolds.dev",
    parentDomain: "theuntolds.dev",
    contact: {
      email: "m.ahsan.ar.official@gmail.com",
      phone: "+92 322 8062698",
      phoneRaw: "+923228062698",
      linkedin: "https://www.linkedin.com/in/muhammad-ahsan-bd/",
      location: "Lahore, Pakistan",
      githubPlaceholder: "https://github.com/placeholder-ahsan",
    },
    targetAudiences: [
      "Recruiters and hiring managers",
      "Technology companies",
      "Business owners",
      "Potential clients",
      "Professional connections",
      "International business partners",
    ],
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Expertise", href: "#expertise" },
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  experiences: [
    {
      id: "bitlogix",
      company: "BITLOGIX",
      logo: "/logos/bitlogix.webp",
      website: "https://ebitlogix.com/",
      designation: "Business Development Executive (BDE)",
      duration: "November 2026 – Present",
      description:
        "Supporting business development initiatives through partner coordination, opportunity tracking, business communication, documentation management, and identification of IT project bidding opportunities.",
      responsibilities: [
        "Researching World Bank IT project bidding and procurement opportunities.",
        "Identifying relevant tenders and potential business opportunities.",
        "Supporting partner identification and coordination.",
        "Maintaining client, partner, and opportunity records.",
        "Managing professional correspondence and follow-ups.",
        "Organizing NDAs, agreements, company profiles, and documentation.",
        "Tracking opportunities, deadlines, pending tasks, and action items.",
        "Preparing progress reports for the Director of Business Development.",
        "Coordinating meetings and maintaining meeting notes.",
      ],
      skills: [
        "World Bank IT Bidding",
        "Tender Identification",
        "Partner Coordination",
        "Opportunity Tracking",
        "NDA & Documentation",
        "Executive Progress Reporting",
        "Business Correspondence",
      ],
      contextNotice:
        "Bitlogix identifies and bids on IT opportunities globally, including World Bank procurement tenders. Role focuses strictly on market research, documentation, and partner coordination (not World Bank direct employment).",
      marketFocus: "Global & Multilateral IT Procurement",
    },
    {
      id: "purelogics",
      company: "PureLogics",
      logo: "/logos/purelogics.png",
      website: "https://purelogics.com/",
      designation: "Business Development Associate",
      duration: "March 2026 – November 2026",
      description:
        "Worked on B2B business development and prospecting initiatives, focusing on identifying potential clients and opportunities across the United States.",
      responsibilities: [
        "Researched B2B prospects across the US market.",
        "Focused on healthcare, fintech, retail, logistics, and education.",
        "Identified decision-makers using LinkedIn Sales Navigator.",
        "Conducted personalized LinkedIn and email outreach.",
        "Arranged discovery meetings.",
        "Explored opportunities involving software development, AI, and digital solutions.",
        "Supported client research and solution positioning.",
      ],
      skills: [
        "US Market Prospecting",
        "LinkedIn Sales Navigator",
        "Cold Email Outreach",
        "Discovery Meeting Scheduling",
        "Decision Maker Targeting",
        "Solution Positioning",
        "B2B Account Research",
      ],
      marketFocus: "United States (US B2B Technology Market)",
    },
    {
      id: "narsun-studios",
      company: "Narsun Studios",
      logo: "/logos/narsun.svg",
      website: "https://narsunstudios.com/",
      designation: "Lead Generation Executive",
      duration: "February 2025 – February 2026",
      earlierRoles: [
        {
          title: "Business Development Intern",
          duration: "January 2025 – February 2025",
          isPromotion: true,
        },
      ],
      description:
        "Supported international business development and lead generation activities, particularly focused on the Saudi Arabian market and large-scale digital initiatives.",
      responsibilities: [
        "Researched potential business opportunities in Saudi Arabia.",
        "Explored projects related to Saudi Vision 2030.",
        "Researched aviation, real estate, smart cities, and infrastructure opportunities.",
        "Researched projects such as NEOM, The Line, Qiddiya, Diriyah Gate, and Red Sea Global.",
        "Identified prospects and relevant decision-makers.",
        "Supported business outreach and opportunity research.",
        "Explored opportunities involving emerging technologies and digital solutions.",
      ],
      skills: [
        "Saudi Vision 2030 Research",
        "NEOM & Giga-Projects",
        "Smart Cities & Aviation",
        "Decision-Maker Mapping",
        "International Prospecting",
        "Emerging Tech Lead Generation",
        "Internal Career Progression",
      ],
      marketFocus: "Saudi Arabia (KSA) & Middle East",
    },
  ],

  expertise: {
    businessDevelopment: [
      { name: "B2B Lead Generation", description: "Multi-channel prospecting and pipeline generation" },
      { name: "Market Research", description: "In-depth competitive landscape and domain analysis" },
      { name: "Account Research", description: "Target account profiling and tech stack discovery" },
      { name: "International Prospecting", description: "Market-specific outreach across US, KSA, and global regions" },
      { name: "LinkedIn Sales Navigator", description: "Advanced Boolean query mapping and executive targeting" },
      { name: "Cold Email Outreach", description: "Personalized, value-centric communication sequences" },
      { name: "Prospect Qualification", description: "Needs discovery, ICP matching, and opportunity scoring" },
      { name: "Partner Coordination", description: "Liaison between executive leadership, partners, and vendors" },
      { name: "Client Engagement", description: "Initial stakeholder discovery and discovery calls" },
      { name: "Business Communication", description: "Formal enterprise correspondence, proposals, and briefs" },
      { name: "Opportunity Identification", description: "Uncovering technology gaps and procurement tenders" },
      { name: "Relationship Management", description: "Nurturing professional connections and long-term rapport" },
      { name: "Documentation and Reporting", description: "NDA management, pipeline tracking, and executive summaries" },
    ],
    technologyInnovation: [
      { name: "Artificial Intelligence", description: "LLMs, intelligent agents, and workflow automation" },
      { name: "AI Solutions", description: "Contextual RAG systems and conversational intelligence" },
      { name: "Cloud Computing", description: "Scalable cloud infrastructures (AWS, GCP, Azure principles)" },
      { name: "DevOps Concepts", description: "Continuous integration, deployment pipelines, and observability" },
      { name: "Digital Transformation", description: "Modernizing legacy business processes with software" },
      { name: "Software Development Concepts", description: "Clean architecture, APIs, data modeling, and web frameworks" },
      { name: "Emerging Technologies", description: "Spatial computing, AR/VR, and digital twin environments" },
      { name: "Technology Consulting", description: "Translating technical capabilities into measurable business ROI" },
      { name: "Digital Innovation", description: "Evaluating market disruption and emerging technology adoption" },
    ],
  },

  services: [
    {
      category: "Software & Application Development",
      iconName: "Code2",
      description: "Prospecting and opportunity discovery for robust cross-platform applications and custom enterprise web portals.",
      items: [
        {
          name: "Web Development",
          description: "Full-stack web applications, SaaS platforms, enterprise portals, and responsive interfaces.",
          tags: ["Next.js", "React", "Node.js", "Enterprise Portals"],
        },
        {
          name: "Mobile App Development",
          description: "High-performance iOS and Android mobile applications designed for engagement and scale.",
          tags: ["iOS", "Android", "Cross-Platform", "App Ecosystems"],
        },
      ],
    },
    {
      category: "Artificial Intelligence",
      iconName: "Sparkles",
      description: "Identifying enterprise bottlenecks and positioning automated intelligence to streamline customer and operational workflows.",
      items: [
        {
          name: "AI & Automation",
          description: "Conversational AI agents, customer support automation, generative intelligence, and retrieval-augmented pipelines.",
          tags: ["Customer Chatbots", "RAG Pipelines", "LLM Integration", "Workflow Bots"],
        },
      ],
    },
    {
      category: "Emerging Technologies",
      iconName: "Glasses",
      description: "Exploring state-of-the-art interactive digital experiences tailored for futuristic real estate, smart cities, and immersive visualization.",
      items: [
        {
          name: "Augmented Reality (AR)",
          description: "Interactive real-world overlays for product previews, maintenance guides, and contextual brand experiences.",
          tags: ["Spatial AR", "Interactive 3D", "Brand Activation"],
        },
        {
          name: "Virtual Reality (VR)",
          description: "Fully immersive simulation environments for architectural walkthroughs, industrial training, and virtual venues.",
          tags: ["Immersive Spaces", "Simulation", "Architectural Walkthroughs"],
        },
        {
          name: "Digital Twins",
          description: "Virtual replicas of physical environments and urban assets for real-time simulation and predictive management.",
          tags: ["Smart City Twins", "Asset Modeling", "Real-time Telemetry"],
        },
      ],
    },
    {
      category: "Cloud & Infrastructure",
      iconName: "Cloud",
      description: "Positioning enterprise-grade cloud modernization, secure hosting architectures, and streamlined DevOps practices.",
      items: [
        {
          name: "Cloud Computing",
          description: "Scalable cloud infrastructures, multi-tenant database systems, and secure serverless architectures.",
          tags: ["AWS", "Google Cloud", "Scalability", "High Availability"],
        },
        {
          name: "DevOps",
          description: "Automated build and release pipelines, container orchestration, and system reliability monitoring.",
          tags: ["CI/CD", "Containerization", "Monitoring", "System Reliability"],
        },
      ],
    },
  ],

  industries: [
    {
      id: "healthcare",
      name: "Healthcare",
      shortDescription: "Digital patient management, HIPAA-conscious solutions, and healthtech workflows.",
      marketExposure: "United States (US B2B Tech Market)",
      iconName: "HeartPulse",
      gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
    },
    {
      id: "fintech",
      name: "Fintech",
      shortDescription: "Payment integrations, automated billing platforms, and secure financial software.",
      marketExposure: "United States & Global B2B",
      iconName: "Landmark",
      gradient: "from-emerald-500/10 via-blue-500/5 to-transparent",
    },
    {
      id: "aviation",
      name: "Aviation",
      shortDescription: "Airport passenger experience, ground operations, and airline digital modernizations.",
      marketExposure: "Saudi Arabia (Vision 2030 Initiatives)",
      iconName: "Plane",
      gradient: "from-sky-500/10 via-indigo-500/5 to-transparent",
    },
    {
      id: "real-estate",
      name: "Real Estate",
      shortDescription: "PropTech, interactive 3D virtual tours, tenant portals, and property management systems.",
      marketExposure: "Middle East & Regional Developments",
      iconName: "Building2",
      gradient: "from-amber-500/10 via-blue-500/5 to-transparent",
    },
    {
      id: "smart-cities",
      name: "Smart Cities",
      shortDescription: "Connected urban environments, intelligent surveillance, and IoT sensor platforms.",
      marketExposure: "Saudi Mega-Projects (NEOM, The Line)",
      iconName: "Cpu",
      gradient: "from-cyan-500/10 via-blue-500/5 to-transparent",
    },
    {
      id: "logistics",
      name: "Logistics",
      shortDescription: "Supply chain visibility, route optimization tools, and warehouse dispatch software.",
      marketExposure: "United States & Regional Supply Chains",
      iconName: "Truck",
      gradient: "from-indigo-500/10 via-blue-500/5 to-transparent",
    },
    {
      id: "retail",
      name: "Retail",
      shortDescription: "Omnichannel e-commerce, AI conversational assistants, and customer engagement.",
      marketExposure: "United States & Domestic Brands",
      iconName: "ShoppingBag",
      gradient: "from-purple-500/10 via-blue-500/5 to-transparent",
    },
    {
      id: "education",
      name: "Education",
      shortDescription: "Learning management systems (LMS), student engagement portals, and digital assessments.",
      marketExposure: "United States & Institutional Tech",
      iconName: "GraduationCap",
      gradient: "from-teal-500/10 via-blue-500/5 to-transparent",
    },
    {
      id: "infrastructure",
      name: "Infrastructure",
      shortDescription: "Civil engineering software, procurement tender tracking, and public asset management.",
      marketExposure: "KSA Giga-Projects & World Bank Bidding",
      iconName: "Network",
      gradient: "from-blue-600/10 via-cyan-500/5 to-transparent",
    },
  ],

  featuredProject: {
    name: "Promptly Bot",
    tagline: "Your AI Employee That Never Sleeps.",
    category: "AI SaaS / Customer Engagement Automation",
    website: "https://promptlybot.com/",
    logo: "/logos/promptlybot.svg",
    description:
      "Promptly Bot is an AI-powered platform designed to help service businesses automate customer engagement and provide round-the-clock assistance.",
    actualContribution:
      "Pre-planning the project, requirements elicitation, project management, and comprehensive documentation.",
    features: [
      "AI-powered customer support chatbot",
      "Multi-tenant SaaS architecture",
      "Business-specific knowledge and Q&A",
      "Retrieval-Augmented Generation (RAG)",
      "Embedded website chat widget",
      "Administrative analytics dashboard",
      "Customer conversation management",
      "Subscription and payment integration",
    ],
    techStack: [
      "Next.js",
      "FastAPI",
      "MongoDB",
      "Google Gemini",
      "WebSockets",
      "Stripe",
    ],
  },

  education: [
    {
      institution: "The Superior University",
      degree: "Bachelor of Science in Computer Software Engineering",
      duration: "2022 – 2026",
      achievement: "Completed BS Software Engineering with a 4.00/4.00 SGPA in the final semester and 90.60% reported result.",
      highlights: [
        "Rigorous foundation in software engineering principles, algorithms, and system architecture",
        "Coursework in Requirements Engineering, Database Management Systems, and Software Project Management",
        "Directly bridged theoretical computer science with commercial technology positioning",
      ],
    },
    {
      institution: "Concordia Group of Colleges",
      degree: "Intermediate in Pre-Engineering",
      duration: "Foundational Studies",
      achievement: "Graduated with strong analytical, mathematical, and scientific fundamentals.",
      highlights: [
        "Advanced mathematics, physics, and analytical problem-solving foundation",
        "Prepared analytical rigor required for technical requirement discovery",
      ],
    },
  ],
};
