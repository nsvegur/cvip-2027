import type { Metadata } from "next";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ComingSoon } from "@/components/site/coming-soon";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHeading } from "@/components/site/section";
import { topics } from "@/lib/site";

export const metadata: Metadata = { title: "Call for Papers" };

export default function CallForPapersPage() {
  return (
    <>
      <PageHeader eyebrow="Authors" title="Call for Papers" description="Original research in computer vision, image processing and allied areas." image="/images/lrc-reflections.jpg" />
      <Section>
        <div className="mb-12 max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            CVIP 2027 invites original, unpublished contributions on all aspects of computer vision and image processing.
            Accepted and presented papers are expected to be published in a Springer proceedings volume; publication
            details, formatting and page limits will be confirmed here.
          </p>
        </div>
        <SectionHeading eyebrow="Topics" title="Areas of interest" description="The list below is indicative. The final topics and tracks will be announced with the full call." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <Card key={t.title}>
              <CardHeader><CardTitle className="text-lg">{t.title}</CardTitle></CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {t.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeading eyebrow="Submission" title="Submission guidelines" />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Accordion defaultValue={["format"]}>
            <AccordionItem value="format">
              <AccordionTrigger>Paper format and length</AccordionTrigger>
              <AccordionContent>To be announced. Springer LNCS or CCIS templates are the usual format for CVIP.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="review">
              <AccordionTrigger>Review process</AccordionTrigger>
              <AccordionContent>Papers are expected to go through peer review. Details of the process will be published here.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="portal">
              <AccordionTrigger>Submission portal</AccordionTrigger>
              <AccordionContent>The submission link will be added here when the portal opens.</AccordionContent>
            </AccordionItem>
          </Accordion>
          <ComingSoon title="Submission portal">The portal opens after the full call for papers is released.</ComingSoon>
        </div>
      </Section>
    </>
  );
}
