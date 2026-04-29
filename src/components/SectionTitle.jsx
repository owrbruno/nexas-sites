export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const classes = ["section-title", `section-title--${align}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {eyebrow ? <span className="section-title__eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
