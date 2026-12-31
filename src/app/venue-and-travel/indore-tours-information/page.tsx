import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Indore Tours Information" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Venue & Travel"
      title="Indore Tours Information"
      description="Explore Indore and its surroundings."
      image="/images/campus-entrance.jpg"
      cards={[{ title: "Places to visit", text: "Sightseeing suggestions will be published here." }]}
    />
  );
}
