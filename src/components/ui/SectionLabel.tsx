interface SectionLabelProps {
  endpoint: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionLabel({
  endpoint,
  title,
  description,
  align = "left",
}: SectionLabelProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-[11px] text-accent-2 ${
          align === "center" ? "" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
        {endpoint}
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 max-w-2xl text-muted ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
