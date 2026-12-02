// Facts that are the same in both languages: contact, links, images, brand colours.
// Dates, titles and numbers here must match the CVs in /public/cv.

export const IMG = {
  portrait: "/img/kevin-portrait.webp",
  suit: "/img/kevin-suit.webp",
  ressarcir: "/img/ressarcir-platform.webp",
  greenlight: "/img/greenlight-app.webp",
  w1: "/img/w1-goals-app.webp",
  devProgram: "/img/mundoxu-dev-program.webp",
  amazon: "/img/amazon-river.webp",
  kamony: "/img/kamony-pataxo.webp",
  walk: "/img/nature-walk.webp",
  rest: "/img/rest-in-nature.webp",
  community: "/img/community-event.webp",
}

export const CONTACT = {
  email: "vitorkortez@gmail.com",
  linkedin: "https://www.linkedin.com/in/vkevin-dev/",
  github: "https://github.com/kevingamaa",
  whatsapp: "https://wa.me/5511976999438",
  cvEN: "/cv/Resume_Vitor_Kevin_EN.pdf",
  cvPT: "/cv/Curriculo_Vitor_Kevin_PT.pdf",
}

export const TOOLS_BASE = [
  { name: "Node.js", mark: "node", bg: "#2f6b2f", fg: "#ffffff" },
  { name: "TypeScript", mark: "TS", bg: "#3178c6", fg: "#ffffff" },
  { name: "NestJS", mark: "Nest", bg: "#e0234e", fg: "#ffffff" },
  { name: "React · Next.js", mark: "▲", bg: "#111111", fg: "#ffffff" },
  { name: "PostgreSQL", mark: "Pg", bg: "#336791", fg: "#ffffff" },
  { name: "RabbitMQ · Kafka", mark: "MQ", bg: "#ff6600", fg: "#ffffff" },
  { name: "Kubernetes", mark: "K8s", bg: "#326ce5", fg: "#ffffff" },
  { name: "AWS", mark: "aws", bg: "#232f3e", fg: "#ff9900" },
  { name: "AI · LLM", mark: "AI", bg: "#7a6ad8", fg: "#ffffff" },
  { name: "Figma", mark: "figma", bg: "#1e1e1e", fg: "#ffffff" },
]

export const BOOK_COLORS = ["#1b2a24", "#336791", "#e08a5f", "#f2efe8", "#7a6ad8", "#e0b25a"]

export const CODE = {
  mundoxu: [
    "@Injectable()",
    "export class AnamnesisService {",
    "  constructor(",
    "    private readonly rag: RagRetriever,",
    "    private readonly llm: LlmClient,",
    "  ) {}",
    "",
    "  async next(session: Session) {",
    "    const ctx = await this.rag",
    "      .search(session.lastAnswer)",
    "    return this.llm.ask({ ctx, session })",
    "  }",
    "}",
  ],
  infracommerce: [
    "// order.proto",
    "service OrderService {",
    "  rpc Create (OrderRequest)",
    "    returns (OrderReply);",
    "}",
    "",
    "// order.consumer.ts",
    "await consumer.run({",
    "  eachMessage: async ({ message }) =>",
    "    orders.sync(parse(message)),",
    "})",
  ],
  w1: [
    "router.post(\"/webhooks/billing\",",
    "  verifySignature,",
    "  async (req, res) => {",
    "    const { event, charge } = req.body",
    "    if (event === \"charge.failed\")",
    "      await retries.schedule(charge)",
    "    if (event === \"charge.paid\")",
    "      await contracts.activate(charge)",
    "    res.sendStatus(200)",
    "  })",
  ],
}

export const ACCENT = {
  ressarcir: { accent: "#d8b47a", onAccent: "#26231f" },
  mundoxu: { accent: "#5b3fd6", onAccent: "#ffffff" },
  greenlight: { accent: "#16d1a8", onAccent: "#013a33" },
  infracommerce: { accent: "#e8572a", onAccent: "#ffffff" },
  w1: { accent: "#12383d", onAccent: "#ffffff" },
}
