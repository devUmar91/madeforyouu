import { createFileRoute } from "@tanstack/react-router";

import { BirthdayExperience } from "@/components/birthday/BirthdayExperience";

const TITLE = "Happy Birthday, Laiba 💗";
const DESCRIPTION = "A little corner of the internet, wrapped up just for you. Tap to open.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <BirthdayExperience />;
}
