import { cn } from "@/lib/utils";

export function Section({
  className,
  children,
  id,
  tone = "default",
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  tone?: "default" | "muted" | "navy";
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-20 sm:py-28",
        tone === "muted" && "bg-muted/60",
        tone === "navy" && "bg-navy text-white",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  inverted,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  inverted?: boolean;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      {eyebrow && (
        <p className={cn("mb-2 text-lg font-semibold tracking-[0.16em] uppercase", inverted ? "text-sky-300" : "text-primary")}>
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      {description && (
        <p className={cn("mt-3 text-xl", inverted ? "text-white/75" : "text-muted-foreground")}>{description}</p>
      )}
    </div>
  );
}
