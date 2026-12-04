export const site = {
  name: "Vinícius Raymond",
  phone: "5511972750889",
  phoneLabel: "(11) 97275-0889",
  email: "viniciusraymond97@gmail.com",
  instagram: "viniciusraymond97",
  // URL canônica: NEXT_PUBLIC_SITE_URL (domínio final) > domínio de produção da Vercel > localhost.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

export const wa = (text = "Olá, Vinícius! Vi seu portfólio e gostaria de conversar sobre um projeto.") =>
  `https://wa.me/${site.phone}?text=${encodeURIComponent(text)}`;

// Para adicionar fotos: inclua em lib/photos.ts e referencie aqui (classes: f = largura total; a1 3:2, a2 4:5, a3 2:1).
// pos = objectPosition do recorte (ex.: "50% 25%" mantém mais do topo, para não cortar cabeças).
export type Item = { k: string; cls: string; pos?: string };
export const projects: { n: string; title: string; text: string; cta?: string; items: Item[]; mini?: Item[] }[] = [
  { n: "01", title: "Esportes e Movimento", text: "Me sinto em casa registrando esforço, dedicação e superação. Cada treino carrega uma história, e estou sempre pronto para cobrir e registrar o movimento.", cta: "Vamos juntos criar em movimento",
    items: [{ k: "sp7", cls: "f a1" }, { k: "sp5", cls: "a2" }, { k: "sp2", cls: "a2" }],
    mini: [{ k: "sp3", cls: "w" }, { k: "sp6", cls: "" }, { k: "sp1", cls: "" }, { k: "sp8", cls: "" }, { k: "sp4", cls: "" }, { k: "sp9", cls: "" }, { k: "sp10", cls: "", pos: "50% 22%" }] },
  { n: "02", title: "Eventos Indoor e Outdoor", text: "Luz do palco, emoção ao vivo e um olhar atento ao que realmente importa em cada evento. Registro cada momento para que as memórias fiquem guardadas de forma especial.", cta: "Reviva e compartilhe seu evento pelo meu olhar",
    items: [{ k: "ev10", cls: "f a1" }, { k: "ev5", cls: "a2" }, { k: "ev3", cls: "a2" }],
    mini: [{ k: "ev1", cls: "w", pos: "50% 42%" }, { k: "ev2", cls: "" }, { k: "ev11", cls: "" }, { k: "ev4", cls: "w", pos: "50% 14%" }, { k: "ev6", cls: "", pos: "50% 25%" }, { k: "ev7", cls: "", pos: "50% 22%" }, { k: "ev8", cls: "", pos: "50% 20%" }, { k: "ev9", cls: "", pos: "50% 27%" }, { k: "ev12", cls: "" }, { k: "ev13", cls: "" }] },
  { n: "03", title: "Institucional e Comercial", text: "Do canteiro de obras à identidade da empresa: registro cada etapa do seu projeto, o trabalho das equipes, espaços e bastidores institucionais. Além de produzir materiais visuais para a comunicação da sua empresa, como cardápios e catálogos. Crie registros, acompanhe o crescimento dos seus projetos e promova sua marca com a essência dela, não com uma IA.", cta: "Vamos trabalhar juntos no seu projeto",
    items: [{ k: "ic14", cls: "f a1" }, { k: "ic13", cls: "a2" }, { k: "ic1", cls: "a2" }],
    mini: [{ k: "ic6", cls: "w", pos: "50% 60%" }, { k: "ic3", cls: "" }, { k: "ic4", cls: "" }, { k: "ic9", cls: "" }, { k: "ic11", cls: "" }, { k: "ic2", cls: "" }, { k: "ic12", cls: "" }, { k: "ic5", cls: "" }, { k: "ic10", cls: "" }, { k: "ic7", cls: "" }, { k: "ic8", cls: "" }] },
];

export const stripOrder = ["sp7", "ev9", "ic14", "ev4", "ic13", "sp1", "ev5", "ic11", "ic4"];

// Capas dos reels em public/reels (r1..r6, na ordem de exibição).
export const reels = [
  { id: "DfIas_Phqb4", cover: "/reels/r1.jpg", alt: "Homem de camisa preta falando diante de um painel da UNIGRUPOFAEF Marília" },
  { id: "DGO0-zdRUM4", cover: "/reels/r2.jpg", alt: "Mulher de blazer branco ao lado de um equipamento Liftera Black" },
  { id: "DgLC_q2BOcy", cover: "/reels/r3.jpg", alt: "Vista aérea de condensadores de ar-condicionado em uma obra" },
  { id: "CXOpfM6F2KK", cover: "/reels/r4.jpg", alt: "Caixa com quatro donuts de coberturas variadas" },
];

// Seção "Para tudo tem um começo": vídeos do YouTube (id do vídeo, segundo inicial opcional, título).
export const legacyVideos = [
  { id: "lHKe7oWM0Pw", start: 31, title: "Vídeo 01" },
  { id: "iO6f5e2PLi8", start: 0, title: "Vídeo 02" },
];

export const services = {
  Fotografia: ["Publicidade e comercial", "Institucional e corporativa", "Retrato profissional", "Eventos e documental", "Produto e marca", "Urbana e cultural"],
  Videografia: ["Vídeos publicitários", "Institucional e corporativo", "Cobertura de eventos", "Documental e observacional", "Conteúdo para redes sociais", "Storytelling de marca"],
};

// Cargos e períodos só onde constam no currículo. Complete os demais quando o Vinícius confirmar.
export const companies = [
  { name: "Boulevard Marília Shopping", logo: "/logos/boulevard.png" },
  { name: "Hyrox Box1 Marília", logo: "/logos/box1.png" },
  { name: "TV TEM", logo: "/logos/tem.png" },
  { name: "Solutudo", logo: "/logos/solutudo.png" },
  { name: "APA Espaço Potencial", logo: "/logos/apa.png" },
  { name: "FAIP Marília/SP", logo: "/logos/faip.png" },
  { name: "Jornal O Dia", logo: "/logos/odia.png" },
  { name: "Diocese de Marília", logo: "/logos/diocese.png" },
];
