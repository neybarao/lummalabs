import Image from "next/image";
import Animations from "./animations";
import MobileNav from "./mobile-nav";
import Photo from "./photo";
import StarBackground from "./star-background";
import {
  CTA_LABEL,
  EMAIL,
  INSTAGRAM,
  NAV,
  TAGLINE,
  audiences,
  differentials,
  faqs,
  manifesto,
  stages,
  verbs,
  works,
} from "./content";

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Quero meu Raio-X de Presença")}`;

export default function Home() {
  return (
    <>
      <Animations />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className="site-header" id="top">
        <a className="site-header__logo" href="#top" aria-label="Lumma, ir para o topo">
          <Image src="/Logo-lumma-header.svg" alt="Lumma" width={101} height={32} priority />
        </a>
        <nav className="site-nav" aria-label="Principal">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn-ink site-header__cta" href="#contato">{CTA_LABEL}</a>
        <MobileNav />
      </header>

      <main id="conteudo">
        <section className="hero" aria-labelledby="hero-title">
          <h1 className="hero__title" id="hero-title">
            Seu negócio encontrado, entendido e <span className="lit">escolhido.</span>
          </h1>
          <div className="hero__intro">
            <p>
              A Lumma cria a marca e o site do seu pequeno negócio e cuida de como ele aparece no Google, no Maps e nas respostas de IA.
            </p>
            <a className="btn btn-accent" href="#contato">{CTA_LABEL}</a>
          </div>
          <div className="hero__photo frame">
            <Photo
              name="hero"
              alt="Padeira sorrindo, vista de baixo através do vidro do balcão, com um pão em uma mão e farinha na outra"
              sizes="(max-width: 860px) 100vw, 68vw"
              priority
            />
          </div>
        </section>

        <section className="audience wrap" id="para-quem" aria-labelledby="para-quem-title">
          <div className="audience__text">
            <h2 className="title" id="para-quem-title">Para quem trabalha bem e ainda aparece pouco.</h2>
            <p>
              Você já tem clientes e sabe o que vende. Mas não aparece no Google, o Instagram está parado ou a imagem não faz jus ao tamanho do trabalho. A gente faz o básico muito bem feito, sem prometer atalho.
            </p>
          </div>
          {audiences.map((a, i) => (
            <figure className={`audience__fig audience__fig--${i + 1}`} key={a.photo}>
              <div className="frame">
                <Photo name={a.photo} alt={a.alt} sizes="(max-width: 860px) 88vw, 50vw" />
              </div>
              <figcaption>{a.label}</figcaption>
            </figure>
          ))}
        </section>

        <section className="verbs wrap" id="o-que-resolvemos" aria-labelledby="verbos-title">
          <h2 className="title" id="verbos-title">Antes de te chamar, seu cliente faz três perguntas.</h2>
          <div className="verbs__list">
            {verbs.map((v) => (
              <article className="verb" key={v.key}>
                <h3 className="verb__title">{v.title}</h3>
                <div className="verb__body">
                  <p className="verb__question">{v.question}</p>
                  <p>{v.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="break" aria-label="Assinatura da marca">
          <Photo
            name="lampada"
            alt="Lojista no alto de uma escada, vista do teto, rosqueando uma lâmpada verde acesa"
            sizes="(max-width: 860px) 200vw, 100vw"
          />
          <p className="break__text">{TAGLINE}</p>
        </section>

        <section className="services wrap" id="servicos" aria-labelledby="servicos-title">
          <div className="section-head">
            <h2 className="title" id="servicos-title">Diagnóstico, projeto e acompanhamento.</h2>
            <p>
              Poucos serviços, com escopo claro. Você começa entendendo onde está e segue só até onde fizer sentido.
            </p>
          </div>
          {stages.map((s) => (
            <article className="stage" id={s.id} key={s.id}>
              <div className="stage__photo frame">
                <Photo name={s.photo} alt={s.alt} sizes="(max-width: 860px) 100vw, 45vw" />
              </div>
              <div className="stage__body">
                <h3 className="stage__title">
                  {s.title}
                  {s.start ? <span className="stage__start">Comece por aqui</span> : null}
                </h3>
                <p className="stage__lead">{s.lead}</p>
                <div className="stage__services">
                  {s.services.map((x) => (
                    <div className="service" key={x.name}>
                      <h4>{x.name}</h4>
                      <p>{x.desc}</p>
                    </div>
                  ))}
                </div>
                <ul className="stage__points">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="works wrap" id="trabalhos" aria-labelledby="trabalhos-title">
          <h2 className="title" id="trabalhos-title">Trabalhos recentes.</h2>
          <div className="works__grid">
            {works.map((w) => (
              <figure key={w.src}>
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.src} alt={w.alt} width={w.width} height={w.height} loading="lazy" decoding="async" />
                </div>
                <figcaption><strong>{w.label}</strong> {w.detail}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="why wrap" id="por-que" aria-labelledby="por-que-title">
          <div className="why__photo frame">
            <Photo
              name="espelho"
              alt="Mulher e homem conversando e rindo em volta de uma mesa de trabalho, vistos pelo reflexo de um espelho redondo"
              sizes="(max-width: 860px) 88vw, 40vw"
            />
          </div>
          <div className="why__text">
            <h2 className="title" id="por-que-title">Qualidade de empresa grande, linguagem de gente.</h2>
            <div className="why__list">
              {differentials.map((d) => (
                <div key={d.label}>
                  <h3>{d.label}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="manifesto dark" id="manifesto" aria-labelledby="manifesto-title">
          <StarBackground />
          <div className="wrap manifesto__inner">
            <h2 className="manifesto__title" id="manifesto-title">{manifesto.title}</h2>
            <div className="manifesto__body">
              {manifesto.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="manifesto__closing">{manifesto.closing}</p>
            </div>
          </div>
        </section>

        <section className="faq wrap" id="faq" aria-labelledby="faq-title">
          <h2 className="title" id="faq-title">Dúvidas comuns antes de começar.</h2>
          <div className="faq__list">
            {faqs.map((item, i) => (
              <details className="faq__item" key={item.q} open={i === 0}>
                <summary>
                  <h3>{item.q}</h3>
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <div className="faq__a">
                  <p>{item.a}</p>
                  {item.source ? (
                    <p className="faq__source">
                      Fonte: <a href={item.source.href} rel="noopener" target="_blank">{item.source.label}</a>
                    </p>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contato" aria-labelledby="contato-title">
          <div className="wrap contact__inner">
            <h2 className="contact__title" id="contato-title">Pronto para ser visto?</h2>
            <div className="contact__body">
              <p className="contact__lead">
                Não precisa ter tudo pronto. Escreva contando o que você faz, em que cidade e o link do seu site ou Instagram, se tiver. A resposta chega em até 1&nbsp;dia&nbsp;útil.
              </p>
              <a className="btn btn-ink btn-lg" href={MAILTO}>{CTA_LABEL}</a>
              <p className="contact__mail">
                Ou escreva direto para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer dark">
        <div className="wrap">
          <div className="site-footer__top">
            <Image src="/Logo-lumma-header-light.svg" alt="Lumma" width={152} height={48} />
            <nav aria-label="Rodapé">
              {NAV.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </nav>
            <div className="site-footer__contact">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={INSTAGRAM} rel="me noopener" target="_blank">Instagram</a>
              <span>Atendimento remoto em todo o Brasil</span>
            </div>
          </div>
          <div className="site-footer__bottom">
            <span>© 2026 Lumma Labs</span>
            <span>Fotos ilustrativas geradas com IA. As pessoas retratadas não são clientes.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
