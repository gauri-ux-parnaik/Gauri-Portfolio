/**
 * ────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — single source of truth
 * ────────────────────────────────────────────────────────────────────────────
 *  Edit everything about the portfolio copy here: name, tagline, social links,
 *  projects, and the About-page narrative. Image assets are referenced from
 *  /public/images/* — drop your own files there (paths are listed below) or
 *  leave them to render as elegant placeholders.
 *
 *  IMAGE PLACEHOLDERS TO REPLACE (drop files into /public/images/):
 *    • /images/profile.jpg          — hero profile photo (circular)
 *    • /images/about.jpg            — about-page portrait (square)
 *    • /images/work/featured.jpg    — featured project thumbnail
 *    • /images/work/p1.jpg … p8.jpg — 8 project thumbnails
 * ────────────────────────────────────────────────────────────────────────────
 */

export type PageId = "home" | "work" | "about" | "contact";

export const site = {
  name: "Gauri",
  role: "Design Researcher",
  tagline:
    "Blending psychology, design, and strategy to make experiences effortless and meaningful.",
  heroIntro: "Meet your",
  heroLine: "Design Researcher",
  heroSub: "I design from evidence, and I research with empathy.",
  email: "hello@gauri.design", // <- update with real email
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/gauri-parnaik/",
      icon: "linkedin" as const,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/art_at_you?igsh=MzRlODBiNWFlZA==",
      icon: "instagram" as const,
    },
  ],
};

export const navItems: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "My Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export type Project = {
  id: string;
  category: string;
  title: string;
  client: string;
  tags: string[];
  image: string; // path under /public
  href: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "ecommerce-confidence",
    category: "UX Research & Vibe Code",
    title: "Designing a Confidence-Driven E-commerce Experience",
    client: "Method Product Hackathon",
    tags: [
      "CSS",
      "Desk Research",
      "Lovable AI Collaboration",
      "Mixed Method Research",
    ],
    image: "https://static.wixstatic.com/media/145e99_e81a536ca8334579a36969dae2d78d13~mv2.jpg/v1/crop/x_48,y_0,w_527,h_345/fill/w_630,h_414,al_c,q_90/Method-Hackathon.jpg",
    href: "https://gauriparnaik8.wixsite.com/my-site/methodhackathon",
    featured: true,
  },
  {
    id: "ecommerce-redesign",
    category: "UX Research & Design",
    title: "E-Commerce Experience Redesign (Research based)",
    client: "Games & Interactive Technology Lab (GITLab)",
    tags: [
      "Heuristic Evaluation",
      "Information Architecture",
      "Statistical analysis",
      "Mixed Method Research",
      "Usability Testing",
    ],
    image: "https://static.wixstatic.com/media/145e99_0703c168a45d45c4855f2cd75a12f269~mv2.png/v1/crop/x_25,y_0,w_405,h_275/fill/w_610,h_404,al_c,q_90/ecommerce.png",
    href: "https://gauriparnaik8.wixsite.com/my-site/ecommerceetram",
  },
  {
    id: "cms-usability",
    category: "UX Research",
    title: "UX Research- New CMS Usability Testing",
    client: "World Information Architecture Association (WIAA)",
    tags: [
      "Qualitative Research",
      "Usability Testing",
      "AI-assisted analysis",
      "Information Architecture",
    ],
    image: "https://static.wixstatic.com/media/145e99_d993ef2a5f1541caa7fad8a785817660~mv2.png/v1/fill/w_610,h_446,al_c,q_90/gitbook.png",
    href: "https://gauriparnaik8.wixsite.com/my-site/gitbookuxr",
  },
  {
    id: "beyond-swipes",
    category: "UX Design (HCD)",
    title: "Beyond Swipes: Designing ND-Centered Matching Systems",
    client: "WeDating (NDA)",
    tags: [
      "Concept Design",
      "Physical Prototyping",
      "Human Centered Design",
      "Interaction Design",
      "Rapid ideation & Prototyping",
      "Systems Thinking",
    ],
    image: "https://static.wixstatic.com/media/145e99_7f82ce4491a349f0be594b7941e2393a~mv2.jpg/v1/fill/w_610,h_446,al_c,q_90/wedating.jpg",
    href: "https://gauriparnaik8.wixsite.com/my-site/nddatingapp",
  },
  {
    id: "icdc-visual-identity",
    category: "Visual Design",
    title: "Designing Visual Identity by template and logo building",
    client: "Inland Cyber Defense Clinic (ICDC)",
    tags: [
      "Visual Identity Design",
      "Logo Design & Variations",
      "Brand System Thinking",
      "Template Design",
      "Design Systems",
      "Visual Design",
    ],
    image: "https://static.wixstatic.com/media/145e99_71b8bd94910a4b7597f9c928dc0a5456~mv2.jpg/v1/fill/w_610,h_418,al_c,q_90/icdc.jpg",
    href: "https://gauriparnaik8.wixsite.com/my-site/icdc-visual-assets",
  },
  {
    id: "wiaa-theme",
    category: "Visual Design",
    title: "Visual Design- 2026 Global Theme Design",
    client: "World Information Architecture Association (WIAA)",
    tags: [
      "Visual Design",
      "Graphic Design",
      "Figma",
      "Human Centered Design",
      "Design Thinking",
      "Interviews",
    ],
    image: "https://static.wixstatic.com/media/145e99_f048e0d762984fbd945feef5dacfee13~mv2.png/v1/fill/w_610,h_438,al_c,q_90/wiaa.png",
    href: "https://gauriparnaik8.wixsite.com/my-site/designing-for-meaning",
  },
  {
    id: "icdc-cybersecurity",
    category: "UX Design & IA",
    title: "Experience Design- Cybersecurity Digital Learning Experience",
    client: "Inland Cyber Defense Clinic (ICDC)",
    tags: [
      "Visual Design",
      "Cybersecurity",
      "Human Centered Design",
      "Information Architecture",
      "Design Thinking",
    ],
    image: "https://static.wixstatic.com/media/145e99_451b2bb096ff46f18ae56dddb2fc3c05~mv2.png/v1/fill/w_610,h_438,al_c,q_90/cybersecurity.png",
    href: "https://gauriparnaik8.wixsite.com/my-site/cybersecurity",
  },
  {
    id: "caregiver-cardsort",
    category: "UX Research",
    title: "UX Research- Card Sorting for Caregiver App",
    client: "Games & Interactive Technology Lab (GITLab)",
    tags: [
      "Health",
      "Card Sort",
      "Statistical Analysis",
      "Miro",
      "Information Architecture",
    ],
    image: "https://static.wixstatic.com/media/145e99_f7985e10284d40f9a770f7c115387ad3~mv2.png/v1/fill/w_610,h_438,al_c,q_90/cardsort.png",
    href: "https://gauriparnaik8.wixsite.com/my-site/caregiver-app-cardsort",
  },
  {
    id: "legacy-concept",
    category: "UX Research",
    title: "UX Research- Concept testing for a Legacy app",
    client: "Games & Interactive Technology Lab (GITLab)",
    tags: [
      "Mixed Method",
      "Survey Writing",
      "Figma",
      "Thematic Analysis",
      "Interviews",
    ],
    image: "https://static.wixstatic.com/media/145e99_bb5a7dda010a408fb457b82c9b303e16~mv2.png/v1/fill/w_610,h_420,al_c,q_90/legacy.png",
    href: "https://www.claremontuxrlab.com/post/are-millennials-gen-z-ready-to-prioritize-their-legacy",
  },
];

export const aboutContent = {
  greeting: "Hello, I'm Gauri (rhymes with Dory or Rory)",
  intro: [
    "A UX Designer and Researcher, passionate about creating human-centered, intuitive experiences. I combine cognitive psychology, user research, and design thinking to turn complex problems into solutions that align user needs with product and business goals.",
    "My work spans end-to-end design, from ideation and prototyping to usability testing and visual design. I'm equally comfortable diving into qualitative and quantitative research, uncovering insights that drive design decisions.",
  ],
  storyHeadline: "My Story",
  storyTldr:
    "TL;DR: At the core of my work is a simple belief. When we take the time to truly understand people, we make better decisions. Better decisions lead to better products, stronger teams, and more meaningful outcomes.",
  sections: [
    {
      headline: "Where it began",
      body: "I grew up drawn to creative and performative arts. Singing, theatre, drawing, and photography were my earliest ways of understanding people and the world around me. Through these practices, I learned to listen carefully, observe without judgment, and recognize how small details like tone, timing, and context shape how an experience feels.",
    },
    {
      headline: "Why Psychology",
      body: "That curiosity about people deepened over time and led me to cognitive psychology. I became fascinated by why people behave the way they do, what frustrates them, what puts them at ease, and why some interactions feel intuitive while others feel effortful. Psychology gave me a structured way to study empathy, grounded in perception, emotion, and decision-making.",
    },
    {
      headline: "Where UX Clicked",
      body: "UX and Product Design felt like a natural extension of that curiosity. It allowed me to bring together research and creativity, human understanding and real-world impact. During my master's program, I learned how design thinking and human-centered design help teams navigate ambiguity by starting with people, asking the right questions, testing assumptions early, and iterating toward solutions that are both useful and viable.",
    },
    {
      headline: "How I Show Up",
      body: "I have worked across healthcare, e-commerce, and architectural design, always approaching problems with a human-centered mindset and respect for real-world constraints such as timelines, feasibility, and business goals. My aim is to create experiences that work well for users while also supporting thoughtful product and business decisions.",
    },
    {
      headline: "What Keeps Me Grounded",
      body: "Outside of design and research, I continue to sing, draw, and practice photography. These creative outlets keep me attentive, curious, and open to different perspectives, qualities that directly influence how I collaborate and design.",
    },
  ],
  ctaHeadline: "Contact",
  ctaBody: [
    "I'm always looking for new and exciting opportunities.",
    "Let's connect!",
  ],
};
