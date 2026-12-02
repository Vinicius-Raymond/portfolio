export const site = {
  name: "Vinícius Raymond",
  phone: "5511972750889",
  phoneLabel: "(11) 97275-0889",
  email: "viniciusraymond97@gmail.com",
  instagram: "viniciusraymond97",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const wa = (text = "Olá, Vinícius! Vi seu portfólio e gostaria de conversar sobre um projeto.") =>
  `https://wa.me/${site.phone}?text=${encodeURIComponent(text)}`;

// Para adicionar fotos: inclua em lib/photos.ts e referencie aqui (classes: f = largura total; a1 3:2, a2 4:5, a3 2:1).
export type Item = { k: string; cls: string; pos?: string };
export const projects: { n: string; title: string; text: string; cta?: string; items: Item[] }[] = [
  { n: "01", title: "Esporte & fitness", text: "Me sinto em casa registrando esforço, dedicação e superação. Cada treino carrega uma história, e estou sempre pronto para cobrir o seu evento esportivo.", cta: "Quero registrar o meu evento esportivo",
    items: [{ k: "hy1", cls: "f a1" }, { k: "hy2", cls: "f a1" }] },
  { n: "02", title: "Eventos & moda", text: "Luz do palco, emoção ao vivo e um olhar atento ao que realmente importa em cada evento. Registro cada momento para que as memórias fiquem guardadas de forma especial.", cta: "Quero registrar o meu evento",
    items: [{ k: "mi1", cls: "f a1" }, { k: "mi2", cls: "a2" }, { k: "mi3", cls: "a2" }] },
  { n: "03", title: "Obras & institucional", text: "Do canteiro de obras à identidade da empresa: registro cada etapa da construção, mas também equipes, espaços e bastidores institucionais. Crie registros e acompanhe o crescimento dos seus projetos e da sua marca.", cta: "Quero registrar o meu projeto",
    items: [{ k: "ob3", cls: "f a3" }, { k: "ob1", cls: "a1" }, { k: "ob2", cls: "a1" }, { k: "ob4", cls: "f a1", pos: "50% 40%" }] },
];

export const stripOrder = ["hy1", "mi2", "ob1", "mi1", "ob4", "hy2", "mi3", "ob2", "ob3"];

// Capas dos reels em public/reels (r1..r6, na ordem de exibição).
export const reels = [
  { id: "DfIas_Phqb4", cover: "/reels/r1.jpg", alt: "Homem de camisa preta falando diante de um painel da UNIGRUPOFAEF Marília" },
  { id: "DGO0-zdRUM4", cover: "/reels/r2.jpg", alt: "Mulher de blazer branco ao lado de um equipamento Liftera Black" },
  { id: "DgLC_q2BOcy", cover: "/reels/r3.jpg", alt: "Vista aérea de condensadores de ar-condicionado em uma obra" },
  { id: "CX1WaojF4FU", cover: "/reels/r4.jpg", alt: "Copo com cobertura de chocolate e etiqueta Açaí da Barra" },
  { id: "CXOpfM6F2KK", cover: "/reels/r5.jpg", alt: "Caixa com quatro donuts de coberturas variadas" },
  { id: "CWJk3GDFX8Y", cover: "/reels/r6.jpg", alt: "Vinícius Raymond segurando um microfone em um galpão" },
];

export const services = {
  Fotografia: ["Publicidade e comercial", "Institucional e corporativa", "Retrato profissional", "Eventos e documental", "Produto e marca", "Urbana e cultural"],
  Videografia: ["Vídeos publicitários", "Institucional e corporativo", "Cobertura de eventos", "Documental e observacional", "Conteúdo para redes sociais", "Storytelling de marca"],
};

// Cargos e períodos só onde constam no currículo. Complete os demais quando o Vinícius confirmar.
export const companies = [
  { name: "TV TEM", logo: "/logos/tem.png", meta: "2022" },
  { name: "Solutudo", logo: "/logos/solutudo.png", meta: "2021 – 2022" },
  { name: "APA Espaço Potencial", logo: "/logos/apa.png", meta: "" },
  { name: "FAIP Marília/SP", logo: "/logos/faip.png", meta: "" },
  { name: "Jornal O Dia", logo: "/logos/odia.png", meta: "2019" },
  { name: "Diocese de Marília", logo: "/logos/diocese.png", meta: "2020 – 2021" },
];
