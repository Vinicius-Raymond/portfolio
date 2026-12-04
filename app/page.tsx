import Image from "next/image";
import { photos } from "@/lib/photos";
import { site, wa, projects, stripOrder, reels, legacyVideos, services, companies, type Item } from "@/lib/content";
import YouTube from "@/components/YouTube";
import Lightbox from "@/components/Lightbox";
import ContactForm from "@/components/ContactForm";

const flat = projects.flatMap((p) => [...p.items, ...(p.mini ?? [])]);
function Fig({ it, idx, sizes }: { it: Item; idx: number; sizes: string }) {
  const ph = photos[it.k];
  return (
    <figure className={it.cls} data-c="ampliar" data-idx={idx} role="button" tabIndex={0} aria-label={`Ampliar foto: ${ph.alt}`}>
      <Image src={ph.src} alt={ph.alt} fill sizes={sizes} style={{ objectPosition: it.pos }} />
    </figure>
  );
}
const play = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l16 9-16 9z" /></svg>;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "Vinícius Raymond — Fotografia e Vídeo", inLanguage: "pt-BR" },
    { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, jobTitle: "Fotógrafo e videomaker", url: site.url, image: `${site.url}/photos/vinicius.jpg`, email: site.email, telephone: "+" + site.phone, sameAs: [`https://instagram.com/${site.instagram}`] },
    {
      "@type": "ProfessionalService", "@id": `${site.url}/#service`, name: "Vinícius Raymond — Fotografia e Vídeo", url: site.url, image: `${site.url}/photos/sp7.jpg`,
      telephone: "+" + site.phone, email: site.email, founder: { "@id": `${site.url}/#person` },
      areaServed: { "@type": "AdministrativeArea", name: "Estado de São Paulo", containedInPlace: { "@type": "Country", name: "Brasil" } },
      serviceType: Object.keys(services),
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Serviços", itemListElement: Object.entries(services).map(([t, list]) => ({ "@type": "OfferCatalog", name: t, itemListElement: list.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })) })) },
    },
  ],
};


export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section id="hero" data-name="Início" aria-label="Abertura">
        <div className="world">
          <div className="txt">
            <div>
              <p className="eyebrow">Fotógrafo &amp; videomaker · São Paulo</p>
              <h1 className="hd"><span className="sr-only">Fotógrafo e videomaker em São Paulo: </span><span>Vinícius</span><span className="o">Raymond</span></h1>
            </div>
            <p className="s">Do treino ao palco, da obra ao evento: história com um ponto de vista diferenciado.</p>
          </div>
          <div className="port"><Image src={photos.vr.src} alt={photos.vr.alt} fill priority sizes="(max-width:760px) 92vw, 40vw" /></div>
        </div>
        <div className="hbar"><div className="acts">
          <a className="btn" href="#work">Ver trabalhos ↓</a>
          <a className="btn g" href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div></div>
      </section>

      <div className="strip" aria-hidden="true"><div className="tk">
        {[0, 1].flatMap((r) => stripOrder.map((k) => {
          const p = photos[k];
          return <Image key={`${r}-${k}`} src={p.src} alt="" width={p.w} height={p.h} sizes="320px" style={{ width: "auto" }} />;
        }))}
      </div></div>

      <section id="work" className="sec light" data-name="Trabalhos">
        <div className="head"><h2 className="hd">Trabalhos<br />selecionados</h2></div>
        {projects.map((p) => (
          <article className="proj" key={p.n}>
            <div className="info"><span className="n">{p.n}</span><h3 className="hd">{p.title}</h3><p>{p.text}</p>{p.cta && <a className="cta-link" href="#contact">{p.cta} →</a>}</div>
            <div>
              <div className="gal">{p.items.map((it) => <Fig key={it.k} it={it} idx={flat.indexOf(it)} sizes="(max-width:760px) 92vw, 60vw" />)}</div>
              {p.mini && <div className="mini">{p.mini.map((it) => <Fig key={it.k} it={it} idx={flat.indexOf(it)} sizes="(max-width:760px) 46vw, 20vw" />)}</div>}
            </div>
          </article>
        ))}
      </section>

      <section id="video" className="sec" data-name="Vídeo">
        <div className="head" style={{ marginBottom: 0 }}><h2 className="hd">Vídeo</h2><p style={{ color: "var(--gray)", maxWidth: "34ch" }}>O próximo registro pode ser o seu novo capítulo.</p></div>
        <div className="reels">
          {reels.map((r, i) => (
            <a key={r.id} className="reel" href={`https://www.instagram.com/reel/${r.id}/`} target="_blank" rel="noopener noreferrer" data-c="assistir" aria-label={`Assistir reel ${i + 1} no Instagram`}>
              <Image src={r.cover} alt={r.alt} fill sizes="(max-width:760px) 68vw, 30vw" /><div className="play">{play}</div><small><span>Reel 0{i + 1}</span><span>Instagram ↗</span></small>
            </a>
          ))}
        </div>
      </section>

      <section id="serv" className="sec ivory" data-name="Serviços">
        <h2 className="hd">Dois ofícios,<br />uma narrativa.</h2>
        <div className="scols">
          {Object.entries(services).map(([t, list], i) => (
            <div key={t}><h3 className="hd"><span>0{i + 1}</span>{t}</h3><ul>{list.map((s) => <li key={s}>{s}</li>)}</ul></div>
          ))}
        </div>
      </section>

      <section id="legado" className="sec" data-name="Jornada">
        <p className="eyebrow">Para tudo tem um começo</p>
        <h2 className="hd" style={{ marginTop: "2vh" }}>Cada história<br />no momento certo</h2>
        <p className="vn" style={{ maxWidth: "58ch" }}>Antes das lentes de hoje vieram a redação, a TV e as redes sociais. Cada matéria, evento e vídeo foi um degrau na minha jornada: ensinou a observar com mais atenção, a cuidar de cada detalhe e a olhar de um jeito diferente para cada trabalho. Estes são os projetos que abriram caminho para o fotógrafo e videomaker que sou hoje.</p>
        <div className="ytgrid">
          {legacyVideos.map((v) => <YouTube key={v.id} id={v.id} start={v.start} title={v.title} />)}
        </div>
      </section>

      <section id="about" className="sec" data-name="Sobre">
        <div className="pic"><Image src={photos.vr.src} alt="Vinícius Raymond em retrato preto e branco" fill sizes="(max-width:760px) 92vw, 40vw" /></div>
        <div>
          <p className="eyebrow">Vinícius Raymond</p>
          <h2 className="hd">Quem está<br />atrás da lente</h2>
          <p>Publicitário, redator e videomaker, com passagem por TV, redes sociais e comunicação institucional. Fotografia e vídeo para todo o estado de São Paulo. Minha paixão pelo trabalho ganha vida pela câmera.</p>
          <div className="tags"><span>Esporte</span><span>Eventos &amp; moda</span><span>Publicidade</span><span>Gastronomia</span><span>Redes Sociais</span><span>Obras</span><span>Institucional</span></div>
        </div>
      </section>

      <section id="companies" className="sec light" data-name="Empresas">
        <h2 className="hd">Empresas em<br />que trabalhei</h2>
        <div className="cmp-grid">
          {companies.map((c) => (
            <div className="cmp" key={c.name}>
              <div className="lg"><Image src={c.logo} alt={`Logotipo ${c.name}`} fill sizes="(max-width:760px) 45vw, 22vw" /></div>
              <b>{c.name}</b>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="sec" data-name="Contato">
        <p className="eyebrow">Contato</p>
        <h2 className="hd" style={{ marginTop: "2vh" }}>Bora fazer<br /><em>acontecer?</em></h2>
        <div className="cg">
          <div>
            <a className="btn big" href={wa()} target="_blank" rel="noopener noreferrer" data-c="falar">WhatsApp {site.phoneLabel} ↗</a>
            <p className="t">Disponível em todo o estado de São Paulo. Outras localidades, a combinar.</p>
            <div className="clinks">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">@{site.instagram}</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} {site.name}</span><span>Foto &amp; Vídeo · SP, Brasil</span></footer>
      <Lightbox photos={flat.map((it) => ({ src: photos[it.k].src, alt: photos[it.k].alt }))} />
    </main>
  );
}
