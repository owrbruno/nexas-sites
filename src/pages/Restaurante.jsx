import IndustryTemplatePage from "../components/IndustryTemplatePage";

const heroImage =
  "linear-gradient(90deg, rgba(255,247,236,0.9) 0%, rgba(255,247,236,0.48) 46%, rgba(255,247,236,0.12) 76%), url('https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1800&auto=format&fit=crop')";

const aboutImage =
  "linear-gradient(rgba(122,62,25,0.12), rgba(122,62,25,0.12)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop')";

export default function Restaurante() {
  return (
    <IndustryTemplatePage
      pageClass="industry-page--restaurant"
      theme="light"
      brand={{
        title: "Bistrô Áureo",
        subtitle: "Restaurante Contemporâneo",
      }}
      navItems={[
        { label: "Início", href: "#inicio" },
        { label: "Cardápio", href: "#servicos" },
        { label: "Sobre", href: "#sobre" },
        { label: "Reserva", href: "#contato" },
      ]}
      hero={{
        eyebrow: "GASTRONOMIA PREMIUM",
        title: "Uma experiência de restaurante pensada para encantar em cada detalhe.",
        description:
          "Cozinha autoral, ambiente sofisticado e atendimento acolhedor para transformar cada visita em uma experiência memorável.",
        image: heroImage,
        floating: {
          title: "Reservas exclusivas",
          text: "Mesas limitadas por período para manter o padrão premium.",
        },
        primaryButton: {
          label: "Reservar mesa",
          href: "https://wa.me/5547988377462",
          newTab: true,
        },
        secondaryButton: {
          label: "Ver cardápio",
          href: "#servicos",
        },
        highlights: [
          {
            kicker: "01",
            title: "Menu sazonal",
            text: "Pratos atualizados conforme ingredientes e estação do ano.",
          },
          {
            kicker: "02",
            title: "Drinks autorais",
            text: "Carta de coquetéis criada para harmonizar com o menu.",
          },
          {
            kicker: "03",
            title: "Ambiente elegante",
            text: "Iluminação e arquitetura pensadas para uma noite especial.",
          },
        ],
      }}
      services={{
        eyebrow: "CARDÁPIO",
        title: "Especialidades da casa",
        description:
          "Pratos, sobremesas e experiências pensadas para combinar sabor, apresentação e identidade do restaurante.",
        items: [
          { title: "Menu executivo", text: "Opção completa para almoços de negócios com agilidade e qualidade." },
          { title: "Pratos assinatura", text: "Receitas da casa com ingredientes selecionados e finalização refinada." },
          { title: "Carta de vinhos", text: "Rótulos nacionais e importados para harmonizar cada experiência." },
          { title: "Eventos privados", text: "Espaço e menu personalizados para encontros corporativos e comemorações." },
        ],
      }}
      about={{
        eyebrow: "NOSSO CONCEITO",
        title: "Cozinha contemporânea com hospitalidade de alto nível",
        description:
          "Unimos técnica, curadoria de ingredientes e atendimento próximo para criar uma jornada gastronômica completa.",
        image: aboutImage,
        bullets: [
          "Ingredientes frescos e fornecedores selecionados",
          "Equipe especializada em atendimento premium",
          "Ambiente versátil para jantares e eventos",
          "Padrão visual e sensorial consistente",
        ],
      }}
      cta={{
        title: "Reserve sua mesa e viva a experiência completa.",
        description: "Fale com nossa equipe e garanta seu horário com atendimento dedicado.",
        button: {
          label: "Fazer reserva",
          href: "https://wa.me/5547988377462",
        },
      }}
      footer={{
        brandTitle: "Bistrô Áureo",
        brandSubtitle: "Restaurante Contemporâneo",
        description: "Uma referência fictícia para apresentar projetos de restaurante com visual premium.",
        cta: {
          label: "Reservar agora",
          href: "https://wa.me/5547988377462",
          newTab: true,
        },
        columns: [
          {
            title: "Destaques",
            items: [
              { label: "Menu da casa" },
              { label: "Carta de vinhos" },
              { label: "Reservas" },
              { label: "Eventos privados" },
            ],
          },
          {
            title: "Contato",
            items: [
              { label: "(11) 95555-7777" },
              { label: "reserva@bistroaureo.com.br" },
              { label: "Rua Bela Vista, 210 - São Paulo" },
            ],
          },
        ],
      }}
    />
  );
}
