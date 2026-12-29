import type { Metadata } from "next";
import Image from "next/image";
import { PlaneIcon, TrainFrontIcon, CarIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHeading } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Venue & Travel" };

const gallery = [
  { src: "/images/lrc-reflections.jpg", alt: "Learning Resource Centre reflected in the campus pond" },
  { src: "/images/nalanda.jpg", alt: "Nalanda Auditorium" },
  { src: "/images/pod.jpg", alt: "Residential PODs" },
  { src: "/images/admin-building.jpg", alt: "Administration building at sunset" },
];

const travel = [
  { icon: PlaneIcon, title: "By air", body: "Indore is served by Devi Ahilya Bai Holkar Airport, with regular flights from major Indian cities." },
  { icon: TrainFrontIcon, title: "By train", body: "Indore Junction is well connected by rail to Delhi, Mumbai and other major cities." },
  { icon: CarIcon, title: "To campus", body: "The campus is at Simrol on Khandwa Road. Taxis and cabs are available from the airport and railway station." },
];

export default function VenuePage() {
  return (
    <>
      <PageHeader eyebrow="Attend" title="Venue & Travel" description={`${site.host}, ${site.city}`} image="/images/lrc-facade.jpg" />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Venue" title="IIT Indore campus" className="mb-5" />
            <p className="text-lg leading-relaxed text-muted-foreground">{site.address}</p>
            <p className="mt-4 text-muted-foreground">Session halls and accommodation details will be confirmed closer to the conference.</p>
            <a
              className="mt-6 inline-block font-medium text-primary underline-offset-4 hover:underline"
              href="https://www.google.com/maps/search/?api=1&query=IIT+Indore+Simrol"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {gallery.map((g) => (
              <div key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-sm">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 45vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeading eyebrow="Getting here" title="How to reach Indore" />
        <div className="grid gap-5 md:grid-cols-3">
          {travel.map((t) => (
            <Card key={t.title}>
              <CardHeader>
                <span className="mb-2 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><t.icon className="size-5" /></span>
                <CardTitle className="text-lg">{t.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{t.body}</CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
