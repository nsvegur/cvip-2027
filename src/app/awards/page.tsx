import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Awards" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Conference"
      title="Awards"
      description="Recognising outstanding work presented at CVIP 2027."
      image="/images/nalanda.jpg"
      cards={[{ title: "Best paper awards", text: "Award categories and selection criteria will be published here." }, { title: "Best student paper awards", text: "Details will be published here once confirmed." }]}
    />
  );
}
