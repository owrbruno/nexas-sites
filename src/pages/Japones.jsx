import {
  ArrowRight,
  BriefcaseBusiness,
  ChefHat,
  Clock,
  Fish,
  Heart,
  Leaf,
  ShoppingBag,
  Star,
  Users,
} from "lucide-react";
import Button from "../components/Button";
import Header from "../components/Header";
import Reveal from "../components/Reveal";

const features = [
  {
    icon: <Fish size={34} />,
    title: "INGREDIENTES PREMIUM",
    text: "Selecionamos os melhores ingredientes todos os dias.",
  },
  {
    icon: <ChefHat size={34} />,
    title: "CHEFS ESPECIALIZADOS",
    text: "Profissionais experientes na culinária japonesa.",
  },
  {
    icon: <Leaf size={34} />,
    title: "PREPARO ARTESANAL",
    text: "Técnicas tradicionais para manter o sabor autêntico.",
  },
  {
    icon: <Heart size={34} />,
    title: "EXPERIÊNCIA COMPLETA",
    text: "Ambiente acolhedor para momentos especiais.",
  },
];

const menuItems = [
  {
    title: "SUSHIS",
    text: "Clássicos e Especiais",
    image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "SASHIMIS",
    text: "Frescor e Qualidade",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "TEMAKIS",
    text: "Tradicionais e Especiais",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "PRATOS QUENTES",
    text: "Sabor e Conforto",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "COMBOS",
    text: "Perfeitos para Compartilhar",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=900&auto=format&fit=crop",
  },
];

function YugenMark() {
  return (
    <span className="yugen-mark" aria-hidden="true">
      <span>粋</span>
      <span>禅</span>
    </span>
  );
}

export default function Japones() {
  return (
    <main className="page page--japanese-yugen">
      <Header
        theme="dark"
        brandTitle="YŪGEN"
        brandSubtitle="Cozinha Japonesa"
        navItems={[
          { label: "INÍCIO", href: "#inicio" },
          { label: "SOBRE", href: "#sobre" },
          { label: "CARDÁPIO", href: "#cardapio" },
          { label: "COMBOS", href: "#combos" },
          { label: "GALERIA", href: "#galeria" },
          { label: "CONTATO", href: "#contato" },
        ]}
        cta={{
          label: "FAÇA SEU PEDIDO",
          href: "#contato",
          variant: "brand",
          iconLeft: <BriefcaseBusiness size={15} />,
        }}
      />

      <section className="yugen-hero" id="inicio">
        <Reveal className="yugen-hero__copy">
          <h1>
            SABORES QUE
            <br />
            ENCANTAM
          </h1>
          <span>EXPERIÊNCIA QUE FICA</span>
          <p>
            Culinária japonesa autêntica com ingredientes selecionados e técnicas tradicionais para proporcionar momentos
            inesquecíveis.
          </p>

          <div className="hero-actions">
            <Button href="#contato" variant="brand" iconLeft={<ShoppingBag size={16} />}>
              FAÇA SEU PEDIDO
            </Button>
            <Button href="#cardapio" variant="secondary">
              VER CARDÁPIO
            </Button>
          </div>

          <div className="yugen-open">
            <Clock size={26} />
            <div>
              <strong>Aberto todos os dias</strong>
              <span>11h30 às 23h30</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="yugen-hero__visual" delay={120}>
          <span>美味しい食べ物</span>
        </Reveal>

        <div className="yugen-features">
          {features.map((item) => (
            <article key={item.title}>
              <span>{item.icon}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="yugen-menu" id="cardapio">
        <Reveal className="yugen-section-head">
          <div>
            <span>CARDÁPIO</span>
            <h2>UMA SELEÇÃO ESPECIAL PARA VOCÊ</h2>
          </div>
          <a href="#combos">
            VER CARDÁPIO COMPLETO <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="yugen-menu__grid">
          {menuItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="yugen-menu-card">
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href="#contato" aria-label={`Pedir ${item.title}`}>
                    <ArrowRight size={18} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="yugen-about" id="sobre">
        <Reveal className="yugen-about__image" id="galeria" />

        <Reveal className="yugen-about__copy" delay={110}>
          <span>SOBRE NÓS</span>
          <h2>TRADIÇÃO, QUALIDADE E PAIXÃO PELA CULINÁRIA</h2>
          <p>
            No Yūgen, cada prato é preparado com respeito à tradição japonesa e um toque de criatividade. Nosso objetivo é
            oferecer uma experiência completa, unindo sabor, apresentação e atendimento de excelência.
          </p>

          <div className="yugen-stats">
            <article>
              <Clock size={30} />
              <strong>+5 ANOS</strong>
              <span>de experiência</span>
            </article>
            <article>
              <Star size={30} />
              <strong>4.9/5</strong>
              <span>avaliação média</span>
            </article>
            <article>
              <Users size={30} />
              <strong>+10K</strong>
              <span>clientes satisfeitos</span>
            </article>
          </div>
        </Reveal>
      </section>

      <section className="yugen-order" id="combos">
        <div className="yugen-order__content">
          <span>
            <ShoppingBag size={42} />
          </span>
          <div>
            <h2>PEÇA COM FACILIDADE</h2>
            <p>Delivery rápido e seguro para você aproveitar onde estiver.</p>
          </div>
        </div>

        <div className="yugen-order__actions" id="contato">
          <a href="https://wa.me/5547988377462" target="_blank" rel="noreferrer noopener">
            FAÇA SEU PEDIDO AGORA <ArrowRight size={18} />
          </a>
          <div>
            <strong>ifood</strong>
            <strong>Rappi</strong>
            <strong>Uber<br />Eats</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
