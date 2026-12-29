/* =====================================================================
   YOUR PORTFOLIO CONTENT  —  edit this file, nothing else.
   =====================================================================
   This is the ONLY file you need to change for normal edits.
   The page reads everything below and builds itself from it.

   New here? Open the website and read the friendly "Start here" box at
   the top — it walks you through the first steps. (You can hide that box
   later: see GUIDE below.)

   How this file works:
     • Lines starting with //  are comments (notes to you). They are
       ignored by the website. You can read them or delete them.
     • Each setting looks like   key: "value",
       Change the text inside the "quotes". Keep the quotes and the
       comma at the end.
     • A 👉 EDIT marker means "this is a thing you'll probably change".

   If something breaks after an edit, you most likely deleted a quote,
   a comma, or a curly brace { }. Undo your last change and try again.
   (Tip: edit in VS Code — it's free and colours the text, so a missing
   quote is easy to spot.)
   ===================================================================== */


/* =====================================================================
   ⭐ QUICK START — edit these 6 things first (5 minutes)
   ---------------------------------------------------------------------
   1. your name ........... HERO → name
   2. your tagline ........ HERO → tagline
   3. your photo .......... ABOUT → photo  (drop a file in /assets/img)
   4. one project ......... PROJECTS → first item in the list
   5. your email .......... CONTACT → email   (and SOCIAL → mail)
   6. the accent colour ... THEME → palette   ("slate" "forest" "sunset" "violet" "rose" "ocean" "mono")
      (and try THEME → style  "soft" or "flat"  for a whole different look)

   The example content below is GENERIC on purpose — it fits anyone
   (student, designer, writer, maker, career-changer…). Replace it with
   your own. Everything already looks finished, so take your time.
   ===================================================================== */


const SITE = {

  /* ===================================================================
     ===== THEME (colours & font) =====================================
     ===================================================================
     Pick ONE palette name below. To preview another, change the word
     and refresh — OR just click the colour buttons in the "Start here"
     box on the website. Want fully custom colours? Open css/styles.css
     and edit the variables at the very top — the README shows you how. */
  theme: {
    palette: "slate",        // 👉 EDIT — colour: "slate" "forest" "sunset" "violet" "rose" "ocean" "mono"
    style: "soft",           // 👉 EDIT — the "look": "soft" (rounded, default) or "flat" (squared/editorial)
    defaultMode: "auto",     // "auto" follows the visitor's device · or force "light" / "dark"
    font: "system",          // "system" (fast, no download) or a Google Font name — see README
  },

  /* ===================================================================
     ===== GUIDE (the "Start here" help box on the website) ===========
     ===================================================================
     A friendly box at the top of your site that teaches you what to do.
     Only YOU really need it. When you're finished setting up, set
     show: false to remove it for good. (Visitors can also click ✕ to
     hide it in their own browser.) */
  guide: {
    show: true,              // 👉 EDIT — set to false when you're done setting up
  },

  /* ===================================================================
     ===== COMMUNITY  (where this template comes from) ================
     ===================================================================
     A friendly link to the portfolio community — a place to find more
     templates, get help, and share the site you build. It appears in
     the "Start here" box while you set up. Set show: false to hide it. */
  community: {
    show: true,
    label: "Portfolio Community",
    url: "https://example.com/portfolio-community",   // 👉 EDIT — the community's web address
  },

  /* ===================================================================
     ===== SITE / SEO  (how your site looks in Google & when shared) ==
     ===================================================================
     Fill these in once your site is online. The url is the address
     people will visit (you get it from GitHub Pages — see the README). */
  site: {
    url: "https://alaamosaber.github.io/",   // 👉 EDIT — your live web address
    title: "Alaa Saber | BIM Developer/Architect Portfolio😉",              // 👉 EDIT — shows in the browser tab & Google
    description:                                          // 👉 EDIT — 1 sentence Google shows under your title
      "Welcome to my personal portfolio — my projects, my story, and how to get in touch.",
    ogImage: "assets/img/og-image.svg",   // 👉 EDIT — the picture shown when your link is shared (1200×630)
    locale: "en",                          // language code, e.g. "en", "pt", "da"
  },

  /* ===================================================================
     ===== NAVBAR  (the bar pinned to the top) ========================
     =================================================================== */
  nav: {
    brand: "Alaa Saber",       // 👉 EDIT — your name or logo text (top-left)
    showThemeToggle: true,   // the light/dark switch
    showDotRail: true,       // the little dots on the right that show which section you're in (set false to hide)
    commandPalette: true,    // the quick search (press Ctrl/⌘ + K or "/") — jump anywhere, switch theme, copy email
  },

  /* ===================================================================
     ===== HERO  (the big first screen — your headline moment) ========
     =================================================================== */
  hero: {
    statusText: "Available for new opportunities",  // 👉 EDIT — e.g. "Based in your city" or "Open to freelance"
    statusOpen: true,                  // true = green dot, false = grey dot
    eyebrow: "Hi, my name is",         // the small line above your name
    name: "Alaa Saber",                  // 👉 EDIT — your full name
    nameHighlight: "Saber",              // part of your name to underline in the accent colour ("" for none)
    tagline:                           // 👉 EDIT — one or two sentences about you
       "I develop custom tools and automation solutions using Revit API, C#, DynamoI . I love creating things, learning new skills, and sharing the work I'm proud of. Have a look around.",
    typewriter: false,                 // OPTIONAL typing animation on the name (off under reduced-motion)

    // The two buttons under your tagline. The "href" jumps to a section.
    primaryCta:   { label: "View my work", href: "#projects" },  // 👉 EDIT
    secondaryCta: { label: "About me",     href: "#about" },     // 👉 EDIT

    // "Download CV" button → put your real PDF at assets/cv.pdf (keep the name).
    // Not got a CV? Set show: false to hide the button.
    cv: { show: true, label: "Download CV", file: "assets/cv.pdf" },

    // The "At a glance" card on the right. Each row scrolls to a section.
    // icon names: user · briefcase · graduation · wrench · folder · pen · map-pin · mail
    glanceTitle: "At a glance",
    glance: [
      { icon: "map-pin",   label: "Based in",   value: "Alexandria",   href: "#about" },      // 👉 EDIT
      { icon: "user",      label: "About",      value: "Who I am",    href: "#about" },      // 👉 EDIT
      { icon: "briefcase", label: "Experience", value: "My journey",  href: "#experience" }, // 👉 EDIT
      { icon: "folder",    label: "Projects",   value: "See my work", href: "#projects" },   // 👉 EDIT
    ],
  },

  /* ===================================================================
     ===== SECTION ORDER & VISIBILITY  (the "section registry") =======
     ===================================================================
     This single list controls which sections appear AND their order.
       • To HIDE a section:    change show: true  →  show: false
       • To REORDER sections:  move a whole line up or down
       • To RENAME a nav link: change the "nav" text
     The "id" must stay the same (the code matches content to it). */
  sections: [
    { id: "about",        nav: "About",        show: true  },
    { id: "now",          nav: "Now",          show: true  },  // safe to delete
    { id: "stats",        nav: "Highlights",   show: false },  // safe to delete · "by the numbers" — set true to show
    { id: "experience",   nav: "Experience",   show: true  },
    { id: "education",    nav: "Education",     show: true  },
    { id: "skills",       nav: "Skills",       show: true  },
    { id: "projects",     nav: "Projects",     show: true  },
    { id: "gallery",      nav: "Gallery",      show: true  },  // safe to delete · photo grid
    { id: "writing",      nav: "Writing",      show: true  },  // safe to delete
    { id: "testimonials", nav: "References",   show: true  },  // safe to delete
    { id: "contact",      nav: "Contact",      show: true  },
  ],

  /* ===================================================================
     ===== ABOUT ======================================================
     =================================================================== */
  about: {
    intro: "A little about me",                 // the short line under the section title
    photo: "assets/img/portrait.svg",           // 👉 EDIT — your photo (square works best, ~600×600)
    photoAlt: "Alaa Saber - BIM Developer",            // 👉 EDIT — describe the photo (for screen readers)
    // Each item in this list becomes a paragraph. Write a few genuine
    // sentences about yourself. Add or remove paragraphs freely.
paragraphs: [
        "I'm Alaa Saber, a BIM Developer focused on developing custom tools and automation solutions for Autodesk Revit.",
      
        "My work involves Revit API, C#, Dynamo, with a focus on simplifying complex workflows, automating repetitive tasks, and improving productivity in BIM projects.",
      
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
      ], // 👉 EDIT — your tag chips
    // Optional quick facts. Delete a line to hide it, or set quickFacts: [] to hide all.
    quickFacts: [
      { label: "Location",  value: "Alexandria, Egypt" },  // 👉 EDIT
      { label: "Pronouns",  value: "She / Her" },           // 👉 EDIT (or delete this line)
      { label: "Languages", value: "Arabic / English" },             // 👉 EDIT
      { label: "Email",     value: "alaasaber931@gmail.com" },   // 👉 EDIT
    ],
  },

  /* ===================================================================
     ===== NOW  (what you're up to right now) — safe to delete ========
     ===================================================================
     A friendly "currently" list. icon names: wrench · pen · folder · user */
  now: {
    intro: "What I'm up to right now",
    items: [
      { icon: "folder", text: "Working on a project I'm genuinely excited about." }, // 👉 EDIT
      { icon: "pen",    text: "Learning a new skill, a little bit every day." },
      { icon: "user",   text: "Hoping to meet more people who care about their craft." },
    ],
  },

  /* ===================================================================
     ===== HIGHLIGHTS / STATS  ("by the numbers") — safe to delete ====
     ===================================================================
     A row of big numbers that gently count up when scrolled into view.
     OFF by default — set the "stats" line in the section list above to
     show: true to switch it on.
       value · any text — "5+", "100%", "30"
       label · what the number means */
  stats: {
    intro: "A few highlights",
    items: [
      { value: "5+",   label: "Years doing what I love" }, // 👉 EDIT
      { value: "30",   label: "Projects completed" },      // 👉 EDIT
      { value: "12",   label: "Happy collaborators" },     // 👉 EDIT
      { value: "100%", label: "Made with care" },          // 👉 EDIT
    ],
  },

  /* ===================================================================
     ===== EXPERIENCE  (your history — a timeline) ====================
     ===================================================================
     This works for ANY field — jobs, internships, volunteering, clubs.
     Copy a whole { ... } block to add another entry. Each block:
       title  · your role / position
       org    · the place (company, school, group…)
       dates  · any text, e.g. "2022 — Present"
       logo   · OPTIONAL small image path, or "" for none
       bullets· 1–3 short lines about what you did (a list) */
  experience: {
    intro: "My professional journey",
    items: [
      {
        title: "BIM Architect & R&D Team Member",                 // 👉 EDIT
        org: "ARQEN",                      // 👉 EDIT
        dates: "2026 — Present",                      // 👉 EDIT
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
        bullets:[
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
     bullets:[
       "Worked on interior design projects, developing design concepts and layouts based on project requirements.",
   
       "Prepared detailed interior fit-out shop drawings based on approved design concepts and layouts.",
   
       "Translated approved designs into technical drawings, detailing dimensions, materials, finishes, and execution requirements.",
   
       "Coordinated design details to ensure accurate implementation and consistency between approved designs and construction drawings."
     ],
      },
    ],
  },

  /* ===================================================================
     ===== EDUCATION  (same timeline pattern, simpler) ================
     =================================================================== */
education: {
  intro: "Academic Background & Professional Certifications",
  items: [
         {
      title: "Bachelor of Fine Arts - Architecture Department ",
      org: "Faculty of Fine Arts, Alexandria University",
      dates: "2020",
      logo: "",
      bullets: [
        "Graduated with Very Good grade 🥳."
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
     ===== SKILLS / TOOLKIT  (grouped tags) ===========================
     ===================================================================
     Group your skills however makes sense for YOU. Rename the groups,
     add your own. Each group has a "name" and a list of "items". */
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
     ===== PROJECTS  (your work — the star of the show) ===============
     ===================================================================
     "Projects" can be anything you've made or done — paid or personal,
     big or small. Copy a whole { ... } block to add one. Each block:
       featured · true makes the card big & wide (use for your best one)
       title, description · what it is
       image · a picture path, or "" to show a neutral placeholder
       tags  · a few short labels (skills, topics — your call)
       links · buttons on the card. Set a url to "" to hide that button.
               type can be "demo", "source", or any label you like. */
 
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
     ===== GALLERY  (a photo grid) — safe to delete ===================
     ===================================================================
     Click a photo to enlarge it (a simple built-in lightbox). Drop your
     images in /assets/img and list them here. Square-ish photos look best.
       image   · the picture path
       caption · OPTIONAL — shown under the photo and in the viewer ("" hides it) */
  gallery: {
    intro: "A few moments & visuals",
    items: [
      { image: "assets/img/gallery-1.svg", caption: "Add a caption — or leave it blank" }, // 👉 EDIT
      { image: "assets/img/gallery-2.svg", caption: "Click a photo to enlarge it" },
      { image: "assets/img/gallery-3.svg", caption: "" },
      { image: "assets/img/gallery-4.svg", caption: "Swap these for your own pictures" },
      { image: "assets/img/gallery-5.svg", caption: "" },
      { image: "assets/img/gallery-6.svg", caption: "Add or remove as many as you like" },
    ],
  },

  /* ===================================================================
     ===== WRITING  (optional blog/notes teasers) — safe to delete ====
     ===================================================================
     These are just static cards for now. The GROWING.md guide explains
     how to load real posts from a blog or notes app later. */
  writing: {
    intro: "Notes & things I've written",
    items: [
      {
        title: "What I learned starting something new",   // 👉 EDIT
        date: "2024-11-02",                                // 👉 EDIT — YYYY-MM-DD
        blurb: "A few honest reflections on beginning a project from scratch — the nerves, the small wins, and what I'd do differently.",
        url: "https://example.com/post-one",               // 👉 EDIT
      },
      {
        title: "On staying motivated",
        date: "2024-08-19",
        blurb: "Simple habits that help me keep going when a project gets hard or the excitement wears off.",
        url: "https://example.com/post-two",
      },
      {
        title: "My favourite tools this year",
        date: "2024-05-30",
        blurb: "A short, friendly round-up of the apps and gear that made my year a little easier.",
        url: "https://example.com/post-three",
      },
    ],
  },

  /* ===================================================================
     ===== TESTIMONIALS / REFERENCES  — safe to delete ================
     =================================================================== */
  testimonials: {
    intro: "Kind words",
    items: [
      {
        quote: "A pleasure to work with — thoughtful, dependable, and always willing to help. I'd happily team up again.", // 👉 EDIT
        name: "Sam Rivera",          // 👉 EDIT
        role: "Colleague",           // 👉 EDIT
      },
      {
        quote: "Brings good energy and real care to everything they do. The kind of person who makes a team better.",
        name: "Jordan Lee",
        role: "Mentor",
      },
    ],
  },

  /* ===================================================================
     ===== CONTACT ====================================================
     =================================================================== */
  contact: {
    intro: "Say hello",
    heading: "Let's connect",                       // 👉 EDIT
    text: "I'm always happy to chat — about work, ideas, or just to say hi. Drop me a line and I'll get back to you.", // 👉 EDIT
    email: "hello@example.com",                     // 👉 EDIT — your email address
    emailButtonLabel: "Send me an email",

    // OPTIONAL contact form (an add-on). It is OFF by default because it
    // needs a free third-party service to receive messages.
    // To turn it on:
    //   1. Make a free form at https://formspree.io  (or use Netlify Forms)
    //   2. They give you an address like  https://formspree.io/f/abcwxyz
    //   3. Paste it into formAction below and set form: true
    // See the README "Turn on the contact form" recipe for details.
    form: false,                                    // 👉 EDIT — true to show the form
    formAction: "https://formspree.io/f/your-id",   // 👉 EDIT — your Formspree (or other) endpoint
  },

  /* ===================================================================
     ===== FOOTER =====================================================
     =================================================================== */
  footer: {
    tagline: "Thanks for stopping by.",     // 👉 EDIT
    // A small link in the footer — e.g. a friendly nudge to your GitHub
    // repo so visitors can see the code or give it a ⭐. Set url to "" to hide.
    repo: {
      label: "View the code on GitHub",     // 👉 EDIT
      url: "https://github.com/your-username/your-repo",  // 👉 EDIT — your repo (or "" to hide)
    },
    showCredit: true,   // the small "Built with the Starter portfolio template" line — set false to remove
  },

  /* ===================================================================
     ===== SOCIAL LINKS  (used in the hero, contact, and footer) ======
     ===================================================================
     Add, remove, or reorder. Set a url to "" to hide that icon.
     Available icon names:
       github · linkedin · x (twitter) · instagram · dribbble · mastodon
       bluesky · youtube · codepen · globe (website) · mail (email)
     For "mail", write the address with mailto:  — see below. */
  social: [
    { icon: "github",   label: "GitHub",   url: "https://github.com/your-username" },   // 👉 EDIT
    { icon: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/your-name" },  // 👉 EDIT
    { icon: "instagram",label: "Instagram",url: "https://instagram.com/your-handle" },  // 👉 EDIT
    { icon: "globe",    label: "Website",  url: "" },                                    // 👉 EDIT (add a url to show)
    { icon: "mail",     label: "Email",    url: "mailto:hello@example.com" },            // 👉 EDIT
  ],

};

/* Make the config available to the page. (Leave this line alone.) */
window.SITE = SITE;
/* ===== فيديوهات المشاريع: حطي لينك YouTube بين علامتين التنصيص ===== */
const VIDEOS = {
  "Review Wizard": "",
  "LLM Integration for Revit": "",
  "Auto Exterior Dimensions": "",
  "Room Finishing Automation": "",
  "Level Fixer": "",
};


document.addEventListener("DOMContentLoaded", function () {
  const style = document.createElement("style");
  style.textContent =
    ".project{cursor:pointer}" +
    ".video-box{margin:auto;width:min(900px,92vw);border:0;border-radius:12px;padding:12px;background:#111;color:#fff}" +
    ".video-box::backdrop{background:rgba(0,0,0,.75)}" +
    ".video-box iframe{width:100%;aspect-ratio:16/9;border:0}" +
    ".video-box button{cursor:pointer;margin-bottom:8px;padding:4px 12px}" +
    ".video-box p{text-align:center;padding:3rem 0}";
  document.head.appendChild(style);

  const box = document.createElement("dialog");
  box.className = "video-box";
  document.body.appendChild(box);

  function openVideo(title) {
    const found = (VIDEOS[title] || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    box.innerHTML = "<button type='button'>✕ Close</button>" + (found
      ? "<iframe src='https://www.youtube.com/embed/" + found[1] + "?autoplay=1' allow='autoplay; fullscreen' allowfullscreen></iframe>"
      : "<p>Video coming soon 🎬</p>");
    box.querySelector("button").onclick = function () { box.close(); };
    box.showModal();
  }

  box.addEventListener("close", function () { box.innerHTML = ""; });

  document.querySelectorAll(".project").forEach(function (card) {
    const title = card.querySelector(".project__title").textContent;
    card.tabIndex = 0;
    card.addEventListener("click", function (e) {
      if (!e.target.closest("a")) openVideo(title);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter") openVideo(title);
    });
  });
});
/* ===================== مشاريعي: عدلي هنا بس ===================== */
const PORTFOLIO = [
  {
    id: "bim-projects", nav: "BIM Projects",
    projects: [
      {
        title: "Project Name",
        cover: "assets/img/placeholder.svg",   // صورة الكارت
        details: `اكتبي تفاصيل المشروع هنا.
وممكن تكتبي على كذا سطر.`,
        images: ["assets/img/placeholder.svg", "assets/img/placeholder.svg"],
      },
    ],
  },
  {
    id: "revit-families", nav: "Revit Families",
    projects: [
      { title: "Family Name", cover: "assets/img/placeholder.svg", details: `التفاصيل`, images: ["assets/img/placeholder.svg"] },
    ],
  },
  {
    id: "interior-designs", nav: "Interior Designs",
    projects: [
      { title: "Design Name", cover: "assets/img/placeholder.svg", details: `التفاصيل`, images: ["assets/img/placeholder.svg"] },
    ],
  },
];

/* ===================== من هنا لتحت متغيريش حاجة ===================== */
(function () {
  // يشيل الجاليري ويحط السكشنز الجديدة مكانه
  let at = SITE.sections.findIndex(s => s.id === "gallery");
  if (at > -1) SITE.sections.splice(at, 1);
  else at = SITE.sections.findIndex(s => s.id === "contact");

  PORTFOLIO.forEach((group, g) => {
    SITE.sections.splice(at + g, 0, { id: group.id, nav: group.nav, show: true });
    SITE[group.id] = {
      html: '<div class="pf-grid">' + group.projects.map((p, i) =>
        `<button type="button" class="pf-card" data-g="${g}" data-i="${i}">
           <img src="${p.cover}" alt=""><span>${p.title}</span>
         </button>`).join("") + "</div>",
    };
  });

  const style = document.createElement("style");
  style.textContent = `
    .pf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}
    .pf-card{padding:0;border:1px solid #8884;border-radius:12px;overflow:hidden;background:none;color:inherit;font:inherit;cursor:pointer}
    .pf-card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}
    .pf-card span{display:block;padding:12px;font-weight:600}
    .pf-page{box-sizing:border-box;width:100%;height:100%;max-width:100%;max-height:100%;margin:0;border:0;padding:24px}
    .pf-inner{max-width:900px;margin:auto}
    .pf-inner p{white-space:pre-line}
    .pf-inner img{display:block;width:100%;margin-top:16px;border-radius:12px}
    .pf-back{cursor:pointer;padding:8px 16px}`;
  document.head.appendChild(style);

  // صفحة المشروع
  document.addEventListener("click", e => {
    const card = e.target.closest(".pf-card");
    if (!card) return;
    const p = PORTFOLIO[card.dataset.g].projects[card.dataset.i];
    const page = document.createElement("dialog");
    page.className = "pf-page";
    const look = getComputedStyle(document.body);
    page.style.background = look.backgroundColor;
    page.style.color = look.color;
    page.innerHTML = `<div class="pf-inner">
      <button type="button" class="pf-back">← Back</button>
      <h2>${p.title}</h2><p>${p.details}</p>
      ${p.images.map(src => `<img src="${src}" alt="">`).join("")}
    </div>`;
    page.querySelector(".pf-back").onclick = () => page.close();
    page.addEventListener("close", () => page.remove());
    document.body.appendChild(page);
    page.showModal();
  });
})();
