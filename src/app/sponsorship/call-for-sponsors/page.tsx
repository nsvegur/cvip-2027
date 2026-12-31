import type { Metadata } from "next";
import { MegaphoneIcon, UsersIcon, HandshakeIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ComingSoon } from "@/components/site/coming-soon";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHeading } from "@/components/site/section";

export const metadata: Metadata = { title: "Call for Sponsors" };

const reasons = [
  { icon: UsersIcon, title: "Grow your audience", body: "Grow your targeted leads and cultivate new business with your presence at a prestigious event, expanding your reach." },
  { icon: HandshakeIcon, title: "Networking", body: "Meet new people and build on existing relationships with people who will help you and your business grow." },
  { icon: MegaphoneIcon, title: "Increase brand awareness", body: "Position your company as a leader in the expanding and encompassing fields of computer vision." },
];

export default function CallForSponsorsPage() {
  return (
    <>
      <PageHeader eyebrow="Sponsorship" title="Become a Sponsor" description="Exhibit and sponsor CVIP 2027." image="/images/admin-building.jpg" />
      <Section>
        <SectionHeading title="Exhibitor and sponsorship opportunities" description="Whether you are showcasing new products and services or recruiting new talent, CVIP is where the computer vision and imaging community convenes." />
        <h3 className="mb-6 text-2xl font-semibold">Reasons to take part in CVIP 2027</h3>
        <div className="grid gap-5 md:grid-cols-3">
          {reasons.map((r) => (
            <Card key={r.title}>
              <CardHeader>
                <span className="mb-2 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><r.icon className="size-5" /></span>
                <CardTitle>{r.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{r.body}</CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10"><ComingSoon title="Sponsorship packages">Package levels, benefits and contact details will be published here.</ComingSoon></div>
      </Section>
    </>
  );
}
