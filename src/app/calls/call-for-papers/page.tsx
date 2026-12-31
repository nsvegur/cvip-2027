import type { Metadata } from "next";

import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { tracks } from "@/lib/site";

export const metadata: Metadata = { title: "Call for Papers" };

export default function CallForPapersPage() {
  return (
    <>
      <PageHeader eyebrow="Calls" title="Call for Papers" description="Original research in computer vision, image processing and allied areas." image="/images/lrc-reflections.jpg" />
      <Section>
        <p className="text-justify text-lg leading-relaxed text-muted-foreground hyphens-auto">
          CVIP 2027 welcomes high-quality original research that represents methodological innovations in the area of
          artificial intelligence, computer vision and image processing and other allied areas. Prospective authors are
          invited to submit their original contribution. Tracks for CVIP 2027 include, but are not limited to:
        </p>
        <div className="mt-10 rounded-2xl bg-muted/70 p-6 sm:p-10">
          <h2 className="mb-8 text-center text-2xl font-semibold text-primary sm:text-3xl">Conference Tracks</h2>
          <ul className="gap-y-3 text-lg text-foreground/85 md:columns-2 md:gap-x-12">
            {tracks.map((t) => (
              <li key={t} className="mb-3 flex break-inside-avoid gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-justify text-lg leading-relaxed text-muted-foreground hyphens-auto">
          Proceedings and indexing details for CVIP 2027 will be confirmed here.
        </p>
      </Section>
    </>
  );
}
