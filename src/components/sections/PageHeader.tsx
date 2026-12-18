import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Heading";

// Shared page header for inner pages.
export function PageHeader({
  eyebrow,
  title,
  dek,
}: {
  eyebrow: string;
  title: string;
  dek?: string;
}) {
  return (
    <header className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(3rem,6vh,5rem)] pt-[clamp(8rem,16vh,11rem)]">
      <Reveal className="flex flex-col gap-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-[20ch] text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
          {title}
        </h1>
        {dek && (
          <p className="max-w-[62ch] text-lg leading-relaxed text-ink-2">
            {dek}
          </p>
        )}
      </Reveal>
    </header>
  );
}
