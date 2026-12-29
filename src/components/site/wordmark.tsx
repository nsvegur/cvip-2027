import { cn } from "@/lib/utils";

/** Stacked "CVIP / 2027" lockup, tightly set like the official logo. */
export function Wordmark({
  className,
  top = "text-navy",
  bottom = "text-primary",
}: {
  className?: string;
  top?: string;
  bottom?: string;
}) {
  return (
    <span
      className={cn("flex flex-col font-black tracking-tight text-[1.65rem] *:leading-[0.88]", className)}
      aria-label="CVIP 2027"
    >
      <span className={top}>CVIP</span>
      <span className={bottom}>2027</span>
    </span>
  );
}
