import type { Metadata } from "next";
import { MailIcon, MapPinIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" description="Questions about CVIP 2027? Write to the organising team." image="/images/campus-entrance.jpg" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><MailIcon className="size-5 text-primary" />Email</CardTitle></CardHeader>
            <CardContent><a className="text-lg font-medium text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><MapPinIcon className="size-5 text-primary" />Address</CardTitle></CardHeader>
            <CardContent className="text-muted-foreground">CVIP 2027 Organising Committee<br />{site.address}</CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
