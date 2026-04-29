import { ArrowRight, Calendar, CheckCircle } from "lucide-react";
import Button from "./Button";
import Footer from "./Footer";
import Header from "./Header";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function IndustryTemplatePage({
  pageClass,
  theme,
  brand,
  navItems,
  hero,
  services,
  about,
  cta,
  footer,
}) {
  return (
    <main className={["page", "industry-page", pageClass].filter(Boolean).join(" ")}>
      <Header
        theme={theme}
        brandTitle={brand.title}
        brandSubtitle={brand.subtitle}
        navItems={navItems}
        cta={{ label: hero.primaryButton.label, href: "#contato" }}
      />

      <section className="industry-hero" id="inicio">
        <Reveal className="industry-hero__copy">
          <span className="hero-eyebrow">{hero.eyebrow}</span>
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>

          <div className="hero-actions">
            <Button
              href={hero.primaryButton.href}
              newTab={hero.primaryButton.newTab}
              variant="primary"
              iconLeft={<Calendar size={16} />}
              iconRight={<ArrowRight size={16} />}
            >
              {hero.primaryButton.label}
            </Button>
            <Button href={hero.secondaryButton.href} variant="secondary">
              {hero.secondaryButton.label}
            </Button>
          </div>

          <div className="industry-hero__highlights">
            {hero.highlights.map((item) => (
              <div key={item.title} className="hero-highlight">
                <span>{item.kicker}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="industry-hero__visual" delay={130}>
          <div className="industry-hero__image" style={{ backgroundImage: hero.image }} />
          <div className="industry-floating-card">
            <strong>{hero.floating.title}</strong>
            <p>{hero.floating.text}</p>
          </div>
        </Reveal>
      </section>

      <section className="industry-services" id="servicos">
        <Reveal>
          <SectionTitle
            eyebrow={services.eyebrow}
            title={services.title}
            description={services.description}
            align="center"
          />
        </Reveal>

        <div className="industry-grid">
          {services.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="industry-card">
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

      <section className="industry-about" id="sobre">
        <Reveal className="industry-about__image" style={{ backgroundImage: about.image }} />

        <Reveal className="industry-about__copy" delay={100}>
          <span className="hero-eyebrow">{about.eyebrow}</span>
          <h2>{about.title}</h2>
          <p>{about.description}</p>
          <ul>
            {about.bullets.map((item) => (
              <li key={item}>
                <CheckCircle size={16} /> {item}
              </li>
            ))}
          </ul>
          <Button href="#contato" variant="tertiary" iconRight={<ArrowRight size={16} />}>
            Falar com a equipe
          </Button>
        </Reveal>
      </section>

      <section className="industry-cta" id="contato">
        <Reveal className="industry-cta__content">
          <span className="hero-eyebrow">ATENDIMENTO RÁPIDO</span>
          <h2>{cta.title}</h2>
          <p>{cta.description}</p>
          <Button
            href={cta.button.href}
            variant="primary"
            iconLeft={<Calendar size={16} />}
            newTab
          >
            {cta.button.label}
          </Button>
        </Reveal>
      </section>

      <Footer
        theme={theme}
        brandTitle={footer.brandTitle}
        brandSubtitle={footer.brandSubtitle}
        description={footer.description}
        columns={footer.columns}
        cta={footer.cta}
      />
    </main>
  );
}
