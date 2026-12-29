import type { Metadata } from "next";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ComingSoon } from "@/components/site/coming-soon";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";

export const metadata: Metadata = { title: "Program" };

export default function ProgramPage() {
  return (
    <>
      <PageHeader eyebrow="Program" title="Keynotes, Tutorials & Schedule" description="Four days of talks, tutorials and technical sessions, 8–11 December 2027." image="/images/auditorium.jpg" />
      <Section>
        <Tabs defaultValue="keynotes">
          <TabsList>
            <TabsTrigger value="keynotes">Keynotes</TabsTrigger>
            <TabsTrigger value="tutorials">Tutorials & workshops</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>
          <TabsContent value="keynotes" className="mt-6"><ComingSoon title="Keynote speakers" /></TabsContent>
          <TabsContent value="tutorials" className="mt-6"><ComingSoon title="Tutorials and workshops" /></TabsContent>
          <TabsContent value="schedule" className="mt-6"><ComingSoon title="Conference schedule" /></TabsContent>
        </Tabs>
      </Section>
    </>
  );
}
