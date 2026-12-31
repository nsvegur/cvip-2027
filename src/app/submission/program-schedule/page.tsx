import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Program Schedule" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Submissions"
      title="Program Schedule"
      description="CVIP 2027 schedule, 8–11 December 2027, IIT Indore."
      image="/images/auditorium.jpg"
      cards={[{ title: "Conference schedule", text: "The detailed schedule (Indian Standard Time, GMT+5:30) will be published here." }]}
    />
  );
}
