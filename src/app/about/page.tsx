import type { Metadata } from "next";
import Image from "next/image";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHeading } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const pillars = [
  { title: "Research", body: "Peer-reviewed papers on computer vision, image processing and related AI topics." },
  { title: "Learning", body: "Tutorials and keynotes that connect new researchers with established ideas and people." },
  { title: "Community", body: "A yearly gathering of academia and industry that rotates between host institutes across India." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="About CVIP"
        description={`The ${site.edition} ${site.fullName}, hosted by ${site.hostShort}.`}
        image="/images/lrc-facade.jpg"
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <SectionHeading eyebrow="The conference" title="What is CVIP?" className="mb-4" />
            <p>
              The International Conference on Computer Vision and Image Processing (CVIP) is an annual forum for
              researchers, academics, students and industry practitioners working on how machines see and make sense of
              images and video.
            </p>
            <p>
              Each year a different institute in India hosts the conference. Recent editions were held at VNIT Nagpur
              (2022), IIT Jammu (2023), IIITDM Kancheepuram (2024), IIT Ropar (2025) and NIT Calicut (2026).
            </p>
            <p>
              In {site.dates.split(" ").slice(-1)[0]}, {site.host} takes up the baton for the {site.edition} edition.
              Programme details, committee, keynotes and registration will be added to this site as they are confirmed.
            </p>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md">
            <Image src="/images/admin-building.jpg" alt="IIT Indore administration building at sunset" fill sizes="(min-width:1024px) 35vw, 90vw" className="object-cover" />
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeading eyebrow="What to expect" title="Research, learning and community" />
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <Card key={p.title}>
              <CardHeader><CardTitle className="text-xl">{p.title}</CardTitle></CardHeader>
              <CardContent className="text-muted-foreground">{p.body}</CardContent>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Host" title="Indian Institute of Technology Indore" />
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
          IIT Indore is an Institute of National Importance in Madhya Pradesh with a research-focused campus at Simrol.
          Learn more about the institute on its{" "}
          <a className="font-medium text-primary underline-offset-4 hover:underline" href={site.hostUrl} target="_blank" rel="noreferrer">official website</a>.
        </p>
      </Section>
    </>
  );
}
