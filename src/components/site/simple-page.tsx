import { ComingSoon } from "@/components/site/coming-soon";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";

type Card = { title: string; text?: string };

/** Placeholder page with the CVIP 2024 heading structure; content is added once the organisers confirm it. */
export function SimplePage({
  eyebrow,
  title,
  description,
  image,
  cards,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  cards?: Card[];
}) {
  const list = cards ?? [{ title }];
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} image={image} />
      <Section>
        <div className={list.length > 1 ? "grid gap-5 md:grid-cols-2" : "max-w-3xl"}>
          {list.map((c) => (
            <ComingSoon key={c.title} title={c.title}>{c.text}</ComingSoon>
          ))}
        </div>
      </Section>
    </>
  );
}
