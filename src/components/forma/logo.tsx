type LogoProps = {
  tone?: "ink" | "bg";
};

export function Logo({ tone = "ink" }: LogoProps) {
  const text = tone === "bg" ? "text-bg" : "text-ink";
  const border = tone === "bg" ? "border-bg" : "border-ink";

  return (
    <span className={`inline-flex items-center gap-3 ${text}`}>
      <span
        aria-hidden="true"
        className={`grid size-8 shrink-0 place-items-center border ${border}`}
      >
        <span className="size-2 bg-accent" />
      </span>
      <span className="font-display text-2xl leading-none tracking-wide">FORMA</span>
    </span>
  );
}
