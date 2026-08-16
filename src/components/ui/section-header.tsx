export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">{title}</h2>
      {description ? <p className="mt-4 text-muted md:text-lg">{description}</p> : null}
    </div>
  );
}
