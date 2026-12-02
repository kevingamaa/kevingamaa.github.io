import type { PortfolioProps } from "@/components/Portfolio"
import { ACCENT, BOOK_COLORS, CODE, CONTACT, IMG, TOOLS_BASE } from "./shared"

const toolNotes = [
  "my home turf since 2017",
  "types are documentation that compiles",
  "Clean Architecture, modules, DI",
  "front ends, accelerated with AI tools",
  "schemas I design, queries I tune",
  "async messaging between services",
  "deploys with Helm and Argo CD",
  "EKS, SNS/SQS, RDS",
  "LLMs, RAG, OpenRouter, Claude Code",
  "I design before I code",
]

export const en: PortfolioProps = {
  lang: "en",
  alt: { label: "PT", href: "/pt/", title: "Ver em português" },
  t: {
    scroll: "scroll",
    skills: "Skills",
    projects: "Work.",
    facts: "Fun Facts",
    getInTouch: "Get in touch:",
    copied: "copied!",
    backToTop: "back to top",
    myChallenge: "the challenge:",
    seeCase: "visit the site",
    scanMe: "scan me",
    languages: "Languages",
    close: "close",
    contents: "Contents",
    sheets: {
      cover: "cover", hello: "hello", results: "highlights", experience: "experience", skills: "skills",
      projects: "work", facts: "fun facts", life: "beyond code", open: "open to", thanks: "contact",
    },
    phone: { open: "Open", architecture: "Architecture" },
  },

  name: "V. Kevin Ferreira",
  role: "Tech Lead · Senior Software Engineer",
  year: "2026",
  location: "São Paulo, Brazil",
  title: "Portfolio",
  docLabel: "Curriculum Vitae",
  portrait: IMG.portrait,
  traits: ["tech lead", "hands-on", "mentor", "product-minded", "team player", "curious"],
  greeting: "Hello.",
  bio:
    "I'm Kevin, a Tech Lead and Senior Software Engineer from São Paulo with *9+ years of experience* building products in Node.js and TypeScript. I've owned architecture and feature planning, mentored and hired engineers, and co-founded a product built from scratch, [from Figma to production with LLM/RAG]. I move comfortably between code, architecture, people and business. Away from the keyboard you'll find me on a trail in the woods, with a guitar or a djembe, or wherever a group of people is building something together.",

  results: {
    heading: "Highlights.",
    note: "the short version, if you only have a minute",
    items: [
      { big: "6 days → 1 min", text: "Cut tax recovery processing per client, handling *millions of transactions* for the São Paulo State project at Ressarcir." },
      { big: "2× Tech Lead", text: "Tech Lead at Ressarcir and Infracommerce: owned architecture, *set engineering standards*, mentored developers and ran technical interviews." },
      { big: "0 → 1", text: "Co-founded Mundo XU, my side project, and built it end to end: product design, NestJS/PostgreSQL back end, Next.js front end, *LLM/RAG* and go-to-market." },
      { big: "9+ years", text: "Shipping software since 2017, including Node.js/TypeScript microservices for a *US fintech* (Greenlight) with gRPC, AWS SNS/SQS and Kubernetes." },
    ],
  },

  experience: {
    heading: "Experience",
    intro: "Code, architecture, people and product. Here's where I've done each of them.",
    jobs: [
      {
        role: "Co-Founder / Product Engineer", company: "Mundo XU", period: "2023 – Present", badge: "Side project", circled: true,
        summary: "Built the product from scratch: discovery, UI/UX in Figma, architecture, development and deployment. Lead a small team and drive product strategy, go-to-market, marketing and sales.",
        stack: "Node.js, NestJS, PostgreSQL, RabbitMQ, React, Next.js, Firebase, LLMs, RAG, GitHub Actions, Railway, Figma",
      },
      {
        role: "Technical Lead", company: "Ressarcir", period: "Apr/2023 – Dec/2026", place: "São Paulo, SP", circled: true,
        summary: "Owned architecture and technical direction toward scalable microservices; planned features with product; oversaw Kubernetes deployments with Helm and Argo CD; brought AI tools into the team's workflow.",
        stack: "Node.js, Laravel, Angular, MongoDB, RabbitMQ, Kubernetes, Helm, Argo CD, OpenRouter, v0, Figma, TDD, Jira, GitHub",
      },
      {
        role: "Senior Software Engineer", company: "Greenlight", period: "Jun/2022 – Feb/2023", place: "Atlanta, USA",
        summary: "Node.js/TypeScript microservices with Express and gRPC, event-driven flows with AWS SNS/SQS, tech specs and POCs, in a multicultural Scrum team across the Americas.",
        stack: "Node.js, TypeScript, Express, gRPC, AWS (RDS, EKS, SNS, SQS), Docker, Kubernetes, Rancher, JFrog, GitHub Actions",
      },
      {
        role: "Tech Lead", company: "Infracommerce", period: "Aug/2021 – Jun/2022", place: "São Paulo, SP", circled: true,
        summary: "Structured Node.js and React projects, set code review and deployment standards across squads, brought in gRPC and Kafka, and ran technical interviews.",
        stack: "Node.js, TypeScript, NestJS, React, MongoDB, PostgreSQL, Kafka, gRPC, Kubernetes, Rancher, EKS, GitLab",
      },
      {
        role: "Senior Software Engineer", company: "Ressarcir", period: "Oct/2020 – Sep/2021", place: "São Paulo, SP", badge: "Contract",
        summary: "Tax recovery software built with financial experts: processing went from 6 days to 1 minute per client, across millions of transactions.",
        stack: "Node.js, NestJS, Laravel, Angular, Ionic, MongoDB, Redis, RabbitMQ, Jest, Mocha, Jasmine, TDD, GitHub Actions",
      },
      {
        role: "Full Stack Developer", company: "W1 Consultoria", period: "Jan/2020 – Jul/2021", place: "São Paulo, SP",
        summary: "Integrated the main recurring payment system, reducing the non-payment rate; REST APIs and webhooks in Node.js/Express; PWA/SPA with +20% performance.",
        stack: "Node.js, Angular, Ionic, Vue.js, Redis, RabbitMQ, Docker, Kubernetes, Firebase, Jest, Cypress, AWS",
      },
      {
        role: "Web Developer", company: "Marketing Manager", period: "Jul/2017 – Jan/2020",
        summary: "Websites and lightweight CMS/CRM systems with Angular, Node.js, Firebase and PHP; mentored junior developers.",
      },
    ],
    languages: [
      { name: "Portuguese", level: "native", value: 1 },
      { name: "English", level: "fluent", value: 0.9 },
    ],
  },
  qrUrl: CONTACT.linkedin,
  qrNote: "my LinkedIn",
  cvLinks: [
    { label: "Download CV (EN)", href: CONTACT.cvEN, main: true, download: true },
    { label: "Currículo (PT)", href: CONTACT.cvPT, download: true },
  ],

  tools: TOOLS_BASE.map((tl, i) => ({ ...tl, note: toolNotes[i] })),
  toolNote: "hover a tile — each tool has a story",
  skillsIntro:
    "Microservices, event-driven architecture and Clean Architecture, with TDD and real tests as the default. And the human side of engineering: leading, mentoring, hiring and planning features with product.",
  skills: [
    "Technical leadership", "Mentoring", "Hiring & tech interviews", "Scrum", "Product discovery", "Product design (Figma)",
    "Stakeholder communication", "Go-to-market", "Microservices", "Event-driven architecture", "Clean Architecture", "TDD & testing",
  ],
  books: [
    { title: "Infra · K8s · Helm · Argo CD", color: BOOK_COLORS[0] },
    { title: "Data · Postgres · Mongo · Redis", color: BOOK_COLORS[1] },
    { title: "Messaging · RabbitMQ · Kafka", color: BOOK_COLORS[2] },
    { title: "APIs · REST · gRPC · Webhooks", color: BOOK_COLORS[3] },
    { title: "Front end · React · Next.js", color: BOOK_COLORS[4] },
    { title: "AI · LLM · RAG", color: BOOK_COLORS[5] },
  ],
  booksNote: "my stack, layer by layer",
  moreNote: "Vue, Angular, Laravel, Firebase… there's more in the toolbox",

  projectsNote: "tap a phone to open the story",
  projects: [
    {
      name: "Ressarcir",
      tagline: "6 days → 1 minute per client.",
      kind: "Tax tech · B2B",
      year: "2020 — 2026",
      ...ACCENT.ressarcir,
      tag: "tech lead",
      summary:
        "Ressarcir is a tax advisory firm with 20+ years in the market that recovers ICMS tax credits for B2B companies. I joined as a contractor to build the software with its financial experts: product matching across invoices by name similarity, [large-scale XML invoice sanitization] into a data warehouse, and PDF reports following government standards. Processing went from *6 days to 1 minute per client*. In 2023 I came back as Tech Lead to own the architecture: microservices over RabbitMQ, Kubernetes with Helm and Argo CD, TDD and code review standards, and feature planning with product.",
      challenge: "Process millions of transactions for the São Paulo State project without clients waiting days for an answer.",
      stats: [
        { value: 6, suffix: " days", label: "per client, before" },
        { value: 1, suffix: " min", label: "per client, after" },
      ],
      note: "the real platform, in production",
      archTitle: "Processing pipeline",
      arch: ["XML invoices", "RabbitMQ queues", "Node.js workers", "Name-similarity matching", "Data warehouse", "PDF reports"],
      media: [
        { kind: "phone", screen: "arch", box: { left: "64%", top: "24%", width: "34%", rotate: 5, z: 3, depth: 1 } },
        { kind: "browser", src: IMG.ressarcir, url: "app.ressarcir.com.br", alt: "Ressarcir platform: materials table", box: { left: "0%", top: "12%", width: "90%", rotate: -2, z: 2, depth: 0.5 } },
      ],
      href: "https://ressarcir.com.br/",
    },
    {
      name: "Mundo XU",
      tagline: "Organization, knowledge and technology for medicine communities.",
      kind: "Side project",
      year: "2023 — now",
      ...ACCENT.mundoxu,
      tag: "side project",
      summary:
        "Mundo XU (Xamanismo Unido) is my side project: a platform that supports communities working with forest medicines through organization, knowledge and technology. Its first product is an *AI-guided self-anamnesis*: participants answer a conversational intake before an event, and the space's team reads a structured summary. I built it [from Figma to production]: discovery, UI/UX, a NestJS + PostgreSQL back end with Clean Architecture and RabbitMQ, a Next.js front end, an LLM/RAG pipeline and CI/CD on Railway. I also lead a small team and run product strategy, marketing and sales.",
      challenge: "Use AI to help people be welcomed better, without replacing the human care at the center of it.",
      note: "our dev training program",
      codeFile: "anamnesis.service.ts",
      code: CODE.mundoxu,
      media: [
        { kind: "phone", screen: "brand", box: { left: "33%", top: "3%", width: "36%", z: 3, depth: 1 } },
        { kind: "photo", src: IMG.devProgram, caption: "handing over the work & study kit", alt: "Kevin handing a laptop to a developer in the Mundo XU training program", box: { left: "0%", top: "30%", width: "37%", rotate: -6, z: 4, depth: 0.7 } },
        { kind: "phone", screen: "code", box: { left: "65%", top: "15%", width: "34%", rotate: 6, z: 1, depth: 0.4 } },
      ],
    },
    {
      name: "Greenlight",
      tagline: "The #1 family finance and safety app.",
      kind: "US fintech",
      year: "2022 — 23",
      ...ACCENT.greenlight,
      tag: "US fintech",
      summary:
        "Greenlight is a US banking app and debit card for kids and teens, with *6.7M+ family members* on the platform according to its site. As a Senior Software Engineer in a multicultural Scrum team across the Americas, I developed, maintained and reviewed Node.js/TypeScript microservices built with Express and [gRPC], wrote tech specs, diagrams and POCs, and shipped event-driven flows with AWS SNS/SQS on Kubernetes (EKS) with Argo CD.",
      challenge: "Keep business rules consistent across services that move families' money.",
      note: "my years working for a US company",
      archTitle: "Event-driven flow",
      arch: ["Mobile app", "Express services", "gRPC microservices", "AWS SNS → SQS", "Consumers on EKS", "Amazon RDS"],
      coverImage: IMG.greenlight,
      coverFit: "contain",
      coverBg: "#013a33",
      media: [
        { kind: "phone", src: IMG.greenlight, fit: "contain", bg: "#013a33", box: { left: "33%", top: "3%", width: "36%", z: 3, depth: 1 } },
        { kind: "photo", src: IMG.suit, caption: "the US fintech era", alt: "Kevin in a black suit", pos: "50% 30%", box: { left: "64%", top: "26%", width: "35%", rotate: 6, z: 4, depth: 0.7 } },
        { kind: "phone", screen: "arch", box: { left: "0%", top: "17%", width: "33%", rotate: -6, z: 1, depth: 0.4 } },
      ],
      href: "https://greenlight.com/",
    },
    {
      name: "Infracommerce",
      tagline: "Commerce infrastructure for digital sales.",
      kind: "E-commerce",
      year: "2021 — 22",
      ...ACCENT.infracommerce,
      tag: "tech lead",
      summary:
        "Infracommerce describes itself as the largest independent ecosystem combining technology, services and infrastructure to digitize sales channels. As Tech Lead I *structured Node.js and React projects*, set code review and deployment standards across squads, brought [gRPC and Kafka] into service-to-service communication, designed MongoDB and PostgreSQL schemas, and ran technical interviews for Node.js, React and Tech Lead roles, helping HR define hiring requirements.",
      challenge: "Get several squads shipping the same way, with standards people actually follow.",
      codeFile: "order.consumer.ts",
      code: CODE.infracommerce,
      archTitle: "Service map",
      arch: ["Storefronts & partners", "REST APIs", "Node.js / NestJS services", "gRPC · Kafka", "MongoDB · PostgreSQL"],
      media: [
        { kind: "phone", screen: "code", box: { left: "33%", top: "3%", width: "36%", z: 3, depth: 1 } },
        { kind: "phone", screen: "arch", box: { left: "0%", top: "17%", width: "33%", rotate: -6, z: 2, depth: 0.6 } },
        { kind: "phone", screen: "brand", box: { left: "66%", top: "17%", width: "33%", rotate: 6, z: 1, depth: 0.4 } },
      ],
      href: "https://www.infracommerce.lat/",
    },
    {
      name: "W1",
      tagline: "Financial planning toward your goals.",
      kind: "Fintech · Full stack",
      year: "2020 — 21",
      ...ACCENT.w1,
      tag: "full stack",
      summary:
        "W1 is a Brazilian financial planning consultancy with 100k+ clients according to its site. As a Full Stack Developer I integrated the company's main *recurring payment system*, reducing the non-payment rate, built REST APIs and webhooks in Node.js/Express for sales and partner apps, and moved the apps to PWA/SPA, [improving performance by 20%].",
      challenge: "Get recurring payments right: fewer failed charges, fewer clients falling behind.",
      stats: [{ value: 20, prefix: "+", suffix: "%", label: "performance after PWA/SPA" }],
      codeFile: "billing.webhooks.ts",
      code: CODE.w1,
      coverImage: IMG.w1,
      media: [
        { kind: "phone", src: IMG.w1, box: { left: "33%", top: "3%", width: "36%", z: 3, depth: 1 } },
        { kind: "phone", screen: "code", box: { left: "0%", top: "17%", width: "33%", rotate: -6, z: 2, depth: 0.6 } },
        { kind: "phone", screen: "brand", box: { left: "66%", top: "17%", width: "33%", rotate: 6, z: 1, depth: 0.4 } },
      ],
      href: "https://w1.com.br/",
    },
  ],

  facts: [
    { doodle: "mountain", text: "A walk through the woods = pure peace" },
    { doodle: "feather", text: "I deeply admire Brazil's Indigenous peoples and their rich cultures" },
    { doodle: "people", text: "Community, groups, teams: that's what gets me going" },
    { doodle: "drum", text: "I play guitar and djembe… ok, I strum and make some noise haha" },
    { doodle: "boat", text: "A month in the Amazon with the Kuntanawa, 12 hours by boat, near the Peru border" },
    { doodle: "dumbbell", text: "Healthy body, healthy mind: I train every day (and I've done capoeira)" },
  ],
  factsNote: "the things that never fit on a CV",

  life: {
    heading: "Beyond code",
    text:
      "The way I live shapes the way I work. Time in nature, with Indigenous peoples and around people building things together taught me to *listen before I propose*, and that [good teams are communities] before they are org charts.",
    photos: [
      { src: IMG.amazon, alt: "Kevin looking at a river in the Amazon rainforest", caption: "Amazon, with the Kuntanawa", rotate: -3 },
      { src: IMG.kamony, alt: "Kevin talking with Kamony Pataxó by a fire", caption: "talking with Kamony Pataxó", rotate: 2.5 },
      { src: IMG.walk, alt: "Kevin on a trail looking up at the sky", caption: "trail time = peace", rotate: -2 },
      { src: IMG.community, alt: "Kevin with three friends at an event", caption: "better together", rotate: 3 },
      { src: IMG.rest, alt: "Kevin resting outdoors among the trees", caption: "recharging", rotate: -2.5 },
    ],
  },

  open: {
    heading: "Open to.",
    note: "two doors, both open",
    hire: {
      title: "Hiring?",
      text: "I'm looking for my next role, where I can own architecture, write real code and grow the people around me.",
      items: ["Tech Lead", "Senior Node.js Developer", "Senior Software Engineer", "Engineering Manager / Staff"],
    },
    build: {
      title: "Building something?",
      text: "I'm also open to new projects and ventures: products from zero to one, technical partnerships, architecture reviews and AI/LLM work. A real problem and good people? Let's talk.",
      items: ["New products", "Ventures", "Partnerships", "AI / LLM"],
    },
    ctas: [
      { label: "Email me", href: "mailto:" + CONTACT.email, main: true },
      { label: "LinkedIn", href: CONTACT.linkedin },
      { label: "WhatsApp", href: CONTACT.whatsapp },
    ],
  },

  thanks: "Thank you",
  email: CONTACT.email,
  links: [
    { label: "LinkedIn", href: CONTACT.linkedin },
    { label: "GitHub", href: CONTACT.github },
    { label: "WhatsApp", href: CONTACT.whatsapp },
  ],
  letter:
    "Thanks for scrolling all the way down here.\n\nIf your team needs someone who can own the architecture, ship the code and still care about the people and the product, I'd love to talk.\n\nAnd if you have a new project or venture in mind, my inbox is open for that too.",
  signature: "Kevin",
}
