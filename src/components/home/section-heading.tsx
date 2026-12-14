import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  /** Id used by aria-labelledby so the section is announced by its heading. */
  id: string;
  title: string;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  title,
  eyebrow,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">{eyebrow}</p>
      )}
      <h2 id={id} className="font-serif text-4xl leading-tight md:text-5xl">
        {title}
      </h2>
    </div>
  );
}