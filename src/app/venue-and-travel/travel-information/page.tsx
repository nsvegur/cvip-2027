import type { Metadata } from "next";
import { CarIcon, PlaneIcon, TrainFrontIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";

export const metadata: Metadata = { title: "Travel Information" };

const travel = [
  { icon: PlaneIcon, title: "By air", body: "Indore is served by Devi Ahilya Bai Holkar Airport, with regular flights from major Indian cities." },
  { icon: TrainFrontIcon, title: "By train", body: "Indore Junction is well connected by rail to Delhi, Mumbai and other major cities." },
  { icon: CarIcon, title: "To campus", body: "The campus is at Simrol on Khandwa Road. Taxis and cabs are available from the airport and railway station." },
];

export default function TravelInformationPage() {
  return (
    <>
      <PageHeader eyebrow="Venue & Travel" title="Travel Information" description="How to reach Indore and the IIT Indore campus." image="/images/campus-entrance.jpg" />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {travel.map((t) => (
            <Card key={t.title}>
              <CardHeader>
                <span className="mb-2 grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><t.icon className="size-5" /></span>
                <CardTitle>{t.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{t.body}</CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
