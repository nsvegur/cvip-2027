import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Invitation for Reviewers" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Calls"
      title="Invitation for Reviewers"
      description="Help review papers for CVIP 2027."
      image="/images/lrc-facade.jpg"
      cards={[{ title: "Invitation for reviewers", text: "The reviewer sign-up will be published here once the review process opens." }]}
    />
  );
}
