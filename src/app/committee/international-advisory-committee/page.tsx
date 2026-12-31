import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "International Advisory Committee" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Committee"
      title="International Advisory Committee"
      description="The people behind CVIP 2027 at IIT Indore."
      image="/images/admin-building.jpg"
      cards={[{ title: "International Advisory Committee", text: "Members will be listed here once the committee is finalised." }]}
    />
  );
}
