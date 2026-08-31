import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";
import { ClassicPortfolio } from "@/components/ClassicPortfolio";
import { portfolio } from "@/data/portfolio";

const DriveMode = lazy(() => import("@/components/drive/DriveMode"));

const title = "Akilesh Dhanabalan — AI Full-Stack & Android Developer";
const description =
  "Drivable 3D portfolio of Akilesh Dhanabalan: AI full-stack developer building React, Node, FastAPI and native Android systems. Classic readable view included.";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function supports3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function Index() {
  const [mode, setMode] = useState<"loading" | "drive" | "classic">("loading");

  useEffect(() => {
    setMode(supports3D() ? "drive" : "classic");
  }, []);

  useEffect(() => {
    const ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: portfolio.name,
      jobTitle: portfolio.role,
      email: `mailto:${portfolio.contact.email}`,
      address: portfolio.location,
      sameAs: [portfolio.contact.linkedin, portfolio.contact.github],
    };
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify(ld);
    document.head.appendChild(el);
    return () => {
      document.head.removeChild(el);
    };
  }, []);

  if (mode === "classic") return <ClassicPortfolio onSwitch={() => setMode("drive")} />;

  return (
    <Suspense
      fallback={
        <div className="paper-grid grid min-h-screen place-items-center bg-sand">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-mist">
            Loading the island…
          </p>
        </div>
      }
    >
      {mode === "drive" && <DriveMode onSwitch={() => setMode("classic")} />}
    </Suspense>
  );
}
