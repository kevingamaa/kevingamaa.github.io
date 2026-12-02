import type { PortfolioProps } from "@/components/Portfolio"
import { ACCENT, BOOK_COLORS, CODE, CONTACT, IMG, TOOLS_BASE } from "./shared"
import { en } from "./en"

const toolNotes = [
  "minha casa desde 2017",
  "tipos são documentação que compila",
  "Clean Architecture, módulos, DI",
  "front-ends acelerados com IA",
  "schemas que modelo, queries que otimizo",
  "mensageria assíncrona entre serviços",
  "deploys com Helm e Argo CD",
  "EKS, SNS/SQS, RDS",
  "LLMs, RAG, OpenRouter, Claude Code",
  "desenho antes de codar",
]

// Same structure and media as the English version; only the words change.
const media = (i: number) => en.projects[i].media

export const pt: PortfolioProps = {
  lang: "pt",
  alt: { label: "EN", href: "/en/", title: "View in English" },
  t: {
    scroll: "role",
    skills: "Competências",
    projects: "Trabalhos.",
    facts: "Curiosidades",
    getInTouch: "Fale comigo:",
    copied: "copiado!",
    backToTop: "voltar ao topo",
    myChallenge: "o desafio:",
    seeCase: "visitar o site",
    scanMe: "escaneie",
    languages: "Idiomas",
    close: "fechar",
    contents: "Sumário",
    sheets: {
      cover: "capa", hello: "olá", results: "destaques", experience: "experiência", skills: "competências",
      projects: "trabalhos", facts: "curiosidades", life: "além do código", open: "aberto a", thanks: "contato",
    },
    phone: { open: "Abrir", architecture: "Arquitetura" },
  },

  name: "V. Kevin Ferreira",
  role: "Tech Lead · Engenheiro de Software Sênior",
  year: "2026",
  location: "São Paulo, Brasil",
  title: "Portfólio",
  docLabel: "Curriculum Vitae",
  portrait: IMG.portrait,
  traits: ["tech lead", "mão na massa", "mentor", "visão de produto", "time", "curioso"],
  greeting: "Olá.",
  bio:
    "Sou o Kevin, Tech Lead e Engenheiro de Software Sênior de São Paulo, com *mais de 9 anos de experiência* construindo produtos em Node.js e TypeScript. Fui responsável por arquitetura e planejamento de funcionalidades, fiz mentoria e contratação de desenvolvedores e co-fundei um produto construído do zero, [do Figma à produção com LLM/RAG]. Transito com facilidade entre código, arquitetura, pessoas e negócio. Longe do teclado, você me encontra numa trilha no meio da mata, com um violão ou um djembe, ou em qualquer lugar onde um grupo esteja construindo algo junto.",

  results: {
    heading: "Destaques.",
    note: "a versão curta, se você só tem um minuto",
    items: [
      { big: "6 dias → 1 min", text: "Reduzi o processamento de recuperação tributária por cliente, com *milhões de transações* no projeto do Estado de São Paulo, na Ressarcir." },
      { big: "2× Tech Lead", text: "Tech Lead na Ressarcir e na Infracommerce: responsável por arquitetura, *padrões de engenharia*, mentoria e entrevistas técnicas." },
      { big: "0 → 1", text: "Co-fundei o Mundo XU, meu projeto paralelo, e o construí de ponta a ponta: product design, back-end em NestJS/PostgreSQL, front-end em Next.js, *LLM/RAG* e go-to-market." },
      { big: "9+ anos", text: "Entregando software desde 2017, incluindo microsserviços em Node.js/TypeScript para uma *fintech americana* (Greenlight) com gRPC, AWS SNS/SQS e Kubernetes." },
    ],
  },

  experience: {
    heading: "Experiência",
    intro: "Código, arquitetura, pessoas e produto. Aqui está onde fiz cada um deles.",
    jobs: [
      {
        role: "Co-Founder / Product Engineer", company: "Mundo XU", period: "2023 – Atual", badge: "Projeto paralelo", circled: true,
        summary: "Construí o produto do zero: discovery, UI/UX no Figma, arquitetura, desenvolvimento e deploy. Lidero um time enxuto e conduzo estratégia de produto, go-to-market, marketing e vendas.",
        stack: "Node.js, NestJS, PostgreSQL, RabbitMQ, React, Next.js, Firebase, LLMs, RAG, GitHub Actions, Railway, Figma",
      },
      {
        role: "Tech Lead", company: "Ressarcir", period: "Abr/2023 – Dez/2026", place: "São Paulo, SP", circled: true,
        summary: "Responsável pela arquitetura e direção técnica rumo a microsserviços escaláveis; planejei funcionalidades com produto; supervisionei deploys em Kubernetes com Helm e Argo CD; introduzi ferramentas de IA no fluxo do time.",
        stack: "Node.js, Laravel, Angular, MongoDB, RabbitMQ, Kubernetes, Helm, Argo CD, OpenRouter, v0, Figma, TDD, Jira, GitHub",
      },
      {
        role: "Engenheiro de Software Sênior", company: "Greenlight", period: "Jun/2022 – Fev/2023", place: "Atlanta, EUA",
        summary: "Microsserviços em Node.js/TypeScript com Express e gRPC, fluxos orientados a eventos com AWS SNS/SQS, tech specs e POCs, em time Scrum multicultural nas Américas.",
        stack: "Node.js, TypeScript, Express, gRPC, AWS (RDS, EKS, SNS, SQS), Docker, Kubernetes, Rancher, JFrog, GitHub Actions",
      },
      {
        role: "Tech Lead", company: "Infracommerce", period: "Ago/2021 – Jun/2022", place: "São Paulo, SP", circled: true,
        summary: "Estruturei projetos em Node.js e React, defini padrões de code review e deploy entre as squads, implementei gRPC e Kafka e conduzi entrevistas técnicas.",
        stack: "Node.js, TypeScript, NestJS, React, MongoDB, PostgreSQL, Kafka, gRPC, Kubernetes, Rancher, EKS, GitLab",
      },
      {
        role: "Engenheiro de Software Sênior", company: "Ressarcir", period: "Out/2020 – Set/2021", place: "São Paulo, SP", badge: "PJ",
        summary: "Software de recuperação tributária com especialistas financeiros: o processamento caiu de 6 dias para 1 minuto por cliente, em milhões de transações.",
        stack: "Node.js, NestJS, Laravel, Angular, Ionic, MongoDB, Redis, RabbitMQ, Jest, Mocha, Jasmine, TDD, GitHub Actions",
      },
      {
        role: "Desenvolvedor Full Stack", company: "W1 Consultoria", period: "Jan/2020 – Jul/2021", place: "São Paulo, SP",
        summary: "Integrei o principal sistema de pagamento recorrente, reduzindo a inadimplência; APIs REST e webhooks em Node.js/Express; PWA/SPA com +20% de performance.",
        stack: "Node.js, Angular, Ionic, Vue.js, Redis, RabbitMQ, Docker, Kubernetes, Firebase, Jest, Cypress, AWS",
      },
      {
        role: "Desenvolvedor Web", company: "Marketing Manager", period: "Jul/2017 – Jan/2020",
        summary: "Sites e sistemas leves de CMS/CRM com Angular, Node.js, Firebase e PHP; mentoria de desenvolvedores júnior.",
      },
    ],
    languages: [
      { name: "Português", level: "nativo", value: 1 },
      { name: "Inglês", level: "fluente", value: 0.9 },
    ],
  },
  qrUrl: CONTACT.linkedin,
  qrNote: "meu LinkedIn",
  cvLinks: [
    { label: "Baixar currículo (PT)", href: CONTACT.cvPT, main: true, download: true },
    { label: "Resume (EN)", href: CONTACT.cvEN, download: true },
  ],

  tools: TOOLS_BASE.map((tl, i) => ({ ...tl, note: toolNotes[i] })),
  toolNote: "passe o mouse — cada ferramenta tem uma história",
  skillsIntro:
    "Microsserviços, arquitetura orientada a eventos e Clean Architecture, com TDD e testes de verdade como padrão. E o lado humano da engenharia: liderar, mentorar, contratar e planejar funcionalidades junto com produto.",
  skills: [
    "Liderança técnica", "Mentoria", "Contratação e entrevistas", "Scrum", "Product discovery", "Product design (Figma)",
    "Comunicação com stakeholders", "Go-to-market", "Microsserviços", "Arquitetura orientada a eventos", "Clean Architecture", "TDD e testes",
  ],
  books: [
    { title: "Infra · K8s · Helm · Argo CD", color: BOOK_COLORS[0] },
    { title: "Dados · Postgres · Mongo · Redis", color: BOOK_COLORS[1] },
    { title: "Mensageria · RabbitMQ · Kafka", color: BOOK_COLORS[2] },
    { title: "APIs · REST · gRPC · Webhooks", color: BOOK_COLORS[3] },
    { title: "Front-end · React · Next.js", color: BOOK_COLORS[4] },
    { title: "IA · LLM · RAG", color: BOOK_COLORS[5] },
  ],
  booksNote: "minha stack, camada por camada",
  moreNote: "Vue, Angular, Laravel, Firebase… tem mais na caixa de ferramentas",

  projectsNote: "toque num celular para abrir a história",
  projects: [
    {
      name: "Ressarcir",
      tagline: "6 dias → 1 minuto por cliente.",
      kind: "Tax tech · B2B",
      year: "2020 — 2026",
      ...ACCENT.ressarcir,
      tag: "tech lead",
      summary:
        "A Ressarcir é uma assessoria tributária com mais de 20 anos de mercado que recupera créditos de ICMS para empresas B2B. Entrei como PJ para construir o software junto com os especialistas financeiros: relacionamento de produtos entre notas fiscais por similaridade de nome, [sanitização de notas XML em larga escala] para o data warehouse e relatórios em PDF no padrão do governo. O processamento caiu de *6 dias para 1 minuto por cliente*. Em 2023 voltei como Tech Lead para cuidar da arquitetura: microsserviços com RabbitMQ, Kubernetes com Helm e Argo CD, padrões de TDD e code review e planejamento de funcionalidades com produto.",
      challenge: "Processar milhões de transações do projeto do Estado de São Paulo sem o cliente esperar dias por uma resposta.",
      stats: [
        { value: 6, suffix: " dias", label: "por cliente, antes" },
        { value: 1, suffix: " min", label: "por cliente, depois" },
      ],
      note: "a plataforma real, em produção",
      archTitle: "Pipeline de processamento",
      arch: ["Notas fiscais XML", "Filas RabbitMQ", "Workers Node.js", "Match por similaridade", "Data warehouse", "Relatórios em PDF"],
      media: media(0),
      href: "https://ressarcir.com.br/",
    },
    {
      name: "Mundo XU",
      tagline: "Organização, conhecimento e tecnologia para espaços de medicina.",
      kind: "Projeto paralelo",
      year: "2023 — atual",
      ...ACCENT.mundoxu,
      tag: "projeto paralelo",
      summary:
        "O Mundo XU (Xamanismo Unido) é meu projeto paralelo: uma plataforma que fortalece espaços de medicina e suas comunidades pela organização, pelo conhecimento e pela tecnologia. O primeiro produto é a *Autoanamnese Inteligente*: o participante responde a uma conversa guiada por IA antes da vivência, e a equipe do espaço lê um resumo estruturado. Construí tudo [do Figma à produção]: discovery, UI/UX, back-end em NestJS + PostgreSQL com Clean Architecture e RabbitMQ, front-end em Next.js, pipeline de LLM/RAG e CI/CD na Railway. Também lidero um time enxuto e conduzo estratégia de produto, marketing e vendas.",
      challenge: "Usar IA para acolher melhor as pessoas, sem substituir o cuidado humano que está no centro de tudo.",
      note: "nosso programa de capacitação de devs",
      codeFile: "anamnesis.service.ts",
      code: CODE.mundoxu,
      media: media(1).map((m) => (m.kind === "photo" ? { ...m, caption: "entregando o kit de trabalho e estudo", alt: "Kevin entregando um notebook a um desenvolvedor no programa de capacitação do Mundo XU" } : m)),
    },
    {
      name: "Greenlight",
      tagline: "The #1 family finance and safety app.",
      kind: "Fintech americana",
      year: "2022 — 23",
      ...ACCENT.greenlight,
      tag: "fintech gringa",
      summary:
        "A Greenlight é um app bancário com cartão de débito para crianças e adolescentes nos EUA, com *mais de 6,7 milhões de membros de família* na plataforma, segundo o site da empresa. Como Engenheiro de Software Sênior, num time Scrum multicultural nas Américas, desenvolvi, mantive e revisei microsserviços em Node.js/TypeScript com Express e [gRPC], escrevi tech specs, diagramas e POCs e entreguei fluxos orientados a eventos com AWS SNS/SQS em Kubernetes (EKS) com Argo CD.",
      challenge: "Manter as regras de negócio consistentes entre serviços que movimentam o dinheiro das famílias.",
      note: "época em que trabalhei para a gringa",
      archTitle: "Fluxo orientado a eventos",
      arch: ["App mobile", "Serviços Express", "Microsserviços gRPC", "AWS SNS → SQS", "Consumers no EKS", "Amazon RDS"],
      coverImage: IMG.greenlight,
      coverFit: "contain",
      coverBg: "#013a33",
      media: media(2).map((m) => (m.kind === "photo" ? { ...m, caption: "a era da fintech gringa", alt: "Kevin de terno preto" } : m)),
      href: "https://greenlight.com/",
    },
    {
      name: "Infracommerce",
      tagline: "Infraestrutura de commerce para vendas digitais.",
      kind: "E-commerce",
      year: "2021 — 22",
      ...ACCENT.infracommerce,
      tag: "tech lead",
      summary:
        "A Infracommerce se apresenta como o maior ecossistema independente e integrado de tecnologia, serviços e infraestrutura para digitalizar canais de venda. Como Tech Lead, *estruturei projetos em Node.js e React*, defini padrões de code review e deploy entre as squads, implementei [gRPC e Kafka] na comunicação entre serviços, modelei bancos em MongoDB e PostgreSQL e conduzi entrevistas técnicas para vagas de Node.js, React e Tech Lead, apoiando o RH na definição de requisitos.",
      challenge: "Fazer várias squads entregarem do mesmo jeito, com padrões que as pessoas de fato seguem.",
      codeFile: "order.consumer.ts",
      code: CODE.infracommerce,
      archTitle: "Mapa de serviços",
      arch: ["Lojas e parceiros", "APIs REST", "Serviços Node.js / NestJS", "gRPC · Kafka", "MongoDB · PostgreSQL"],
      media: media(3),
      href: "https://www.infracommerce.lat/",
    },
    {
      name: "W1",
      tagline: "Planejamento financeiro rumo aos seus objetivos.",
      kind: "Fintech · Full stack",
      year: "2020 — 21",
      ...ACCENT.w1,
      tag: "full stack",
      summary:
        "A W1 é uma consultoria de planejamento financeiro com mais de 100 mil clientes, segundo o site da empresa. Como Desenvolvedor Full Stack, integrei o principal *sistema de pagamento recorrente*, reduzindo a inadimplência, desenvolvi APIs REST e webhooks em Node.js/Express para o time comercial e parceiros e adotei PWA/SPA, [aumentando a performance em 20%].",
      challenge: "Acertar a cobrança recorrente: menos cobranças falhando, menos clientes inadimplentes.",
      stats: [{ value: 20, prefix: "+", suffix: "%", label: "de performance com PWA/SPA" }],
      codeFile: "billing.webhooks.ts",
      code: CODE.w1,
      coverImage: IMG.w1,
      media: media(4),
      href: "https://w1.com.br/",
    },
  ],

  facts: [
    { doodle: "mountain", text: "Uma caminhada no meio da mata = pura paz" },
    { doodle: "feather", text: "Admiro muito os povos originários e sua cultura rica" },
    { doodle: "people", text: "Estar em comunidade, em grupo, em equipe me deixa animado" },
    { doodle: "drum", text: "Toco violão e djembe… ou arranho o violão e faço uns barulhos no tambor haha" },
    { doodle: "boat", text: "Um mês na Amazônia com os Kuntanawa, 12 horas de barco, quase na fronteira com o Peru" },
    { doodle: "dumbbell", text: "Corpo saudável, mente saudável: treino todos os dias (e já fiz capoeira)" },
  ],
  factsNote: "o que nunca cabe num currículo",

  life: {
    heading: "Além do código",
    text:
      "O jeito que eu vivo molda o jeito que eu trabalho. O tempo na natureza, com povos originários e entre pessoas construindo coisas juntas me ensinou a *escutar antes de propor*, e que [bons times são comunidades] antes de serem organogramas.",
    photos: [
      { src: IMG.amazon, alt: "Kevin olhando um rio na floresta amazônica", caption: "Amazônia, com os Kuntanawa", rotate: -3 },
      { src: IMG.kamony, alt: "Kevin conversando com Kamony Pataxó perto do fogo", caption: "com Kamony Pataxó", rotate: 2.5 },
      { src: IMG.walk, alt: "Kevin numa trilha olhando para o céu", caption: "trilha = paz", rotate: -2 },
      { src: IMG.community, alt: "Kevin com três amigos em um evento", caption: "junto é melhor", rotate: 3 },
      { src: IMG.rest, alt: "Kevin descansando ao ar livre entre as árvores", caption: "recarregando", rotate: -2.5 },
    ],
  },

  open: {
    heading: "Aberto a.",
    note: "duas portas, as duas abertas",
    hire: {
      title: "Contratando?",
      text: "Estou buscando minha próxima posição, onde eu possa cuidar da arquitetura, escrever código de verdade e fazer as pessoas ao meu redor crescerem.",
      items: ["Tech Lead", "Desenvolvedor Node.js Sênior", "Engenheiro de Software Sênior", "Engineering Manager / Staff"],
    },
    build: {
      title: "Construindo algo?",
      text: "Também estou aberto a novos projetos e empreendimentos: produtos do zero, parcerias técnicas, revisões de arquitetura e trabalhos com IA/LLM. Tem um problema real e gente boa? Vamos conversar.",
      items: ["Novos produtos", "Empreendimentos", "Parcerias", "IA / LLM"],
    },
    ctas: [
      { label: "Mande um e-mail", href: "mailto:" + CONTACT.email, main: true },
      { label: "LinkedIn", href: CONTACT.linkedin },
      { label: "WhatsApp", href: CONTACT.whatsapp },
    ],
  },

  thanks: "Obrigado",
  email: CONTACT.email,
  links: en.links,
  letter:
    "Obrigado por rolar até aqui.\n\nSe o seu time precisa de alguém que cuide da arquitetura, entregue código e ainda se importe com as pessoas e com o produto, vou adorar conversar.\n\nE se você tem um projeto ou empreendimento novo em mente, minha caixa de entrada também está aberta para isso.",
  signature: "Kevin",
}
