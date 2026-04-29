import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Code2,
  Globe2,
  LayoutPanelTop,
  MessageCircle,
  MonitorSmartphone,
  Quote,
  Search,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo1.png";
import heroImage from "../assets/nexas1.png";
import aboutImage from "../assets/nexas2.png";
import LeadSection from "../components/LeadSection";
import PrivacyModal from "../components/PrivacyModal";
import PrismaticWave from "../components/PrismaticWave";
import Reveal from "../components/Reveal";
import TermsModal from "../components/TermsModal";

const services = [
  {
    icon: <Globe2 size={20} />,
    title: "Sites Institucionais",
    text: "Sites profissionais para apresentar sua empresa e gerar credibilidade.",
  },
  {
    icon: <Zap size={20} />,
    title: "Landing Pages",
    text: "Páginas estratégicas para campanhas que convertem visitantes em clientes.",
  },
  {
    icon: <ShoppingCart size={20} />,
    title: "Lojas Online",
    text: "E-commerces completos para você vender seus produtos todos os dias.",
  },
];

const portfolioProjects = [
  {
    id: "01",
    title: "Clínica de Estética",
    description: "Base premium para marcas de beleza e procedimentos estéticos.",
    to: "/clinica-estetica",
  },
  {
    id: "02",
    title: "Odontologia",
    description: "Modelo clínico moderno com autoridade e foco em agendamento.",
    to: "/odontologia",
  },
  {
    id: "03",
    title: "Comida Japonesa",
    description: "Direção visual sofisticada para restaurantes japoneses.",
    to: "/japones",
  },
  {
    id: "04",
    title: "Psicologia",
    description: "Estrutura acolhedora para terapeutas e institutos de psicologia.",
    to: "/psicologia",
  },
  {
    id: "05",
    title: "Restaurante",
    description: "Layout comercial para cardápio, reservas e atração de clientes.",
    to: "/restaurante",
  },
];

const benefits = [
  {
    icon: <MonitorSmartphone size={18} />,
    title: "Sites Responsivos",
    text: "Perfeito em qualquer dispositivo.",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "Rápido e Seguro",
    text: "Performance otimizada e proteção garantida.",
  },
  {
    icon: <Search size={18} />,
    title: "SEO Integrado",
    text: "Seu site pronto para aparecer no Google.",
  },
  {
    icon: <MessageCircle size={18} />,
    title: "Suporte Dedicado",
    text: "Atendimento próximo e humanizado.",
  },
];

const authorityMetrics = [
  {
    value: "+32",
    prefix: "+",
    target: 32,
    label: "sites entregues",
    text: "Projetos pensados para marcas que precisam vender melhor online.",
  },
  {
    value: "+120%",
    prefix: "+",
    target: 120,
    suffix: "%",
    label: "potencial de conversão",
    text: "Estrutura estratégica para transformar visitas em contatos reais.",
  },
  {
    value: "100%",
    target: 100,
    suffix: "%",
    label: "responsivo",
    text: "Experiência fluida no celular, tablet e desktop.",
  },
  {
    value: "SC, PR e SP",
    label: "atendimento regional",
    text: "Atendimento próximo para empresas que querem presença digital premium.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Briefing",
    text: "Entendemos seu negócio, público, oferta e objetivo comercial.",
  },
  {
    number: "02",
    title: "Design",
    text: "Criamos uma direção visual alinhada com a sua marca e seu mercado.",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    text: "Transformamos o layout em um site rápido, responsivo e funcional.",
  },
  {
    number: "04",
    title: "Entrega",
    text: "Publicamos o projeto e orientamos os próximos passos para usar o site.",
  },
];

const transformationCards = [
  {
    label: "Antes",
    title: "Site antigo, confuso e sem conversão",
    items: ["Visual sem impacto", "Informação espalhada", "Poucos contatos gerados"],
  },
  {
    label: "Depois",
    title: "Site moderno, rápido e pensado para vender",
    items: ["Layout premium", "Mensagem clara", "CTA estratégico para WhatsApp"],
  },
];

const lossWarnings = [
  "Seu concorrente já tem presença digital.",
  "Clientes pesquisam antes de comprar.",
  "Um site ruim ou inexistente faz seu negócio perder oportunidades.",
];

const testimonials = [
  {
    text: "Depois do site, passamos a receber clientes todos os dias.",
    author: "Empresa demonstrativa",
  },
  {
    text: "A nova presença digital trouxe mais autoridade para a marca.",
    author: "Marca demonstrativa",
  },
  {
    text: "Agora temos um site que realmente representa nosso negócio.",
    author: "Projeto demonstrativo",
  },
];

const audienceItems = [
  "Quer mais clientes todos os dias",
  "Está cansado de depender só de indicação",
  "Sabe que precisa crescer online",
  "Quer uma presença digital profissional",
];

const gainItems = [
  "Mais contatos no WhatsApp",
  "Mais autoridade no seu nicho",
  "Mais vendas todos os meses",
  "Um negócio mais profissional",
];

const avoidItems = [
  "Perder clientes para concorrentes",
  "Parecer amador no digital",
  "Depender apenas das redes sociais",
  "Deixar dinheiro na mesa",
];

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

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.14 6.42 2.14 11.86c0 1.74.46 3.43 1.34 4.92L2 22l5.36-1.4a9.9 9.9 0 0 0 4.68 1.18h.01c5.46 0 9.9-4.42 9.9-9.86C21.95 6.44 17.51 2 12.04 2Zm0 18.09h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.18.83.85-3.09-.2-.32a8.12 8.12 0 0 1-1.25-4.33c0-4.51 3.71-8.18 8.27-8.18 2.21 0 4.29.85 5.85 2.4a8.11 8.11 0 0 1 2.43 5.84c0 4.5-3.71 8.17-8.28 8.17Zm4.54-6.12c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.57.12-.17.25-.65.8-.8.96-.15.17-.3.18-.55.06-.25-.12-1.06-.39-2.02-1.24a7.54 7.54 0 0 1-1.4-1.73c-.15-.25-.02-.38.11-.5.12-.12.25-.3.38-.45.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.36-.78-1.86-.21-.5-.42-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.78 2.7 4.31 3.79.6.26 1.07.41 1.44.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const [monthlyVisitors, setMonthlyVisitors] = useState(1000);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [canCloseTerms, setCanCloseTerms] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [animatedMetrics, setAnimatedMetrics] = useState(() =>
    authorityMetrics.map((item) => (item.target ? 0 : item.value)),
  );
  const estimatedContacts = Math.max(0, Math.round(Number(monthlyVisitors || 0) * 0.03));
  const estimatedRevenue = estimatedContacts * 300;
  const formattedRevenue = estimatedRevenue.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

  useEffect(() => {
    if (localStorage.getItem("nexas_terms_accepted") !== "true") {
      setIsTermsOpen(true);
      setCanCloseTerms(false);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nxs-modal-open", isTermsOpen || isPrivacyOpen);

    return () => {
      document.body.classList.remove("nxs-modal-open");
    };
  }, [isTermsOpen, isPrivacyOpen]);

  const acceptTerms = () => {
    localStorage.setItem("nexas_terms_accepted", "true");
    setIsTermsOpen(false);
    setCanCloseTerms(false);
  };

  const openTermsFromFooter = (event) => {
    event?.preventDefault();
    setCanCloseTerms(true);
    setIsTermsOpen(true);
  };

  const openPrivacyFromFooter = (event) => {
    event?.preventDefault();
    setIsPrivacyOpen(true);
  };

  const closeTerms = () => {
    if (canCloseTerms) {
      setIsTermsOpen(false);
    }
  };

  const closePrivacy = () => {
    setIsPrivacyOpen(false);
  };

  useEffect(() => {
    const root = document.querySelector(".nxs-home");

    if (!root) {
      return undefined;
    }

    const revealItems = root.querySelectorAll(
      [
        ".nxs-section",
        ".nxs-authority-card",
        ".nxs-service-card",
        ".nxs-project-card",
        ".nxs-process-card",
        ".nxs-transform-card",
        ".nxs-testimonial-card",
        ".nxs-loss__list article",
        ".nxs-benefit-item",
        ".nxs-section__head",
      ].join(", "),
    );

    revealItems.forEach((item) => item.classList.add("nxs-scroll-reveal"));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const target = document.querySelector(".nxs-authority");

    if (!target) {
      return undefined;
    }

    let animationFrame;
    let hasAnimated = false;

    const animateNumbers = () => {
      const duration = 1100;
      const startedAt = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setAnimatedMetrics(
          authorityMetrics.map((item) => (item.target ? Math.round(item.target * eased) : item.value)),
        );

        if (progress < 1) {
          animationFrame = requestAnimationFrame(tick);
        }
      };

      animationFrame = requestAnimationFrame(tick);
    };

    const numberObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          animateNumbers();
          numberObserver.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    numberObserver.observe(target);

    return () => {
      numberObserver.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <main className="page page--home nxs-home" id="inicio">
      <Reveal className="nxs-home__headline">
        <PrismaticWave />
        <img src={logo} alt="Nexas Sites" className="nxs-home__logo" />
        <h1>
          Sites modernos{" "}
          <span>que vendem.</span>
        </h1>
      </Reveal>

      <div className="nxs-browser">
        <div className="nxs-browser__topbar">
          <div className="nxs-browser__dots" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="nxs-browser__address" aria-hidden="true"></div>

          <div className="nxs-browser__mini-actions" aria-hidden="true">
            <LayoutPanelTop size={14} />
            <Code2 size={14} />
          </div>
        </div>

        <div className="nxs-browser__inner">
          <header className="nxs-nav">
            <img src={logo} alt="Nexas" className="nxs-nav__logo" />

            <nav className="nxs-nav__links">
              <a href="#inicio">Início</a>
              <a href="#servicos">Serviços</a>
              <a href="#portfolio">Portfólio</a>
              <a href="#sobre">Sobre</a>
              <a href="#contato">Contato</a>
            </nav>

            <a className="nxs-btn nxs-btn--primary" href="#contato">
              Criar meu site agora
            </a>
          </header>

          <section className="nxs-hero">
            <div className="nxs-hero__copy">
              <span className="nxs-badge">
                <Code2 size={14} /> Desenvolvimento de Sites
              </span>

              <h2>
                Seu negócio
                <br />
                merece estar
                <br />
                em <span>outro nível.</span>
              </h2>

              <p>
                Criamos sites modernos, rápidos e estratégicos para atrair mais clientes e aumentar seus resultados.
              </p>

              <div className="nxs-hero__actions">
                <a className="nxs-btn nxs-btn--primary" href="#contato">
                  Quero um site que venda
                </a>
                <a className="nxs-btn nxs-btn--ghost" href="#portfolio">
                  Ver exemplos reais
                </a>
              </div>
            </div>

            <div className="nxs-hero__visual">
              <img src={heroImage} alt="Preview de site Nexas" />
            </div>
          </section>

          <section className="nxs-authority" aria-label="Prova e autoridade">
            {authorityMetrics.map((item) => (
              <article key={item.label} className="nxs-authority-card">
                <strong>
                  {item.target
                    ? `${item.prefix || ""}${animatedMetrics[authorityMetrics.indexOf(item)]}${item.suffix || ""}`
                    : item.value}
                </strong>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </section>

          <section className="nxs-section nxs-loss">
            <div className="nxs-loss__copy">
              <span>
                <AlertTriangle size={15} /> OPORTUNIDADE PERDIDA
              </span>
              <h3>Você está perdendo clientes?</h3>
              <p>
                Enquanto sua marca não aparece bem online, o cliente compara opções, pesquisa referências e escolhe quem passa mais confiança.
              </p>
              <a className="nxs-btn nxs-btn--primary" href="#contato">
                Quero parar de perder clientes
              </a>
            </div>

            <div className="nxs-loss__list">
              {lossWarnings.map((item) => (
                <article key={item}>
                  <AlertTriangle size={17} />
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="nxs-section nxs-fit">
            <div className="nxs-fit__head">
              <span>DECISÃO ESTRATÉGICA</span>
              <h3>Para negócios que querem vender mais</h3>
              <p>Mais clareza, mais autoridade e menos oportunidades perdidas.</p>
            </div>

            <div className="nxs-fit__grid">
              <article className="nxs-fit-card">
                <span>Para quem é</span>
                <ul>
                  {audienceItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="nxs-fit-card">
                <span>O que você ganha</span>
                <ul>
                  {gainItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="nxs-fit-card nxs-fit-card--avoid">
                <span>O que você evita</span>
                <ul>
                  {avoidItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section className="nxs-section nxs-services" id="servicos">
            <div className="nxs-section__head">
              <div>
                <span>SERVIÇOS</span>
                <h3>Soluções completas para o seu negócio</h3>
              </div>

              <p>
                Do site institucional à loja online, criamos a solução ideal para você alcançar melhores resultados.
              </p>
            </div>

            <div className="nxs-services__grid">
              {services.map((item) => (
                <article key={item.title} className="nxs-service-card">
                  <div className="nxs-service-card__icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                  <a href="#contato">
                    Entender como funciona <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="nxs-section nxs-micro-copy">
            <p>
              Você foca no seu negócio.
              <br />
              <strong>Nós cuidamos do seu site.</strong>
            </p>
          </section>

          <section className="nxs-section nxs-process">
            <div className="nxs-section__head">
              <div>
                <span>COMO FUNCIONA</span>
                <h3>Um processo simples para tirar seu site do papel</h3>
              </div>

              <p>
                Você acompanha cada etapa com clareza, do primeiro briefing até a entrega do site pronto para receber clientes.
              </p>
            </div>

            <div className="nxs-process__grid">
              {processSteps.map((step) => (
                <article key={step.number} className="nxs-process-card">
                  <small>{step.number}</small>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="nxs-section nxs-objection">
            <p>
              Não precisa entender de tecnologia.
              <br />
              <strong>Nós cuidamos de tudo para você.</strong>
            </p>
            <span>Mesmo que você nunca tenha tido um site antes.</span>
          </section>

          <section className="nxs-section nxs-portfolio" id="portfolio">
            <div className="nxs-section__head">
              <div>
                <span>PORTFÓLIO</span>
                <h3>Conheça nossos modelos que mais vendem</h3>
              </div>

              <p>
                Esses modelos podem ser readaptados para o seu próprio negócio.
              </p>
            </div>

            <div className="nxs-portfolio__grid">
              {portfolioProjects.map((project) => (
                <Link key={project.id} to={project.to} className="nxs-project-card">
                  <small>{project.id}</small>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <span>
                    Ver site fictício <ArrowRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="nxs-section nxs-before-after">
            <div className="nxs-section__head">
              <div>
                <span>ANTES E DEPOIS</span>
                <h3>A diferença entre apenas existir online e vender com estratégia</h3>
              </div>

              <p>
                Um site bem construído organiza a mensagem, valoriza a marca e facilita a decisão de compra do cliente.
              </p>
            </div>

            <div className="nxs-before-after__grid">
              {transformationCards.map((card) => (
                <article key={card.label} className="nxs-transform-card">
                  <small>{card.label}</small>
                  <h4>{card.title}</h4>
                  <ul>
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="nxs-section nxs-simulator">
            <div className="nxs-simulator__panel">
              <div className="nxs-simulator__copy">
                <span>
                  <Calculator size={15} /> SIMULADOR
                </span>
                <h3>Veja quanto seu negócio pode crescer</h3>
                <p>
                  Simule uma estimativa simples de contatos que um site bem estruturado pode gerar a partir dos visitantes mensais.
                </p>
              </div>

              <div className="nxs-simulator__control">
                <label htmlFor="monthly-visitors">Visitantes por mês</label>
                <input
                  id="monthly-visitors"
                  type="number"
                  min="0"
                  step="100"
                  value={monthlyVisitors}
                  onChange={(event) => setMonthlyVisitors(event.target.value)}
                />
              </div>

              <div className="nxs-simulator__result">
                <TrendingUp size={24} />
                <strong>{estimatedContacts}</strong>
                <span>contatos estimados por mês</span>
                <p>Isso pode representar até {formattedRevenue}/mês.</p>
              </div>
            </div>
          </section>

          <section className="nxs-section nxs-about" id="sobre">
            <div className="nxs-about__copy">
              <span>SOBRE</span>
              <h3>Design, estratégia e tecnologia a seu favor.</h3>
              <p>
                Transformamos ideias em experiências digitais que geram resultados reais. Cada projeto é pensado para destacar sua marca e conectar você ao seu cliente ideal.
              </p>
              <a className="nxs-btn nxs-btn--primary" href="#contato">
                Falar com a Nexas
              </a>
            </div>

            <div className="nxs-about__image">
              <img src={aboutImage} alt="Estação de trabalho com código" loading="lazy" />
            </div>
          </section>

          <section className="nxs-benefits" id="contato">
            {benefits.map((item) => (
              <article key={item.title} className="nxs-benefit-item">
                {item.icon}
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </section>

          <section className="nxs-section nxs-testimonials">
            <div className="nxs-section__head">
              <div>
                <span>PROVA SOCIAL</span>
                <h3>O que um site melhor pode gerar para o seu negócio</h3>
              </div>

              <p>
                Depoimentos demonstrativos para representar resultados que uma presença digital mais profissional pode buscar.
              </p>
            </div>

            <div className="nxs-testimonials__grid">
              {testimonials.map((item) => (
                <article key={item.text} className="nxs-testimonial-card">
                  <Quote size={22} />
                  <p>{item.text}</p>
                  <strong>{item.author}</strong>
                </article>
              ))}
            </div>
          </section>

          <section className="nxs-section nxs-urgency">
            <div>
              <span>AGENDA</span>
              <h3>Vagas limitadas para novos projetos este mês</h3>
              <p>Para manter qualidade no atendimento, a Nexas trabalha com poucos projetos simultâneos.</p>
            </div>
            <a className="nxs-btn nxs-btn--primary" href="#contato">
              Falar com a Nexas
            </a>
          </section>

          <section className="nxs-section nxs-decision-strip">
            <p>
              Sem complicação.
              <br />
              Sem burocracia.
              <br />
              <strong>Seu site pronto em poucos dias.</strong>
            </p>
          </section>

          <section className="nxs-section nxs-final-cta">
            <div>
              <span>PRÓXIMO PASSO</span>
              <h3>Seu site atual está te fazendo perder dinheiro?</h3>
              <p>Vamos criar uma presença digital mais clara, rápida e preparada para transformar visitantes em clientes. Seu site pode estar pronto em poucos dias.</p>
            </div>
            <a
              className="nxs-btn nxs-btn--primary"
              href="https://wa.me/5547988377462"
              target="_blank"
              rel="noreferrer noopener"
            >
              Quero um site que venda <ArrowRight size={16} />
            </a>
          </section>
        </div>
      </div>

      <LeadSection onOpenTerms={openTermsFromFooter} onOpenPrivacy={openPrivacyFromFooter} />

      <footer className="nxs-main-footer">
        <div className="nxs-footer-cta">
          <div>
            <h3>Pronto para ter um site que vende?</h3>
            <p>Sites profissionais focados em resultados reais.</p>
          </div>
          <a className="nxs-btn nxs-btn--primary" href="#contato">
            Falar com a Nexas
          </a>
        </div>

        <div className="nxs-footer-trust" aria-label="Diferenciais de confiança">
          <span>Atendimento direto</span>
          <span>Projeto personalizado</span>
          <span>Entrega rápida</span>
        </div>

        <nav className="nxs-footer-nav" aria-label="Links do rodapé">
          <a href="#inicio">Home</a>
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
          <a href="#politica-de-privacidade" onClick={openPrivacyFromFooter}>
            Política de Privacidade
          </a>
          <a href="#termos-de-uso" onClick={openTermsFromFooter}>
            Termos de Uso
          </a>
        </nav>

        <address>
          Joinville, Santa Catarina, Brasil
          <span>Atendimento em todo o Brasil</span>
        </address>

        <div className="nxs-footer-social-wrap">
          <span>Acompanhe nosso trabalho</span>
          <div className="nxs-footer-social">
            <a
              href="https://instagram.com/nexassites.cc"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram da Nexas Sites"
              title="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://wa.me/5547988377462"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp da Nexas Sites"
              title="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <p>© {year} Nexas Sites. Todos os direitos reservados. Nexas Sites — presença digital que gera resultados.</p>
      </footer>

      <a
        className="nxs-whatsapp-float"
        href="https://wa.me/5547988377462"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Falar com a Nexas pelo WhatsApp"
      >
        <WhatsAppIcon size={25} />
      </a>

      <TermsModal
        isOpen={isTermsOpen}
        canClose={canCloseTerms}
        onAccept={acceptTerms}
        onClose={closeTerms}
      />
      <PrivacyModal isOpen={isPrivacyOpen} onClose={closePrivacy} />
    </main>
  );
}
