import type { Metadata } from "next";
import Image from "next/image";

import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Conference Venue" };

const gallery = [
  { src: "/images/lrc-reflections.jpg", alt: "Learning Resource Centre reflected in the campus pond" },
  { src: "/images/nalanda.jpg", alt: "Nalanda Auditorium" },
  { src: "/images/pod.jpg", alt: "Residential PODs" },
  { src: "/images/admin-building.jpg", alt: "Administration building at sunset" },
];

export default function ConferenceVenuePage() {
  return (
    <>
      <PageHeader eyebrow="Venue & Travel" title="Conference Venue" description={`${site.host}, ${site.city}`} image="/images/lrc-facade.jpg" />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <h2 className="text-3xl font-semibold">Indian Institute of Technology Indore</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{site.address}</p>
            <p className="text-lg text-muted-foreground">Session halls will be confirmed closer to the conference.</p>
            <a
              className="inline-block text-lg font-medium text-primary underline-offset-4 hover:underline"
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
    </>
  );
}
