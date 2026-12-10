import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mythili Sree S | Information Technology Portfolio" },
      {
        name: "description",
        content:
          "Projects, certifications, internship experience, and campus leadership from Mythili Sree S, B.Tech Information Technology student at KPRIET.",
      },
      { property: "og:title", content: "Mythili Sree S | Information Technology Portfolio" },
      {
        property: "og:description",
        content:
          "Explore the projects, cybersecurity learning, and campus leadership of Mythili Sree S, a B.Tech Information Technology student at KPRIET.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      className="portfolio-frame"
      src="/portfolio.html"
      title="Mythili Sree S — Information Technology portfolio"
      loading="eager"
    />
  );
}