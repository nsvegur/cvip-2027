import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Places to Visit in Indore" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Venue & Travel"
      title="Places to Visit in Indore"
      description="Explore Indore and its surroundings."
      image="/images/campus-entrance.jpg"
      cards={[{ title: "Places to visit", text: "Sightseeing suggestions will be published here." }]}
    />
  );
}
