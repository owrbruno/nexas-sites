import {
  ArrowRight,
  Brain,
  Calendar,
  CheckCircle,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  User,
  Users,
} from "lucide-react";
import Button from "../components/Button";
import Header from "../components/Header";
import Reveal from "../components/Reveal";

const benefits = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Sigilo e ética",
    text: "Atendimento 100% confidencial",
  },
  {
    icon: <User size={28} />,
    title: "Psicólogos especializados",
    text: "Profissionais qualificados e experientes",
  },
  {
    icon: <LeafIcon />,
    title: "Abordagens modernas",
    text: "Terapias baseadas em evidências científicas",
  },
  {
    icon: <Heart size={30} />,
    title: "Atendimento humanizado",
    text: "Cuidado individual e acolhedor",
  },
];

const therapies = [
  {
    icon: <Brain size={44} />,
    title: "Terapia Cognitiva Comportamental",
    text: "Ajudamos você a identificar e transformar pensamentos e comportamentos.",
  },
  {
    icon: <LotusIcon />,
    title: "Terapia Psicodinâmica",
    text: "Compreensão profunda dos conflitos emocionais e padrões de relacionamento.",
  },
  {
    icon: <User size={44} />,
    title: "Terapia Humanista",
    text: "Foco no autoconhecimento e no desenvolvimento do seu potencial.",
  },
  {
    icon: <Users size={44} />,
    title: "Terapia de Casal",
    text: "Fortalecimento da relação, diálogo e construção de uma conexão saudável.",
  },
];

const testimonials = [
  {
    text: "A terapia me ajudou a entender meus sentimentos e a lidar melhor com os desafios do dia a dia. Hoje me sinto mais leve e confiante.",
    name: "Juliana S.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop",
  },
  {
    text: "Profissionais incríveis e um ambiente que transmite paz. Só tenho a agradecer por todo apoio e acolhimento.",
    name: "Carlos M.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop",
  },
  {
    text: "Minha experiência foi transformadora. Aprendi muito sobre mim e minhas relações. Recomendo de olhos fechados!",
    name: "Mariana T.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop",
  },
];

function LeafIcon() {
  return (
    <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" fill="none">
      <path d="M8 32C26 32 35 20 36 8 22 9 11 18 8 32Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 32c8-9 16-14 28-24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function LotusIcon() {
  return (
    <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" fill="none">
      <path d="M22 8c6 6 7 12 0 20-7-8-6-14 0-20Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 16c8 2 12 7 11 15-8-1-12-6-11-15Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M33 16c-8 2-12 7-11 15 8-1 12-6 11-15Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 31h28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BrainMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 54 54" className="mindcare-mark">
      <path d="M20 8c-5 0-9 4-9 9-4 1-7 5-7 10s3 9 7 10c0 5 4 9 9 9 4 0 7-3 7-7V15c0-4-3-7-7-7Z" />
      <path d="M34 8c5 0 9 4 9 9 4 1 7 5 7 10s-3 9-7 10c0 5-4 9-9 9-4 0-7-3-7-7V15c0-4 3-7 7-7Z" />
      <path d="M16 18c4 0 6 3 6 6M13 31c4 0 7 2 8 6M38 18c-4 0-6 3-6 6M41 31c-4 0-7 2-8 6" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="mindcare-stars" aria-label="5 estrelas">
      <Star size={13} />
      <Star size={13} />
      <Star size={13} />
      <Star size={13} />
      <Star size={13} />
    </span>
  );
}

export default function Psicologia() {
  return (
    <main className="page page--mindcare">
      <Header
        theme="sage"
        brandTitle="MINDCARE"
        brandSubtitle="Clínica de Psicologia"
        navItems={[
          { label: "Início", href: "#inicio" },
          { label: "Sobre nós", href: "#sobre" },
          { label: "Terapias", href: "#terapias" },
          { label: "Especialidades", href: "#especialidades" },
          { label: "Blog", href: "#depoimentos" },
          { label: "Contato", href: "#contato" },
        ]}
        cta={{
          label: "Agendar consulta",
          href: "#contato",
          variant: "brand",
          iconLeft: <Calendar size={15} />,
        }}
      />

      <section className="mindcare-hero" id="inicio">
        <Reveal className="mindcare-hero__copy">
          <span>CUIDAR DA MENTE É TRANSFORMAR A VIDA</span>
          <h1>
            Bem-estar emocional para uma vida mais <em>leve</em> e plena.
          </h1>
          <p>Acolhimento, escuta e estratégias personalizadas para você conquistar equilíbrio e qualidade de vida.</p>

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

        <Reveal className="mindcare-hero__visual" delay={110}>
          <article className="mindcare-floating-card">
            <strong>“</strong>
            <p>
              Você não precisa passar por tudo sozinho.
              <br />
              <br />
              Estamos aqui para te ajudar.
            </p>
          </article>
        </Reveal>

        <div className="mindcare-benefits">
          {benefits.map((item) => (
            <article key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mindcare-therapies" id="terapias">
        <Reveal className="mindcare-therapies__intro">
          <span>NOSSAS ABORDAGENS</span>
          <h2>Terapias para diferentes momentos da vida</h2>
          <p>Cada pessoa é única. Por isso, oferecemos diferentes abordagens terapêuticas para atender suas necessidades.</p>
          <a href="#contato">
            Conheça as terapias <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="mindcare-therapies__grid" id="especialidades">
          {therapies.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="mindcare-therapy-card">
                <span>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="#contato">
                  Saiba mais <ArrowRight size={15} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mindcare-about" id="sobre">
        <Reveal className="mindcare-about__copy">
          <span>SOBRE NÓS</span>
          <h2>Mais que uma clínica, um espaço de acolhimento</h2>
          <p>
            Nosso propósito é oferecer um ambiente seguro e acolhedor para que você se sinta à vontade para falar, ser
            ouvido e encontrar caminhos para uma vida mais leve.
          </p>

          <ul>
            <li>
              <CheckCircle size={16} /> Ambiente confortável e acolhedor
            </li>
            <li>
              <CheckCircle size={16} /> Profissionais qualificados e em constante atualização
            </li>
            <li>
              <CheckCircle size={16} /> Atendimento personalizado e ético
            </li>
            <li>
              <CheckCircle size={16} /> Foco no seu bem-estar e evolução pessoal
            </li>
          </ul>

          <Button href="#contato" variant="brand" iconRight={<ArrowRight size={16} />}>
            Conheça nossa clínica
          </Button>
        </Reveal>

        <Reveal className="mindcare-about__image" delay={100}>
          <div>
            <BrainMark />
            <strong>MINDCARE</strong>
            <span>CLÍNICA DE PSICOLOGIA</span>
          </div>
        </Reveal>
      </section>

      <section className="mindcare-testimonials" id="depoimentos">
        <Reveal>
          <span>O QUE DIZEM NOSSOS PACIENTES</span>
        </Reveal>

        <div className="mindcare-testimonials__grid">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 80}>
              <article className="mindcare-testimonial-card">
                <span>“</span>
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

        <div className="mindcare-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="mindcare-cta" id="contato">
        <div className="mindcare-cta__icon">
          <Calendar size={44} />
        </div>
        <div className="mindcare-cta__copy">
          <h2>Pronto para dar o primeiro passo?</h2>
          <p>Agende sua consulta e comece sua jornada em direção ao bem-estar emocional.</p>
        </div>
        <a className="mindcare-cta__button" href="https://wa.me/5547988377462" target="_blank" rel="noreferrer noopener">
          <Calendar size={16} /> Agendar consulta
        </a>
        <div className="mindcare-cta__contact">
          <p>
            <Phone size={18} /> (11) 99999-9999
          </p>
          <p>
            <Mail size={18} /> contato@mindcare.com.br
          </p>
          <p>
            <MapPin size={18} /> Rua das Flores, 123 - Sala 45<br />Vila Mariana, São Paulo - SP
          </p>
        </div>
      </section>
    </main>
  );
}
