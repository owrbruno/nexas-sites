import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "./Button";

function HeaderItem({ item, onNavigate }) {
  if (item.to) {
    return (
      <NavLink
        to={item.to}
        className={({ isActive }) =>
          ["header__link", isActive ? "is-active" : ""].filter(Boolean).join(" ")
        }
        onClick={onNavigate}
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <a className="header__link" href={item.href} onClick={onNavigate}>
      {item.label}
    </a>
  );
}

export default function Header({
  brandTitle,
  brandSubtitle,
  brandTo = "/",
  logoSrc,
  navItems = [],
  cta,
  className = "",
  theme = "dark",
  sticky = true,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const classes = [
    "header",
    `header--${theme}`,
    sticky ? "header--sticky" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={classes}>
      <div className="header__container">
        <Link to={brandTo} className="header__brand" aria-label={brandTitle}>
          {logoSrc ? <img src={logoSrc} alt={brandTitle} className="header__logo" /> : null}
          <div className="header__brand-text">
            <strong>{brandTitle}</strong>
            {brandSubtitle ? <span>{brandSubtitle}</span> : null}
          </div>
        </Link>

        <button
          className="header__menu-toggle"
          type="button"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-expanded={isMenuOpen}
          aria-label="Abrir menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={["header__nav", isMenuOpen ? "is-open" : ""].join(" ")}>
          {navItems.map((item) => (
            <HeaderItem key={`${item.label}-${item.href || item.to}`} item={item} onNavigate={closeMenu} />
          ))}

          {cta ? (
            <Button
              className="header__mobile-cta"
              href={cta.href}
              to={cta.to}
              variant={cta.variant || "primary"}
              size="sm"
              newTab={cta.newTab}
              iconLeft={cta.iconLeft}
              iconRight={cta.iconRight}
              onClick={closeMenu}
            >
              {cta.label}
            </Button>
          ) : null}
        </nav>

        {cta ? (
          <Button
            className="header__cta"
            href={cta.href}
            to={cta.to}
            variant={cta.variant || "primary"}
            size="sm"
            newTab={cta.newTab}
            iconLeft={cta.iconLeft}
            iconRight={cta.iconRight}
          >
            {cta.label}
          </Button>
        ) : null}
      </div>
    </header>
  );
}
