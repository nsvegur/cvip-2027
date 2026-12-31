import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Accommodation" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Venue & Travel"
      title="Accommodation Details"
      description="Where to stay during CVIP 2027."
      image="/images/pod.jpg"
      cards={[{ title: "Campus accommodation", text: "Guest rooms and hostel availability will be published here." }, { title: "Hotels in Indore", text: "Nearby hotels and booking details will be published here." }]}
    />
  );
}
