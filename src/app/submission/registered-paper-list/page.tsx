import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Registered Paper List" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Submissions"
      title="Registered Paper List"
      description="Papers registered for CVIP 2027."
      image="/images/pod.jpg"
      cards={[{ title: "Registered papers", text: "The list will be published once author registrations are received." }]}
    />
  );
}
