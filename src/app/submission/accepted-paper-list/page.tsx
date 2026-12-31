import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Accepted Paper List" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Submissions"
      title="Accepted Paper List"
      description="Papers accepted to CVIP 2027."
      image="/images/pod.jpg"
      cards={[{ title: "Accepted papers", text: "The list will be published after notification of acceptance." }]}
    />
  );
}
