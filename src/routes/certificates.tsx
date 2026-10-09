import { createFileRoute } from "@tanstack/react-router";
import { CertificatesPage } from "@/components/portfolio/Certificates";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — Ahmed Yousef" },
      { name: "description", content: "Flutter and professional certificates earned by Ahmed Yousef from NTI, Orange Digital Center, Elevate Tech and more." },
      { property: "og:title", content: "Certificates — Ahmed Yousef" },
      { property: "og:description", content: "Flutter and professional certificates earned by Ahmed Yousef." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CertificatesPage,
});
