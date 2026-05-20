import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pavan Bejjenki — Full-Stack Developer" },
      {
        name: "description",
        content:
          "Full-Stack Developer with 1+ years building enterprise React.js and Node.js apps, AI document pipelines, and secure REST APIs. Based in Hyderabad, India.",
      },
      { property: "og:title", content: "Pavan Bejjenki — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "React.js · Node.js · AI document pipelines · 300+ LeetCode. Currently shipping at Yotta Tech Ports.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
