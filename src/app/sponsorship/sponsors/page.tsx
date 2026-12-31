import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Sponsors" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Sponsorship"
      title="Sponsors"
      description="The organisations supporting CVIP 2027."
      image="/images/admin-building.jpg"
      cards={[{ title: "Our sponsors", text: "Sponsors will be listed here once confirmed." }]}
    />
  );
}
