
/* =====================================================================
   ALAA SABER — PORTFOLIO CONFIGURATION
   ===================================================================== */

const SITE = {

  /* ===================================================================
     THEME
     =================================================================== */
  theme: {
    palette: "slate",
    style: "soft",
    defaultMode: "auto",
    font: "system",
  },

  /* ===================================================================
     GUIDE
     =================================================================== */
  guide: {
    show: true,
  },

  /* ===================================================================
     COMMUNITY
     =================================================================== */
  community: {
    show: true,
    label: "Portfolio Community",
    url: "https://example.com/portfolio-community",
  },

  /* ===================================================================
     SITE / SEO
     =================================================================== */
  site: {
    url: "https://alaamosaber.github.io/",
    title: "Alaa Saber | BIM Developer & Architect",
    description:
      "BIM Developer and Architect specializing in Revit API, C#, BIM automation, and architectural modeling.",
    ogImage: "assets/img/og-image.svg",
    locale: "en",
  },

  /* ===================================================================
     NAVBAR
     =================================================================== */
  nav: {
    brand: "Alaa Saber",
    showThemeToggle: true,
    showDotRail: true,
    commandPalette: true,
  },

  /* ===================================================================
     HERO
     =================================================================== */
  hero: {
    statusText: "Available for new opportunities",
    statusOpen: true,
    eyebrow: "Hi, my name is",
    name: "Alaa Saber",
    nameHighlight: "Saber",

    tagline:
      "I develop custom tools and automation solutions using Revit API, C#, and Dynamo. I specialize in transforming engineering challenges into practical software solutions and smarter BIM workflows.",

    typewriter: false,

    primaryCta: {
      label: "View my work",
      href: "#projects",
    },

    secondaryCta: {
      label: "About me",
      href: "#about",
    },

    cv: {
      show: true,
      label: "Download CV",
      file: "assets/cv.pdf",
    },

    glanceTitle: "At a glance",

    glance: [
      {
        icon: "map-pin",
        label: "Based in",
        value: "Alexandria",
        href: "#about",
      },
      {
        icon: "user",
        label: "About",
        value: "Who I am",
        href: "#about",
      },
      {
        icon: "briefcase",
        label: "Experience",
        value: "My journey",
        href: "#experience",
      },
      {
        icon: "folder",
        label: "Projects",
        value: "See my work",
        href: "#projects",
      },
    ],
  },

  /* ===================================================================
     SECTION ORDER & VISIBILITY
     =================================================================== */
  sections: [
    { id: "about",        nav: "About",             show: true },
    { id: "now",          nav: "Now",               show: false },
    { id: "stats",        nav: "Highlights",        show: false },
    { id: "experience",   nav: "Experience",        show: true },
    { id: "education",    nav: "Education",         show: true },
    { id: "skills",       nav: "Skills",             show: true },
    { id: "projects",     nav: "Development Tools", show: true },
    { id: "gallery",      nav: "Gallery",            show: false },
    { id: "writing",      nav: "Writing",            show: false },
    { id: "testimonials", nav: "References",         show: true },
    { id: "contact",      nav: "Contact",            show: true },
  ],

  /* ===================================================================
     ABOUT
     =================================================================== */
  about: {
    intro: "A little about me",

    photo: "assets/img/portrait.svg",
    photoAlt: "Alaa Saber - BIM Developer",

    paragraphs: [
      "I'm Alaa Saber, a BIM Developer focused on developing custom tools and automation solutions for Autodesk Revit.",

      "My work involves Revit API, C#, and Dynamo, with a focus on simplifying complex workflows, automating repetitive tasks, and improving productivity in BIM projects.",

      "I enjoy turning real-world engineering challenges into practical software solutions, building tools that make BIM workflows smarter, faster, and more efficient."
    ],

    interests: [
      "BIM Automation",
      "Revit API",
      "C#",
      "Dynamo",
      "WPF",
      ".NET",
      "Software Development",
      "Game Development"
    ],

    quickFacts: [
      { label: "Location", value: "Alexandria, Egypt" },
      { label: "Pronouns", value: "She / Her" },
      { label: "Languages", value: "Arabic / English" },
      { label: "Email", value: "alaasaber931@gmail.com" },
    ],
  },

  /* ===================================================================
     NOW
     =================================================================== */
  now: {
    intro: "What I'm up to right now",
    items: [
      {
        icon: "folder",
        text: "Working on BIM development and automation projects."
      },
      {
        icon: "pen",
        text: "Developing custom Revit tools and parametric families."
      },
      {
        icon: "user",
        text: "Exploring new technologies in BIM application development."
      },
    ],
  },

  /* ===================================================================
     STATS
     =================================================================== */
  stats: {
    intro: "A few highlights",
    items: [
      { value: "5+", label: "Years of Experience" },
      { value: "5+", label: "Custom Revit Tools" },
      { value: "3+", label: "Development Technologies" },
      { value: "100%", label: "Made with Care" },
    ],
  },

  /* ===================================================================
     EXPERIENCE
     =================================================================== */
  experience: {
    intro: "My professional journey",

    items: [
      {
        title: "BIM Architect & R&D Team Member",
        org: "ARQEN",
        dates: "2026 — Present",
        logo: "",

        bullets: [
          "Execute BIM modeling tasks and develop coordinated Revit models in accordance with project requirements and standards.",

          "Contribute to the R&D team by developing and maintaining customized Revit project templates and parametric families.",

          "Research, develop, and test custom Revit add-ins and plugins to automate workflows and improve BIM productivity."
        ],
      },

      {
        title: "BIM Developer",
        org: "ArchiUs",
        dates: "2024 — 2026",
        logo: "",

        bullets: [
          "Worked full-time on the development of the company's custom Revit add-in, building tools to automate and streamline BIM workflows.",

          "Developed and enhanced plugin features using C# and the Autodesk Revit API to address project-specific requirements and improve team productivity.",

          "Contributed to the development of custom automation solutions, translating practical BIM challenges into efficient software features."
        ],
      },

      {
        title: "BIM Architect",
        org: "ArchiUs",
        dates: "2023 — 2024",
        logo: "",

        bullets: [
          "Developed BIM models for timber construction projects in the United States, working on project-specific modeling requirements.",

          "Worked on BIM modeling for projects across the Gulf region, adapting models to different project requirements and standards.",

          "Contributed to the development and delivery of accurate Revit models across a variety of architectural projects."
        ],
      },

      {
        title: "Interior Design & Shop Drawing Specialist",
        org: "IKON",
        dates: "2021 — 2023",
        logo: "",

        bullets: [
          "Worked on interior design projects, developing design concepts and layouts based on project requirements.",

          "Prepared detailed interior fit-out shop drawings based on approved design concepts and layouts.",

          "Translated approved designs into technical drawings, detailing dimensions, materials, finishes, and execution requirements.",

          "Coordinated design details to ensure accurate implementation and consistency between approved designs and construction drawings."
        ],
      },
    ],
  },

  /* ===================================================================
     EDUCATION
     =================================================================== */
  education: {
    intro: "Academic Background & Professional Certifications",

    items: [
      {
        title: "Bachelor of Fine Arts - Architecture Department",
        org: "Faculty of Fine Arts, Alexandria University",
        dates: "2020",
        logo: "",

        bullets: [
          "Graduated with Very Good grade."
        ],
      },

      {
        title: "Autodesk Professional Certification",
        org: "Autodesk",
        dates: "Certified",
        logo: "",

        bullets: [
          "Professional certification."
        ],
      },

      {
        title: "Programming for Engineers Diploma",
        org: "KAITECH",
        dates: "Completed",
        logo: "",

        bullets: [
          "Professional programming training focused on applying software development concepts to engineering applications."
        ],
      },

      {
        title: "BIM Application Development Diploma",
        org: "KAITECH",
        dates: "In Progress",
        logo: "",

        bullets: [
          "Currently studying BIM Application Development, focusing on developing software solutions and automation tools for BIM workflows."
        ],
      },
    ],
  },

  /* ===================================================================
     SKILLS
     =================================================================== */
  skills: {
    intro: "Technical Skills & Core Competencies",

    groups: [
      {
        name: "BIM & Revit Development",
        items: [
          "Autodesk Revit",
          "Revit API",
          "Dynamo",
          "BIM Modeling",
          "Revit Add-in Development",
          "Parametric Families",
        ]
      },

      {
        name: "Programming & Software Development",
        items: [
          "C#",
          "WPF",
          "MVVM",
          "Python",
          "Java",
          "Spring Boot"
        ]
      },

      {
        name: "Design & Visualization",
        items: [
          "AutoCAD",
          "3ds Max",
          "Adobe Photoshop",
          "Interior Design",
          "Shop Drawings"
        ]
      },

      {
        name: "Professional Skills",
        items: [
          "Problem Solving",
          "Technical Documentation",
          "Workflow Optimization",
          "Team Collaboration"
        ]
      }
    ],
  },

  /* ===================================================================
     DEVELOPMENT TOOLS
     =================================================================== */
  projects: {
    filters: true,
    intro: "Selected BIM Development Projects",

    items: [
      {
        featured: true,

        title: "Review Wizard",

        description:
          "A comprehensive Revit project review system developed to automate project QC based on company-specific guidelines. It includes multiple checklist-based review tools and validation features. The system also integrates a Java backend with PostgreSQL for storing user-submitted data and a Vaadin web interface for displaying the stored information.",

        image: "",
        video: "",

        tags: [
          "Revit API",
          "C#",
          "BIM QA/QC",
          "Java",
          "PostgreSQL",
          "Vaadin"
        ],

        links: [],
      },

      {
        featured: false,

        title: "LLM Integration for Revit",

        description:
          "An AI-powered Revit add-in that integrates Large Language Models (LLMs) into Revit through a dedicated plugin. The architecture avoids direct AI access to the Revit environment and does not rely on MCP, prioritizing privacy and controlled interaction.",

        image: "",
        video: "",

        tags: [
          "Revit API",
          "C#",
          "LLM Integration",
          "AI",
          "Privacy-Focused Architecture"
        ],

        links: [],
      },

      {
        featured: false,

        title: "Auto Exterior Dimensions",

        description:
          "A Revit automation tool designed to generate exterior building dimensions automatically, reducing repetitive manual work and improving documentation efficiency.",

        image: "",
        video: "",

        tags: [
          "Revit API",
          "C#",
          "Dimension Automation",
          "BIM Automation"
        ],

        links: [],
      },

      {
        featured: false,

        title: "Room Finishing Automation",

        description:
          "A Revit automation tool designed to automate room finishing operations, including floor finishes, wall finishes, and flat ceiling finishes.",

        image: "",
        video: "",

        tags: [
          "Revit API",
          "C#",
          "Floor Finishes",
          "Wall Finishes",
          "Ceiling Finishes"
        ],

        links: [],
      },

      {
        featured: false,

        title: "Level Fixer",

        description:
          "A Revit utility that changes the associated level of an element while preserving its actual physical position in the model.",

        image: "",
        video: "",

        tags: [
          "Revit API",
          "C#",
          "Level Management",
          "BIM Automation"
        ],

        links: [],
      },
    ],
  },

  /* ===================================================================
     ARCHITECTURAL PORTFOLIO
     =================================================================== */
  portfolio: {
    intro: "Explore My Architectural Work",

    categories: [
      {
        id: "revit-projects",

        title: "Revit Projects",

        description:
          "Architectural BIM projects and professional Revit modeling across different project types and regions.",

        image: "",

        items: []
      },

      {
        id: "revit-families",

        title: "Revit Families",

        description:
          "Custom parametric Revit families developed for architectural and BIM applications.",

        image: "",

        items: []
      },

      {
        id: "interior-designs",

        title: "Interior Designs",

        description:
          "Interior design projects, approved design concepts, and detailed technical shop drawings.",

        image: "",

        items: []
      }
    ]
  },

  /* ===================================================================
     GALLERY
     =================================================================== */
  gallery: {
    intro: "A few moments & visuals",

    items: [
      {
        image: "assets/img/gallery-1.svg",
        caption: "Gallery image"
      },
      {
        image: "assets/img/gallery-2.svg",
        caption: "Gallery image"
      },
      {
        image: "assets/img/gallery-3.svg",
        caption: ""
      },
      {
        image: "assets/img/gallery-4.svg",
        caption: ""
      },
      {
        image: "assets/img/gallery-5.svg",
        caption: ""
      },
      {
        image: "assets/img/gallery-6.svg",
        caption: ""
      },
    ],
  },

  /* ===================================================================
     WRITING
     =================================================================== */
  writing: {
    intro: "Notes & things I've written",

    items: [
      {
        title: "What I learned starting something new",
        date: "2024-11-02",
        blurb: "A few reflections on beginning a project from scratch.",
        url: "https://example.com/post-one",
      },

      {
        title: "On staying motivated",
        date: "2024-08-19",
        blurb: "Simple habits that help me keep going when a project gets hard.",
        url: "https://example.com/post-two",
      },

      {
        title: "My favourite tools this year",
        date: "2024-05-30",
        blurb: "A round-up of tools and technologies.",
        url: "https://example.com/post-three",
      },
    ],
  },

  /* ===================================================================
     REFERENCES
     =================================================================== */
  testimonials: {
    intro: "Professional References",

    items: [
      {
        quote: "A pleasure to work with — thoughtful, dependable, and always willing to help.",
        name: "Sam Rivera",
        role: "Colleague",
      },

      {
        quote: "Brings good energy and real care to everything they do.",
        name: "Jordan Lee",
        role: "Mentor",
      },
    ],
  },

  /* ===================================================================
     CONTACT
     =================================================================== */
  contact: {
    intro: "Say hello",
    heading: "Let's connect",

    text:
      "I'm always happy to discuss BIM development, Revit automation, architectural projects, and potential collaborations.",

    email: "alaasaber931@gmail.com",

    emailButtonLabel: "Send me an email",

    form: false,

    formAction: "https://formspree.io/f/your-id",
  },

  /* ===================================================================
     FOOTER
     =================================================================== */
  footer: {
    tagline: "Thanks for stopping by.",

    repo: {
      label: "View my GitHub",
      url: "https://github.com/AlaaMoSaber",
    },

    showCredit: true,
  },

  /* ===================================================================
     SOCIAL LINKS
     =================================================================== */
  social: [
    {
      icon: "github",
      label: "GitHub",
      url: "https://github.com/AlaaMoSaber"
    },

    {
      icon: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com/in/your-name"
    },

    {
      icon: "instagram",
      label: "Instagram",
      url: ""
    },

    {
      icon: "globe",
      label: "Website",
      url: ""
    },

    {
      icon: "mail",
      label: "Email",
      url: "mailto:alaasaber931@gmail.com"
    },
  ],

};

/* Make the config available to the page. */
window.SITE = SITE;
