import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Call for Special Sessions" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Calls"
      title="Call for Special Sessions"
      description="Propose a special session for CVIP 2027."
      image="/images/lrc-reflections.jpg"
      cards={[{ title: "Call for special sessions", text: "The call, proposal format and deadlines will be published here." }]}
    />
  );
}
