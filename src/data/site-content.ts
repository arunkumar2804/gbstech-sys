/**
 * ============================================================================
 * GBSTech Incorporated — Centralized Content & Sitemap Layer
 * ============================================================================
 * Populated from the confirmed GBS Tech website specification (sitemap,
 * homepage sections, About Us, Services overview, 6 service detail pages,
 * Contact Us, Careers, and SEO titles/meta descriptions).
 * ============================================================================
 */

export type IconKey =
  | "cloud"
  | "database"
  | "shield"
  | "terminal"
  | "code"
  | "compass"
  | "users"
  | "layers"
  | "cpu"
  | "workflow"
  | "lock"
  | "globe";

export interface NavSubItem {
  label: string;
  description: string;
  href: string;
  icon: IconKey;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface ServiceDetailPageContent {
  slug:
    | "cloud-computing"
    | "web-development"
    | "devops"
    | "cyber-security"
    | "consulting"
    | "sap";
  number: string;
  label: string;
  shortDescription: string;
  overviewServiceDescription: string;
  icon: IconKey;
  imageSrc: string;
  imageAlt: string;
  seoTitle: string;
  metaDescription: string;
  heroHeadingLead: string;
  heroHeadingItalic: string;
  heroSubtitle: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  technologyGroups?: {
    title: string;
    items: string[];
  }[];
  businessValueHeading: string;
  businessValueBullets: string[];
  closingHeading: string;
  closingCtaLabel: string;
}

export const SITE_META = {
  brandName: "GBS Tech",
  legalName: "GBS Tech Incorporated",
  shortName: "GBS Tech",
  tagline: "The Leader in IT Consulting",
  foundedYear: 2012,
  domain: "gbstechsys.com",
  defaultTitle: "GBS Tech – IT Consulting & Technology Solutions",
  defaultDescription:
    "Discover GBS Tech's IT consulting, cloud computing, web development, DevOps, cyber security and SAP services for evolving business needs.",
} as const;

export const COMPANY_CONTACT = {
  officeLabel: "Corporate Headquarters",
  addressLine1: "323 S Rose St",
  addressLine2: "Palatine, IL 60067",
  country: "United States",
  phoneDisplay: "847-630-3067",
  phoneHref: "tel:+18476303067",
  email: "info@gbstechsys.com",
  emailHref: "mailto:info@gbstechsys.com",
  hours: "Monday – Friday, 8:30 AM – 6:00 PM CST",
  deliveryFootprint: "Palatine, Illinois Headquarters & Global Delivery",
} as const;

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Cloud Computing",
        description: "Build flexible and scalable cloud environments.",
        href: "/services/cloud-computing",
        icon: "cloud",
      },
      {
        label: "Web Development",
        description: "Thoughtful design, powerful development and digital solutions.",
        href: "/services/web-development",
        icon: "code",
      },
      {
        label: "DevOps",
        description: "Bridge development and operations through automation.",
        href: "/services/devops",
        icon: "workflow",
      },
      {
        label: "Cyber Security",
        description: "Protect digital assets and build greater confidence.",
        href: "/services/cyber-security",
        icon: "shield",
      },
      {
        label: "Consulting Services",
        description: "Specialized technology expertise and the right talent.",
        href: "/services/consulting",
        icon: "compass",
      },
      {
        label: "SAP Services",
        description: "SAP S/4HANA data migration, validation and cutover support.",
        href: "/services/sap",
        icon: "database",
      },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];

export const PAGE_SEO = {
  home: {
    title: "GBS Tech – IT Consulting & Technology Solutions",
    description:
      "Discover GBS Tech's IT consulting, cloud computing, web development, DevOps, cyber security and SAP services for evolving business needs.",
  },
  aboutUs: {
    title: "About GBS Tech – Technology Consulting Partner",
    description:
      "Learn about GBS Tech, established in 2012, providing specialized IT consulting, technology solutions and staffing expertise.",
  },
  services: {
    title: "IT Services & Technology Solutions – GBS Tech",
    description:
      "Explore business-focused IT services and technology solutions across cloud computing, web development, DevOps, cyber security, consulting and SAP.",
  },
  careers: {
    title: "Technology Careers & Opportunities – GBS Tech",
    description:
      "Explore professional technology opportunities across cloud computing, SAP, software development, DevOps and IT consulting.",
  },
  contactUs: {
    title: "Contact GBS Tech – Connect with Our Experts",
    description:
      "Connect with GBS Tech to discuss your technology consulting, IT services and specialized staffing requirements.",
  },
} as const;

export const HOME_CONTENT = {
  hero: {
    eyebrow: "YOUR TECHNOLOGY. OUR EXPERTISE.",
    headlineLead: "Engineering progress.",
    headlineItalic: "Enabling possibilities.",
    subtitle:
      "Connecting technology, expertise and innovation to help businesses overcome challenges, unlock opportunities and build a stronger digital future.",
    primaryCta: "Explore Our Services",
    secondaryCta: "Connect with Our Experts",
    galleryImages: [
      {
        label: "Cloud Computing",
        src: "/images/service-cloud.jpg",
        alt: "Hand holding a glowing glass cloud representing scalable cloud infrastructure",
      },
      {
        label: "IT Consulting",
        src: "/images/hero-consulting.jpg",
        alt: "IT consulting leaders collaborating on enterprise strategy",
      },
      {
        label: "DevOps",
        src: "/images/service-devops.jpg",
        alt: "Glowing infinity pipeline inside a data center representing DevOps automation",
      },
      {
        label: "Web Development",
        src: "/images/service-software.jpg",
        alt: "Software engineer writing code for modern web applications",
      },
      {
        label: "Cyber Security",
        src: "/images/service-cybersecurity.jpg",
        alt: "Glowing digital shield and lock representing cyber security resilience",
      },
      {
        label: "SAP Services",
        src: "/images/ref-hero-backdrop.jpg",
        alt: "Digital cloud, database, security, and analytics dashboard representing SAP S/4HANA solutions",
      },
      {
        label: "Skilled Teams",
        src: "/images/service-team.jpg",
        alt: "GBS Tech consulting and engineering team collaborating around a laptop",
      },
      {
        label: "Enterprise Scale",
        src: "/images/service-enterprise.jpg",
        alt: "Modern glass corporate towers representing GBS Tech enterprise delivery",
      },
    ],
    miniStats: [
      { label: "Established", value: "2012", tag: "12+ Years" },
      { label: "Technologies", value: "12+", tag: "Ecosystems" },
    ],
  },
  whoWeAre: {
    eyebrow: "WHO WE ARE",
    headingLead: "Technology for a world",
    headingItalic: "that never stands still.",
    paragraphs: [
      "Change is constant. Technology evolves, businesses grow and new challenges emerge. Navigating this landscape requires more than technology, it requires the right expertise and a partner who understands your business.",
      "Since 2012, GBS Tech has been helping organizations address complex technology requirements through specialized IT consulting, innovative solutions and skilled technology professionals.",
      "We bring together people, technology and business understanding to help organizations adapt with confidence and move forward with purpose.",
    ],
    ctaLabel: "Discover GBS Tech",
    ctaHref: "/about-us",
  },
  servicesSection: {
    eyebrow: "OUR EXPERTISE",
    headingLead: "Solving today's challenges.",
    headingItalic: "Building tomorrow's opportunities.",
    intro:
      "From modernizing technology infrastructure to strengthening digital capabilities, our services are designed around the evolving needs of your business.",
  },
  transformation: {
    eyebrow: "BUSINESS TRANSFORMATION",
    headingLead: "Making technology work",
    headingItalic: "better for business.",
    lead: "Technology should enable progress, not create barriers.",
    body: "At GBS Tech, we help businesses connect their technology investments with their strategic objectives. By combining technical capabilities with an understanding of business needs, we focus on solutions that simplify operations, strengthen performance and create lasting value.",
    pillars: [
      {
        title: "Modernize with confidence.",
        description: "Adapt your technology environment to meet changing business demands.",
        percentage: 94,
        color: "#6B4EFF",
      },
      {
        title: "Operate with greater efficiency.",
        description: "Simplify processes and strengthen productivity through technology.",
        percentage: 92,
        color: "#3AB07A",
      },
      {
        title: "Innovate with purpose.",
        description: "Explore new digital possibilities aligned with your business objectives.",
        percentage: 90,
        color: "#F59E0B",
      },
      {
        title: "Build for the future.",
        description: "Create technology foundations that evolve alongside your organization.",
        percentage: 96,
        color: "#6B4EFF",
      },
    ],
    velocityBars: [
      { label: "Cloud", heightPercent: 78, active: true },
      { label: "Web", heightPercent: 64, active: false },
      { label: "DevOps", heightPercent: 86, active: true },
      { label: "Security", heightPercent: 82, active: false },
      { label: "Consult", heightPercent: 88, active: false },
      { label: "SAP", heightPercent: 94, active: true },
    ],
  },
  whyGbsTech: {
    eyebrow: "WHY GBS TECH",
    headingLead: "More than technology.",
    headingItalic: "A partnership built on purpose.",
    items: [
      {
        title: "Experience that matters",
        description: "Supporting businesses with technology expertise since 2012.",
        featured: false,
      },
      {
        title: "Expertise across technologies",
        description:
          "Connecting diverse technical capabilities to address complex business requirements.",
        featured: false,
      },
      {
        title: "Solutions built around you",
        description:
          "Understanding your challenges before identifying the right technology approach.",
        featured: true,
      },
      {
        title: "People who make a difference",
        description:
          "Bringing skilled professionals and specialized expertise to your business.",
        featured: false,
      },
      {
        title: "Commitment beyond delivery",
        description:
          "Building relationships founded on collaboration, integrity and long-term value.",
        featured: false,
      },
    ],
  },
  technologyExpertise: {
    eyebrow: "OUR TECHNOLOGY EXPERTISE",
    headingLead: "Connected by expertise.",
    headingItalic: "Driven by innovation.",
    subtitle:
      "Our capabilities span a diverse technology ecosystem, enabling us to address business requirements across enterprise applications, digital platforms and IT infrastructure.",
    technologies: [
      "Java",
      ".NET",
      "Amazon Web Services",
      "Microsoft Azure",
      "SAP",
      "Salesforce",
      "Workday",
      "ServiceNow",
      "Oracle",
      "Cognos",
      "Data Warehousing",
      "Quality Assurance",
    ],
  },
  closingCta: {
    eyebrow: "CLOSING CTA",
    headingLead: "Let's move your",
    headingItalic: "business forward.",
    subtitle:
      "Every business challenge is an opportunity to create something better. Let's explore how our technology expertise can help you achieve your next ambition.",
    ctaLabel: "Connect with Our Experts",
    ctaHref: "/contact-us",
  },
} as const;

export const SERVICES_OVERVIEW_CONTENT = {
  hero: {
    eyebrow: "OUR SERVICES & SOLUTIONS",
    headingLead: "Technology designed",
    headingItalic: "around your business.",
    subtitle:
      "Specialized expertise and technology solutions to help businesses adapt, operate efficiently and unlock new opportunities.",
  },
  introduction: {
    eyebrow: "INTRODUCTION",
    headingLead: "Connecting business ambition",
    headingItalic: "with technology expertise.",
    paragraphs: [
      "Every business has different challenges, priorities and ambitions. The right technology approach begins with understanding what matters most to your organization.",
      "At GBS Tech, we combine specialized IT capabilities, experienced professionals and business understanding to help organizations address technology challenges and build stronger digital foundations.",
    ],
  },
  technologyExpertise: {
    eyebrow: "TECHNOLOGY EXPERTISE",
    headingLead: "Diverse capabilities.",
    headingItalic: "One business-focused approach.",
    paragraphs: [
      "Our expertise across enterprise technologies, software development, cloud platforms, data management and quality assurance enables us to support a wide range of business and technology requirements.",
      "We bring the right capabilities together to help you address challenges and pursue new opportunities.",
    ],
  },
  closingCta: {
    headingLead: "Find the right technology",
    headingItalic: "solution for your business.",
    subtitle:
      "Let's discuss your requirements and explore how our expertise can support your objectives.",
    ctaLabel: "Speak to Our Experts",
  },
} as const;

export const SERVICE_DETAILS: ServiceDetailPageContent[] = [
  {
    slug: "cloud-computing",
    number: "01",
    label: "Cloud Computing",
    shortDescription:
      "Build flexible and scalable cloud environments that support business growth, operational efficiency and evolving technology requirements.",
    overviewServiceDescription:
      "Create adaptable cloud environments that support evolving business requirements and operational efficiency.",
    icon: "cloud",
    imageSrc: "/images/service-cloud.jpg",
    imageAlt: "Minimalist frosted glass panels symbolizing scalable cloud architecture",
    seoTitle: "Cloud Computing & Consulting Services – GBS Tech",
    metaDescription:
      "Build scalable cloud environments with GBS Tech's cloud consulting, infrastructure management and AWS and Azure expertise.",
    heroHeadingLead: "Build for today.",
    heroHeadingItalic: "Scale for tomorrow.",
    heroSubtitle:
      "Flexible cloud solutions designed to support evolving business needs and strengthen digital infrastructure.",
    overviewHeading: "A stronger foundation for digital progress.",
    overviewParagraphs: [
      "As businesses evolve, their technology infrastructure must evolve with them. Traditional environments can limit flexibility, create operational complexity and make it difficult to respond to changing demands.",
      "GBS Tech helps organizations navigate cloud computing through specialized consulting and cloud environment management.",
      "From building cloud infrastructure to operating and maintaining cloud environments, we help businesses align their technology resources with operational requirements.",
      "Our approach focuses on flexibility, scalability and efficient utilization of cloud technologies.",
    ],
    capabilities: [
      {
        title: "Cloud Consulting",
        description:
          "Understand your cloud requirements and identify technology approaches aligned with your business objectives.",
      },
      {
        title: "Cloud Infrastructure",
        description:
          "Build scalable cloud environments designed to support your organization's technology needs.",
      },
      {
        title: "Cloud Operations",
        description:
          "Support the effective operation and management of cloud-based environments.",
      },
      {
        title: "Cloud Management & Maintenance",
        description:
          "Maintain cloud infrastructure to support operational consistency and evolving requirements.",
      },
    ],
    technologyGroups: [
      {
        title: "Technology Expertise",
        items: ["Amazon Web Services (AWS)", "Microsoft Azure"],
      },
    ],
    businessValueHeading: "Cloud capabilities that support business growth.",
    businessValueBullets: [
      "Greater infrastructure flexibility",
      "Improved resource utilization",
      "Support for changing business requirements",
      "Enhanced operational efficiency",
      "Scalable technology environments",
    ],
    closingHeading: "Take your business further with the cloud.",
    closingCtaLabel: "Connect with Our Cloud Experts",
  },
  {
    slug: "web-development",
    number: "02",
    label: "Web Development",
    shortDescription:
      "Create impactful digital experiences through thoughtful design, powerful development and business-focused digital solutions.",
    overviewServiceDescription:
      "Build meaningful digital experiences through effective design, development and digital communication.",
    icon: "code",
    imageSrc: "/images/service-software.jpg",
    imageAlt: "Senior web and software engineer working at a sunlit studio desk",
    seoTitle: "Web Design & Development Services – GBS Tech",
    metaDescription:
      "Strengthen your digital presence with business-focused web design, development and digital marketing expertise from GBS Tech.",
    heroHeadingLead: "Digital experiences",
    heroHeadingItalic: "built with purpose.",
    heroSubtitle:
      "Combining design, development and technology to create digital experiences that connect businesses with their audiences.",
    overviewHeading: "Your digital presence is more than a website.",
    overviewParagraphs: [
      "In a connected world, your website is often the first interaction between your business and its customers. It needs to communicate clearly, function effectively and reflect the value your organization delivers.",
      "At GBS Tech, we bring together web design, software development and digital marketing expertise to help businesses establish and strengthen their digital presence.",
      "Our approach begins with understanding your business requirements, identifying the right strategy and supporting the implementation of effective digital solutions.",
    ],
    capabilities: [
      {
        title: "Web Design",
        description:
          "Create intuitive and visually engaging digital interfaces aligned with your business identity and objectives.",
      },
      {
        title: "Web Development",
        description:
          "Develop functional web solutions that support business requirements and meaningful user experiences.",
      },
      {
        title: "Digital Strategy",
        description:
          "Identify digital opportunities and develop approaches aligned with your organization's goals.",
      },
      {
        title: "Digital Marketing",
        description:
          "Support your digital presence through marketing initiatives that help businesses connect with their target audiences.",
      },
      {
        title: "Implementation Support",
        description:
          "Translate digital strategies into practical solutions through structured development and implementation.",
      },
    ],
    businessValueHeading: "Create a stronger digital presence.",
    businessValueBullets: [
      "Improved online brand communication",
      "More meaningful user experiences",
      "Effective digital engagement",
      "Technology aligned with business objectives",
      "Stronger online visibility",
    ],
    closingHeading: "Bring your digital ambitions to life.",
    closingCtaLabel: "Connect with Our Web Development Experts",
  },
  {
    slug: "devops",
    number: "03",
    label: "DevOps",
    shortDescription:
      "Bridge development and operations through automation, collaboration and streamlined technology delivery.",
    overviewServiceDescription:
      "Streamline development and operations through automation and collaborative delivery practices.",
    icon: "workflow",
    imageSrc: "/images/service-devops.jpg",
    imageAlt: "Development and operations engineers collaborating in a bright modern workspace",
    seoTitle: "DevOps Consulting & Automation Services – GBS Tech",
    metaDescription:
      "Improve technology delivery and operational productivity through DevOps consulting, process automation and implementation support.",
    heroHeadingLead: "Move faster.",
    heroHeadingItalic: "Work smarter.",
    heroSubtitle:
      "Connect development, operations and automation to create more efficient technology delivery environments.",
    overviewHeading: "Bridging the gap between development and operations.",
    overviewParagraphs: [
      "As software becomes increasingly central to business operations, organizations need development and operational processes that work together effectively.",
      "Disconnected workflows, manual processes and operational complexity can slow progress and impact productivity.",
      "GBS Tech helps organizations implement DevOps practices that strengthen collaboration, streamline workflows and support more efficient technology delivery.",
      "By connecting people, processes and automation, we help businesses create a more coordinated approach to development and operations.",
    ],
    capabilities: [
      {
        title: "DevOps Consulting",
        description:
          "Assess existing development and operational practices and identify opportunities for improvement.",
      },
      {
        title: "Process Automation",
        description:
          "Reduce repetitive manual activities through automation-focused approaches.",
      },
      {
        title: "DevOps Implementation",
        description:
          "Support the adoption of DevOps practices aligned with your technology environment.",
      },
      {
        title: "Workflow Optimization",
        description:
          "Improve coordination between development and operations to support efficient delivery.",
      },
    ],
    businessValueHeading: "Build a more efficient delivery environment.",
    businessValueBullets: [
      "Improved operational productivity",
      "Reduced dependence on manual processes",
      "Stronger collaboration between teams",
      "Streamlined technology workflows",
      "Opportunities for cost optimization",
    ],
    closingHeading: "Transform the way your technology teams work.",
    closingCtaLabel: "Connect with Our DevOps Experts",
  },
  {
    slug: "cyber-security",
    number: "04",
    label: "Cyber Security",
    shortDescription:
      "Protect your digital assets, address evolving threats and build greater confidence in your technology environment.",
    overviewServiceDescription:
      "Protect business-critical digital assets and strengthen confidence in your technology environment.",
    icon: "shield",
    imageSrc: "/images/service-cybersecurity.jpg",
    imageAlt: "Sleek enterprise glass corridor representing security and digital resilience",
    seoTitle: "Cyber Security Consulting Services – GBS Tech",
    metaDescription:
      "Protect your digital assets with cyber security expertise and security-focused technology consulting from GBS Tech.",
    heroHeadingLead: "Protect what matters.",
    heroHeadingItalic: "Move forward with confidence.",
    heroSubtitle:
      "Security-focused technology expertise to help businesses safeguard digital assets in an evolving threat landscape.",
    overviewHeading: "Security is fundamental to business resilience.",
    overviewParagraphs: [
      "As organizations become more digitally connected, protecting information, applications and technology infrastructure becomes increasingly important.",
      "Evolving cyber threats create challenges that require awareness, expertise and a security-conscious approach to technology.",
      "GBS Tech provides cyber security expertise to help businesses address digital security requirements and protect their technology assets.",
      "We focus on understanding business environments and supporting security approaches aligned with organizational needs.",
    ],
    capabilities: [
      {
        title: "Cyber Security Consulting",
        description:
          "Understand your digital security requirements and identify relevant technology approaches.",
      },
      {
        title: "Digital Asset Protection",
        description:
          "Support initiatives focused on protecting business-critical information and technology assets.",
      },
      {
        title: "Security Expertise",
        description:
          "Access skilled technology professionals to address your organization's cyber security requirements.",
      },
      {
        title: "Security-Focused Technology Support",
        description:
          "Strengthen security considerations across your business technology environment.",
      },
    ],
    businessValueHeading: "Build confidence in your digital environment.",
    businessValueBullets: [
      "Stronger protection of digital assets",
      "Greater awareness of technology security requirements",
      "Improved security-focused decision-making",
      "Support for business resilience",
      "Increased confidence in digital operations",
    ],
    closingHeading: "Build a more secure digital future.",
    closingCtaLabel: "Connect with Our Cyber Security Experts",
  },
  {
    slug: "consulting",
    number: "05",
    label: "Consulting Services",
    shortDescription:
      "Connect your business objectives with specialized technology expertise and the right talent to drive meaningful progress.",
    overviewServiceDescription:
      "Access specialized technology expertise and skilled professionals aligned with your business requirements.",
    icon: "compass",
    imageSrc: "/images/service-team.jpg",
    imageAlt: "GBS Tech consulting and staffing specialists collaborating with clients",
    seoTitle: "IT Consulting & Technology Staffing – GBS Tech",
    metaDescription:
      "Access specialized IT consultants, technology staffing and offshore delivery expertise aligned with your business requirements.",
    heroHeadingLead: "The right expertise",
    heroHeadingItalic: "makes all the difference.",
    heroSubtitle:
      "Connecting business challenges with specialized technology capabilities and skilled professionals.",
    overviewHeading: "People. Technology. Business understanding.",
    overviewParagraphs: [
      "Technology initiatives succeed when the right expertise is aligned with the right business objectives.",
      "As organizations navigate changing technology landscapes, access to skilled professionals and specialized consulting capabilities becomes essential.",
      "At GBS Tech, we help businesses address technology challenges through IT consulting, technical expertise and staffing solutions.",
      "Our team brings together professionals with diverse technology backgrounds and industry experience, helping organizations strengthen their capabilities and support critical business initiatives.",
      "From specialized technology requirements to resource needs, we focus on connecting businesses with the expertise they need.",
    ],
    capabilities: [
      {
        title: "IT Consulting",
        description:
          "Provide technology expertise aligned with business requirements and strategic objectives.",
      },
      {
        title: "Technology Staffing",
        description:
          "Connect organizations with skilled professionals across a diverse range of technology disciplines.",
      },
      {
        title: "Specialized Technology Expertise",
        description:
          "Support complex technology requirements through experienced technical and functional professionals.",
      },
      {
        title: "Offshore Delivery Support",
        description:
          "Extend business capabilities through access to offshore technology expertise and delivery resources.",
      },
      {
        title: "Business-Focused Technology Solutions",
        description:
          "Identify technology and resource approaches that align with organizational requirements.",
      },
    ],
    technologyGroups: [
      {
        title: "Software & Application Technologies",
        items: ["Java", ".NET", "Application Development"],
      },
      {
        title: "Enterprise Platforms",
        items: ["SAP", "Salesforce", "Workday", "ServiceNow", "Oracle Applications"],
      },
      {
        title: "Cloud & Infrastructure",
        items: ["AWS", "Microsoft Azure", "DevOps", "Networking"],
      },
      {
        title: "Data & Quality",
        items: ["Data Warehousing", "Cognos", "Quality Assurance"],
      },
    ],
    businessValueHeading: "Strengthen your business with the right expertise.",
    businessValueBullets: [
      "Access to specialized technology professionals",
      "Flexible staffing capabilities",
      "Improved alignment between technology and business needs",
      "Support for critical technology initiatives",
      "Greater organizational adaptability",
    ],
    closingHeading: "Connect with the expertise your business needs.",
    closingCtaLabel: "Discuss Your Requirements",
  },
  {
    slug: "sap",
    number: "06",
    label: "SAP Services",
    shortDescription:
      "Navigate complex enterprise transformations with specialized SAP expertise, data migration and implementation support.",
    overviewServiceDescription:
      "Support enterprise transformation through SAP data migration, validation, cutover and specialized consulting expertise.",
    icon: "database",
    imageSrc: "/images/ref-hero-backdrop.jpg",
    imageAlt: "Laptop displaying glowing cloud, database, security, and analytics panels representing SAP S/4HANA transformation",
    seoTitle: "SAP Consulting & S/4HANA Migration – GBS Tech",
    metaDescription:
      "Explore SAP S/4HANA data migration, data validation, reconciliation, cutover support and specialized SAP staffing services.",
    heroHeadingLead: "Transform enterprise complexity",
    heroHeadingItalic: "into business progress.",
    heroSubtitle:
      "Specialized SAP expertise to support enterprise transformation, data migration and technology initiatives.",
    overviewHeading: "Enable a more connected enterprise.",
    overviewParagraphs: [
      "Enterprise transformation involves more than implementing new technology. It requires reliable data, coordinated processes and the right expertise at every stage.",
      "As organizations evolve their SAP environments, managing data migration, maintaining accuracy and preparing for critical system transitions become essential priorities.",
      "GBS Tech provides specialized SAP services designed to support these requirements through functional expertise, technical capabilities and experienced SAP professionals.",
      "From SAP S/4HANA data migration to cutover execution, we help businesses navigate enterprise technology initiatives with greater clarity and confidence.",
    ],
    capabilities: [
      {
        title: "SAP S/4HANA Data Migration",
        description:
          "Support the movement of business-critical data into SAP S/4HANA environments through structured migration activities.",
      },
      {
        title: "Data Validation & Reconciliation",
        description:
          "Support data accuracy, consistency and reliability through validation and reconciliation processes.",
      },
      {
        title: "Cutover Planning & Execution",
        description:
          "Assist organizations in preparing for and executing critical system transitions through coordinated cutover activities.",
      },
      {
        title: "SAP Functional Staffing",
        description:
          "Connect businesses with skilled SAP functional professionals aligned with enterprise process requirements.",
      },
      {
        title: "SAP Technical Staffing",
        description:
          "Provide access to specialized SAP technical professionals to support enterprise technology initiatives.",
      },
    ],
    businessValueHeading: "Move forward with greater enterprise confidence.",
    businessValueBullets: [
      "Improved data accuracy and consistency",
      "Structured enterprise migration activities",
      "Better preparation for system transitions",
      "Access to specialized SAP expertise",
      "Support for enterprise transformation initiatives",
    ],
    closingHeading: "Unlock the next stage of your SAP journey.",
    closingCtaLabel: "Connect with Our SAP Experts",
  },
];

export const ABOUT_US_CONTENT = {
  hero: {
    eyebrow: "ABOUT GBS TECH",
    headingLead: "Progress begins with",
    headingItalic: "the right expertise.",
    subtitle:
      "Bringing people, technology and purpose together to help businesses navigate change and create new possibilities.",
  },
  story: {
    eyebrow: "OUR STORY",
    headingLead: "Built on expertise.",
    headingItalic: "Focused on the future.",
    paragraphs: [
      "Founded in 2012, GBS Tech Incorporated was established with a commitment to helping businesses unlock the potential of information technology.",
      "As the digital landscape continues to evolve, organizations face increasingly complex challenges, from managing technology infrastructure and enterprise applications to finding the right expertise for critical business initiatives.",
      "At GBS Tech, we bring together experienced technology professionals, specialized consulting capabilities and a business-focused approach to address these challenges.",
      "Our expertise spans cloud computing, web development, DevOps, cyber security, IT consulting and SAP services. Supported by our staffing and offshore delivery capabilities, we help businesses access the technology solutions and talent they need to move forward.",
      "We believe successful technology partnerships are built on understanding, collaboration and a shared commitment to progress.",
    ],
  },
  vision: {
    eyebrow: "OUR VISION",
    heading: "Enabling a stronger digital future.",
    body: "To be a trusted technology partner that empowers businesses to adapt, innovate and achieve sustainable growth in an evolving digital world.",
  },
  mission: {
    eyebrow: "OUR MISSION",
    heading: "Turning expertise into business value.",
    body: "To deliver business-focused technology solutions and specialized expertise through innovation, collaboration and a commitment to excellence.",
  },
  coreValues: {
    eyebrow: "OUR CORE VALUES",
    headingLead: "The principles",
    headingItalic: "that guide us.",
    values: [
      {
        title: "Integrity",
        description:
          "Building trust through transparency, accountability and responsible business practices.",
      },
      {
        title: "Innovation",
        description:
          "Embracing new technologies, fresh perspectives and better ways of solving challenges.",
      },
      {
        title: "Excellence",
        description:
          "Striving for quality and continuous improvement in our work.",
      },
      {
        title: "Collaboration",
        description:
          "Bringing people and expertise together to achieve shared objectives.",
      },
      {
        title: "Client Commitment",
        description:
          "Understanding our clients' requirements and keeping their business goals at the center of our approach.",
      },
    ],
  },
  approach: {
    eyebrow: "OUR APPROACH",
    headingLead: "Understanding challenges.",
    headingItalic: "Delivering possibilities.",
    steps: [
      {
        step: "01",
        title: "Understand",
        description:
          "We begin by understanding your business, technology environment and objectives.",
      },
      {
        step: "02",
        title: "Align",
        description:
          "We identify the right expertise and technology solutions for your requirements.",
      },
      {
        step: "03",
        title: "Deliver",
        description:
          "We bring together skilled professionals and practical technology capabilities to support your initiatives.",
      },
      {
        step: "04",
        title: "Evolve",
        description:
          "We focus on continuous improvement and solutions that adapt to changing business needs.",
      },
    ],
  },
  closingCta: {
    headingLead: "Your ambitions.",
    headingItalic: "Our expertise.",
    subtitle:
      "Discover how GBS Tech can support your business and technology objectives.",
    ctaLabel: "Connect with Us",
  },
} as const;

export const CONTACT_US_CONTENT = {
  hero: {
    eyebrow: "CONTACT US",
    headingLead: "Let's start",
    headingItalic: "something meaningful.",
    subtitle:
      "Every business challenge begins with a conversation. Let's explore how our technology expertise can help you move forward.",
  },
  connect: {
    eyebrow: "CONNECT WITH US",
    headingLead: "Tell us what",
    headingItalic: "you want to achieve.",
    subtitle:
      "Whether you're looking to strengthen your digital capabilities, modernize enterprise technology or access specialized IT expertise, we're here to understand your requirements.",
    channels: [
      {
        title: "Business Enquiries",
        description:
          "Discuss your business challenges and technology requirements with our team.",
        topic: "Business Enquiries",
      },
      {
        title: "Technology Consulting & Staffing",
        description:
          "Connect with us to explore specialized technology expertise and staffing solutions.",
        topic: "Technology Consulting & Staffing",
      },
      {
        title: "Careers & Opportunities",
        description:
          "Share your profile and discover professional opportunities aligned with your skills.",
        topic: "Careers & Opportunities",
      },
      {
        title: "Partnership Enquiries",
        description:
          "Explore possibilities to collaborate and create shared business value.",
        topic: "Partnership Enquiries",
      },
    ],
  },
  form: {
    eyebrow: "CONTACT FORM",
    heading: "How can we help you?",
    subtitle:
      "Share a few details about your requirements, and our team will connect with you.",
    submitLabel: "Submit Enquiry",
  },
} as const;

export const CAREERS_CONTENT = {
  eyebrow: "CAREERS & OPPORTUNITIES",
  headingLead: "Grow your career with",
  headingItalic: "purposeful technology.",
  subtitle:
    "Explore professional technology opportunities across cloud computing, SAP, software development, DevOps and IT consulting.",
  tracks: [
    {
      title: "Cloud Computing & DevOps",
      description:
        "Architect and automate scalable AWS and Microsoft Azure environments alongside collaborative engineering teams.",
      focus: "AWS · Azure · CI/CD · Automation",
    },
    {
      title: "SAP Functional & Technical",
      description:
        "Lead SAP S/4HANA data migrations, validation, reconciliation, cutover execution and core module delivery.",
      focus: "S/4HANA · Data Migration · Functional & Technical",
    },
    {
      title: "Software & Web Engineering",
      description:
        "Build enterprise Java and .NET systems, modern web interfaces, data warehousing and quality assurance workflows.",
      focus: "Java · .NET · Web · Data & QA",
    },
    {
      title: "Cyber Security & Consulting",
      description:
        "Advise clients on protecting digital assets, strengthening operational resilience and aligning IT with business goals.",
      focus: "Cyber Security · IT Strategy · Advisory",
    },
  ],
  ctaHeading: "Share your profile with our team.",
  ctaSubtitle:
    "Looking for your next consulting or engineering role? Connect with our recruiting and delivery leads.",
  ctaLabel: "Submit Profile via Contact Us",
} as const;
