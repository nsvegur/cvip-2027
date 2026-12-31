import type { Metadata } from "next";

import { SimplePage } from "@/components/site/simple-page";

export const metadata: Metadata = { title: "Camera Ready Submission" };

export default function Page() {
  return (
    <SimplePage
      eyebrow="Submissions"
      title="Camera Ready Submission"
      description="Instructions for accepted papers."
      image="/images/admin-building.jpg"
      cards={[{ title: "Camera-ready instructions", text: "Deadlines, formatting and copyright form details will be published here after acceptance." }]}
    />
  );
}
