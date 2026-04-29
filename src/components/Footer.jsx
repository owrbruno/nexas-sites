import { Link } from "react-router-dom";
import Button from "./Button";

function FooterLink({ item }) {
  if (item.to) {
    return (
      <Link className="footer__link" to={item.to}>
        {item.label}
      </Link>
    );
  }

  if (item.href) {
    if (item.href.startsWith("/")) {
      return (
        <Link className="footer__link" to={item.href}>
          {item.label}
        </Link>
      );
    }

    return (
      <a
        className="footer__link"
        href={item.href}
        target={item.newTab ? "_blank" : undefined}
        rel={item.newTab ? "noreferrer noopener" : undefined}
      >
        {item.label}
      </a>
    );
  }

  return <span className="footer__text">{item.label}</span>;
}

export default function Footer({
  theme = "dark",
  className = "",
  brandTitle,
  brandSubtitle,
  description,
  cta,
  columns = [],
  legalText,
}) {
  const year = new Date().getFullYear();

  const classes = ["footer", `footer--${theme}`, className].filter(Boolean).join(" ");

  return (
    <footer className={classes}>
      <div className="footer__container">
        <div className="footer__brand">
          <h3>{brandTitle}</h3>
          {brandSubtitle ? <span>{brandSubtitle}</span> : null}
          {description ? <p>{description}</p> : null}
          {cta ? (
            <Button
              href={cta.href}
              to={cta.to}
              variant={cta.variant || "primary"}
              size="sm"
              newTab={cta.newTab}
            >
              {cta.label}
            </Button>
          ) : null}
        </div>

        <div className="footer__columns">
          {columns.map((column) => (
            <div key={column.title} className="footer__column">
              <h4>{column.title}</h4>
              <div className="footer__links">
                {column.items.map((item) => (
                  <FooterLink key={`${column.title}-${item.label}`} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__legal">
        <p>{legalText || `© ${year} ${brandTitle}. Todos os direitos reservados.`}</p>
      </div>
    </footer>
  );
}
