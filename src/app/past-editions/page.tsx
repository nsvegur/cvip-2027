import type { Metadata } from "next";
import { ExternalLinkIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { pastEditions, site } from "@/lib/site";

export const metadata: Metadata = { title: "Past Editions" };

export default function PastEditionsPage() {
  return (
    <>
      <PageHeader eyebrow="Conference" title="Past Editions" description="CVIP travels to a new host institute every year. Recent editions are listed below." image="/images/pod.jpg" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-primary/30 bg-primary/5 md:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-2"><Badge>Upcoming</Badge><CardTitle className="text-2xl">CVIP 2027 · {site.edition} edition</CardTitle></div>
              <CardDescription className="text-base">{site.host}, {site.city} · {site.dates}</CardDescription>
            </CardHeader>
          </Card>
          {pastEditions.map((e) => (
            <Card key={e.year}>
              <CardHeader>
                <CardTitle className="text-2xl">CVIP {e.year}</CardTitle>
                <CardDescription className="text-base">{e.edition} edition</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-medium">{e.host}</p>
                <p className="text-sm text-muted-foreground">{e.place}{e.dates ? ` · ${e.dates}` : ""}</p>
                {e.note && <p className="text-sm text-muted-foreground">{e.note}</p>}
                <a href={e.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
                  Visit the website <ExternalLinkIcon className="size-3.5" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Proceedings of earlier editions are published by Springer and available at{" "}
          <a className="text-primary underline-offset-4 hover:underline" href="https://link.springer.com/conference/cvip" target="_blank" rel="noreferrer">link.springer.com/conference/cvip</a>.
        </p>
      </Section>
    </>
  );
}
