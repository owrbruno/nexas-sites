import { Link } from "react-router-dom";

export default function Button({
  children,
  to,
  href,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  iconLeft,
  iconRight,
  newTab = false,
  ...props
}) {
  const classes = ["btn", `btn--${variant}`, `btn--${size}`, className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {iconLeft ? <span className="btn__icon">{iconLeft}</span> : null}
      <span>{children}</span>
      {iconRight ? <span className="btn__icon">{iconRight}</span> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    const rel = newTab ? "noreferrer noopener" : undefined;
    const target = newTab ? "_blank" : undefined;

    return (
      <a href={href} className={classes} rel={rel} target={target} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
