import { ArrowRight, Calendar, CheckCircle, MessageCircle, Sparkles } from "lucide-react";
import Button from "../components/Button";
import Header from "../components/Header";
import Reveal from "../components/Reveal";

const treatments = [
  {
    title: "Harmonização Facial",
    text: "Equilíbrio e simetria para realçar sua beleza natural.",
    imageClass: "is-harmonizacao",
  },
  {
    title: "Skin Booster",
    text: "Hidratação profunda e revitalização da pele.",
    imageClass: "is-skin",
  },
  {
    title: "Modelagem Corporal",
    text: "Reduza medidas e defina seu contorno corporal.",
    imageClass: "is-corporal",
  },
  {
    title: "Depilação a Laser",
    text: "Pele lisa e macia com tecnologia de ponta.",
    imageClass: "is-laser",
  },
];

const features = [
  {
    title: "Tecnologia avançada",
    text: "Equipamentos de última geração",
  },
  {
    title: "Protocolos seguros",
    text: "Procedimentos com segurança e eficácia",
  },
  {
    title: "Resultados naturais",
    text: "Harmonização e beleza que respeitam sua essência",
  },
  {
    title: "Atendimento premium",
    text: "Experiência acolhedora e personalizada",
  },
];

const results = [
  {
    title: "Harmonização Facial",
    text: "Mais harmonia e definição",
    imageClass: "is-face",
  },
  {
    title: "Preenchimento Labial",
    text: "Volume e contorno natural",
    imageClass: "is-lips",
  },
  {
    title: "Skin Booster",
    text: "Mais viço e hidratação",
    imageClass: "is-booster",
  },
  {
    title: "Modelagem Corporal",
    text: "Redução de medidas",
    imageClass: "is-body",
  },
];

function LuminaMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 42 54" className="lumina-mark">
      <path d="M24 4c-7 0-13 6-13 14 0 3 1 6 3 8-6 2-10 7-10 13 0 5 3 9 8 11" />
      <path d="M25 4c8 2 13 8 13 16 0 6-3 11-8 14 3 4 4 9 2 15" />
      <path d="M15 24c5 2 10 2 15-1" />
      <path d="M18 50c1-9 1-16-4-24" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.14 6.42 2.14 11.86c0 1.74.46 3.43 1.34 4.92L2 22l5.36-1.4a9.9 9.9 0 0 0 4.68 1.18h.01c5.46 0 9.9-4.42 9.9-9.86C21.95 6.44 17.51 2 12.04 2Zm0 18.09h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.18.83.85-3.09-.2-.32a8.12 8.12 0 0 1-1.25-4.33c0-4.51 3.71-8.18 8.27-8.18 2.21 0 4.29.85 5.85 2.4a8.11 8.11 0 0 1 2.43 5.84c0 4.5-3.71 8.17-8.28 8.17Zm4.54-6.12c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.57.12-.17.25-.65.8-.8.96-.15.17-.3.18-.55.06-.25-.12-1.06-.39-2.02-1.24a7.54 7.54 0 0 1-1.4-1.73c-.15-.25-.02-.38.11-.5.12-.12.25-.3.38-.45.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.36-.78-1.86-.21-.5-.42-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.78 2.7 4.31 3.79.6.26 1.07.41 1.44.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export default function ClinicaEstetica() {
  return (
    <main className="page page--esthetic">
      <Header
        theme="beige"
        brandTitle="LUMINA"
        brandSubtitle="Clínica de Estética"
        navItems={[
          { label: "Início", href: "#inicio" },
          { label: "Tratamentos", href: "#tratamentos" },
          { label: "Sobre nós", href: "#sobre" },
          { label: "Resultados", href: "#resultados" },
          { label: "Depoimentos", href: "#depoimentos" },
          { label: "Contato", href: "#contato" },
        ]}
        cta={{
          label: "Agendar avaliação",
          href: "#contato",
          variant: "brand",
          iconLeft: <Calendar size={15} />,
        }}
      />

      <section className="esthetic-hero" id="inicio">
        <Reveal className="esthetic-hero__copy">
          <span className="hero-eyebrow">ESTÉTICA AVANÇADA</span>
          <h1>
            Realce sua beleza.
            <span>Eleve sua confiança.</span>
          </h1>
          <p>
            Tecnologia, segurança e cuidado personalizado para resultados naturais que realçam o que você tem de melhor.
          </p>

          <div className="hero-actions">
            <Button href="#contato" variant="brand" iconLeft={<Calendar size={16} />}>
              Agendar avaliação
            </Button>
            <Button href="#tratamentos" variant="tertiary">
              Ver tratamentos
            </Button>
          </div>
        </Reveal>

        <Reveal className="esthetic-hero__visual" delay={120}>
          <article className="esthetic-floating-card">
            <Sparkles size={18} />
            <p>Sua melhor versão, todos os dias.</p>
          </article>
        </Reveal>

        <div className="esthetic-hero__badges">
          {features.map((item) => (
            <article key={item.title}>
              <span>
                <Sparkles size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="esthetic-services" id="tratamentos">
        <Reveal className="esthetic-services__intro">
          <span className="hero-eyebrow">TRATAMENTOS</span>
          <h2>Soluções para realçar sua beleza com segurança</h2>
          <p>Procedimentos estéticos faciais e corporais personalizados para suas necessidades.</p>
          <a href="#contato" className="esthetic-outline-link">
            Ver todos os tratamentos <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="esthetic-services__grid">
          {treatments.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="esthetic-service-card">
                <div className={["esthetic-service-card__image", item.imageClass].join(" ")} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href="#contato" className="inline-link">
                    Saiba mais <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="esthetic-about" id="sobre">
        <Reveal className="esthetic-about__image" />

        <Reveal className="esthetic-about__copy" delay={110}>
          <span className="hero-eyebrow">SOBRE NÓS</span>
          <h2>Excelência que você sente em cada detalhe</h2>
          <p>
            Unimos ciência, tecnologia e um olhar humanizado para proporcionar uma experiência única e resultados que transformam.
          </p>

          <ul>
            <li>
              <CheckCircle size={16} /> Profissionais especializados
            </li>
            <li>
              <CheckCircle size={16} /> Ambiente seguro e acolhedor
            </li>
            <li>
              <CheckCircle size={16} /> Planos personalizados
            </li>
            <li>
              <CheckCircle size={16} /> Acompanhamento completo
            </li>
          </ul>

          <Button href="#contato" variant="tertiary" iconRight={<ArrowRight size={16} />}>
            Conheça nossa clínica
          </Button>
        </Reveal>
      </section>

      <section className="esthetic-results" id="resultados">
        <Reveal className="esthetic-results__head">
          <div>
            <span className="hero-eyebrow">RESULTADOS REAIS</span>
            <h2>Resultados que inspiram confiança</h2>
          </div>
          <a href="#contato" className="esthetic-outline-link">
            Ver mais resultados <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="esthetic-results__grid">
          {results.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="esthetic-result-card">
                <div className={["esthetic-result-card__image", item.imageClass].join(" ")}>
                  <span>ANTES</span>
                  <span>DEPOIS</span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="esthetic-cta" id="depoimentos">
        <Reveal className="esthetic-cta__content">
          <h2>Pronta para realçar sua melhor versão?</h2>
          <p>Agende sua avaliação e descubra o tratamento ideal para você.</p>
          <Button
            href="https://wa.me/5547988377462"
            variant="brand"
            iconLeft={<Calendar size={16} />}
            iconRight={<ArrowRight size={16} />}
            newTab
          >
            Agendar avaliação
          </Button>
        </Reveal>
      </section>

      <footer className="esthetic-footer" id="contato">
        <div className="esthetic-footer__brand">
          <div className="esthetic-footer__logo">
            <LuminaMark />
            <div>
              <strong>LUMINA</strong>
              <span>CLÍNICA DE ESTÉTICA</span>
            </div>
          </div>
          <p>
            Realçamos sua beleza.
            <br />
            Transformamos sua confiança.
          </p>
        </div>

        <div>
          <h3>NAVEGAÇÃO</h3>
          <a href="#inicio">Início</a>
          <a href="#tratamentos">Tratamentos</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#resultados">Resultados</a>
          <a href="#contato">Contato</a>
        </div>

        <div>
          <h3>TRATAMENTOS</h3>
          <a href="#tratamentos">Harmonização Facial</a>
          <a href="#tratamentos">Skin Booster</a>
          <a href="#tratamentos">Modelagem Corporal</a>
          <a href="#tratamentos">Depilação a Laser</a>
          <a href="#tratamentos">Outros tratamentos</a>
        </div>

        <div>
          <h3>CONTATO</h3>
          <a href="https://wa.me/5547988377462" target="_blank" rel="noreferrer noopener">
            <MessageCircle size={15} /> +55 47 98837-7462
          </a>
          <a href="mailto:contato@luminaclinica.com.br">contato@luminaclinica.com.br</a>
          <p>Rua das Flores, 123 - Sala 45<br />Jardins, São Paulo - SP</p>
          <div className="esthetic-footer__social">
            <a href="https://instagram.com/nexassites.cc" target="_blank" rel="noreferrer noopener" aria-label="Instagram">
              <InstagramIcon size={17} />
            </a>
            <a href="https://wa.me/5547988377462" target="_blank" rel="noreferrer noopener" aria-label="WhatsApp">
              <WhatsAppIcon size={17} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
