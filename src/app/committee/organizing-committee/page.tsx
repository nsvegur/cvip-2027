import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Organizing Committee" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Committee"
      title="Organizing Committee"
      description="The people behind CVIP 2027 at IIT Indore."
      image="/images/admin-building.jpg"
      cards={[{ title: "Organizing Committee", text: "Members will be listed here once the committee is finalised." }]}
    />
  );
}
