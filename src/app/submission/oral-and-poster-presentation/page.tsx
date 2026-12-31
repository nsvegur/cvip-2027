import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Oral & Poster Presentation" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Submissions"
      title="Oral and Poster Presentation"
      description="Lists of oral and poster papers for CVIP 2027."
      image="/images/nalanda.jpg"
      cards={[{ title: "Oral papers", text: "The list will be published after paper acceptance." }, { title: "Poster papers", text: "The list will be published after paper acceptance." }]}
    />
  );
}
