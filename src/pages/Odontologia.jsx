import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smile,
  Star,
} from "lucide-react";
import Button from "../components/Button";
import Header from "../components/Header";
import Reveal from "../components/Reveal";

const treatments = [
  {
    icon: <Smile size={25} />,
    title: "Implantes",
    text: "Recupere a estética e a função mastigatória com segurança.",
  },
  {
    icon: <Star size={25} />,
    title: "Clareamento",
    text: "Um sorriso mais branco e confiante com resultados incríveis.",
  },
  {
    icon: <ShieldCheck size={25} />,
    title: "Aparelhos",
    text: "Alinhe seu sorriso com tecnologia moderna e conforto.",
  },
  {
    icon: <Smile size={25} />,
    title: "Lentes de Contato",
    text: "Transforme seu sorriso com naturalidade e excelência.",
  },
];

const benefits = [
  {
    icon: <Smile size={24} />,
    title: "Tecnologia",
    text: "Equipamentos de última geração",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Segurança",
    text: "Protocolos rigorosos e ambiente seguro",
  },
  {
    icon: <MessageCircle size={24} />,
    title: "Conforto",
    text: "Atendimento humanizado e personalizado",
  },
];

const testimonials = [
  {
    text: "Atendimento impecável e resultados incríveis! Hoje sorrio com muito mais confiança.",
    name: "Juliana M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop",
  },
  {
    text: "Profissionais excelentes e um ambiente maravilhoso. Super recomendo!",
    name: "Carlos A.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop",
  },
  {
    text: "Fiz meu tratamento de implante e foi a melhor decisão. Resultado perfeito!",
    name: "Mariana T.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop",
  },
];

function ToothLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 52" className="dental-logo-mark">
      <path d="M24 13c-5-8-16-9-20 0-4 10 4 19 7 27 2 6 6 8 8 1l2-8c1-4 5-4 6 0l2 8c2 7 6 5 8-1 3-8 11-17 7-27-4-9-15-8-20 0Z" />
      <path d="M14 9c4 1 7 3 10 4 3-1 6-3 10-4" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="dental-stars" aria-label="5 estrelas">
      <Star size={13} />
      <Star size={13} />
      <Star size={13} />
      <Star size={13} />
      <Star size={13} />
    </span>
  );
}

export default function Odontologia() {
  return (
    <main className="page page--dental-premium">
      <Header
        theme="light"
        brandTitle="SORRISO PREMIUM"
        brandSubtitle="Odontologia"
        navItems={[
          { label: "Início", href: "#inicio" },
          { label: "Sobre nós", href: "#sobre" },
          { label: "Tratamentos", href: "#tratamentos" },
          { label: "Estrutura", href: "#estrutura" },
          { label: "Depoimentos", href: "#depoimentos" },
          { label: "Contato", href: "#contato" },
        ]}
        cta={{
          label: "Agendar consulta",
          href: "#contato",
          variant: "brand",
          iconLeft: <Calendar size={15} />,
        }}
      />

      <section className="dental-hero" id="inicio">
        <Reveal className="dental-hero__copy">
          <span className="dental-eyebrow">ODONTOLOGIA PREMIUM</span>
          <h1>
            Cuidar do seu sorriso
            <span>transforma vidas.</span>
          </h1>
          <p>Odontologia de excelência com tecnologia, conforto e segurança que você merece.</p>

          <div className="hero-actions">
            <Button href="#contato" variant="brand" iconLeft={<Calendar size={16} />}>
              Agendar consulta
            </Button>
            <Button
              href="https://wa.me/5547988377462"
              variant="tertiary"
              iconLeft={<MessageCircle size={16} />}
              newTab
            >
              Falar no WhatsApp
            </Button>
          </div>
        </Reveal>

        <Reveal className="dental-hero__visual" delay={120}>
          <div className="dental-rating-card">
            <strong>Avaliação 5.0</strong>
            <Stars />
            <span>+500 sorrisos</span>
          </div>
        </Reveal>

        <div className="dental-hero__benefits">
          {benefits.map((item) => (
            <article key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dental-treatments" id="tratamentos">
        <Reveal className="dental-treatments__intro">
          <span className="dental-eyebrow">TRATAMENTOS</span>
          <h2>Soluções completas para o seu sorriso</h2>
          <p>Do tratamento preventivo aos procedimentos mais avançados, você encontra tudo em um só lugar.</p>
          <a href="#contato" className="dental-outline-link">
            Ver todos os tratamentos <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="dental-treatments__grid">
          {treatments.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="dental-treatment-card">
                <span>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="#contato" className="inline-link">
                  Saiba mais <ArrowRight size={15} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="dental-about" id="sobre">
        <Reveal className="dental-about__copy">
          <span className="dental-eyebrow">SOBRE NÓS</span>
          <h2>Excelência que você pode confiar</h2>
          <p>
            Unimos experiência, tecnologia e um atendimento humanizado para entregar resultados que vão muito além da estética:
            devolvemos autoestima e qualidade de vida.
          </p>

          <ul>
            <li>
              <CheckCircle size={16} /> Equipe altamente qualificada
            </li>
            <li>
              <CheckCircle size={16} /> Ambiente moderno e acolhedor
            </li>
            <li>
              <CheckCircle size={16} /> Planos de tratamento personalizados
            </li>
          </ul>

          <Button href="#contato" variant="tertiary" iconRight={<ArrowRight size={16} />}>
            Conheça nossa clínica
          </Button>
        </Reveal>

        <Reveal className="dental-about__image" id="estrutura" delay={100}>
          <div className="dental-about__logo">
            <ToothLogo />
            <strong>SORRISO<br />PREMIUM</strong>
            <span>ODONTOLOGIA</span>
          </div>
        </Reveal>
      </section>

      <section className="dental-testimonials" id="depoimentos">
        <Reveal>
          <h2>Quem confia, recomenda</h2>
        </Reveal>

        <div className="dental-testimonials__grid">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 80}>
              <article className="dental-testimonial-card">
                <span className="dental-quote">“</span>
                <p>{item.text}</p>
                <div>
                  <img src={item.avatar} alt="" />
                  <strong>{item.name}</strong>
                  <Stars />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="dental-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="dental-contact-bar" id="contato">
        <article>
          <MapPin size={26} />
          <div>
            <h3>Endereço</h3>
            <p>Rua das Flores, 123 - Sala 45<br />Centro, São Paulo - SP</p>
          </div>
        </article>
        <article>
          <Phone size={26} />
          <div>
            <h3>Telefone</h3>
            <p>(11) 99999-9999<br />(11) 3333-3333</p>
          </div>
        </article>
        <article>
          <Mail size={26} />
          <div>
            <h3>E-mail</h3>
            <p>contato@sorrisopremium.com.br</p>
          </div>
        </article>
        <article>
          <Clock size={26} />
          <div>
            <h3>Horário de atendimento</h3>
            <p>Seg - Sex: 8h às 19h<br />Sáb: 8h às 13h</p>
          </div>
        </article>
      </section>
    </main>
  );
}
