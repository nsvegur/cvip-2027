import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Author Guidelines" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Submissions"
      title="Instructions for Preparing Manuscripts"
      description="How to prepare and submit your paper to CVIP 2027."
      image="/images/lrc-facade.jpg"
      cards={[{ title: "Paper format and length", text: "To be announced." }, { title: "Review process", text: "Details of the review process will be published here." }, { title: "Submission portal", text: "The submission link will be added when the portal opens." }]}
    />
  );
}
