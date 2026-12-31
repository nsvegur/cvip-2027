import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Keynote Speakers" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Program"
      title="Keynote Speakers"
      description="Invited talks at CVIP 2027, 8–11 December 2027."
      image="/images/auditorium.jpg"
      cards={[{ title: "Keynote speakers", text: "Speakers will be announced here once confirmed." }]}
    />
  );
}
