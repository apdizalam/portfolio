"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectsGrid";
import "./project-carousel.css";

const intros: Record<string, string> = {
  "xalli-ai": "XALLI AI uses company data to answer questions in Somali and English, check stock, prepare orders for approval and hand conversations to staff.",
  kobaniq: "KOBANIQ helps job seekers in Somaliland assess their skills, find relevant roles and prepare for interviews with AI feedback on their CVs.",
  "shaba-billing-system": "Shaba brings meter readings, billing and payments into one workflow. Staff manage accounts online while customers check bills on their phones.",
  tayonx: "Tayonx connects shoppers with verified cargo companies so they can buy goods abroad and arrange shipping through one marketplace.",
  gudbi: "GUDBI helps dispatchers in Borama interpret local addresses with AI, assign drivers and share live GPS updates with customers.",
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function ProjectCarousel({ projects, filters, group }: {
  projects: Project[]; filters: ReactNode; group: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [visible, setVisible] = useState(2);
  const count = Math.max(1, projects.length - visible + 1);
  const current = Math.min(position, count - 1);

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    const sync = () => {
      const first = rail.children[0] as HTMLElement;
      const next = rail.children[1] as HTMLElement | undefined;
      const step = next ? next.offsetLeft - first.offsetLeft : first.offsetWidth;
      if (!step) return;
      setVisible(first.offsetWidth < rail.clientWidth * 0.75 ? 2 : 1);
      setPosition(Math.round(rail.scrollLeft / step));
    };
    const resize = new ResizeObserver(sync);
    resize.observe(rail);
    rail.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      resize.disconnect();
      rail.removeEventListener("scroll", sync);
    };
  }, [group]);

  function go(index: number) {
    const rail = track.current;
    if (!rail) return;
    const slide = rail.children[(index + count) % count] as HTMLElement;
    rail.scrollTo({ left: slide.offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div className="featured-rail" role="region" aria-label="Featured projects" aria-roledescription="carousel">
      <div className="featured-rail__top">
        {filters}
        <div className="featured-rail__controls">
          <span aria-live="polite" aria-atomic="true">
            <span className="sr-only">Showing projects </span>
            <strong>{pad(current + 1)}{visible > 1 && projects.length > 1 && "–" + pad(current + 2)}</strong> / {pad(projects.length)}
          </span>
          <button type="button" aria-label="Previous project" onClick={() => go(current - 1)} disabled={count === 1}>←</button>
          <button type="button" aria-label="Next project" onClick={() => go(current + 1)} disabled={count === 1}>→</button>
        </div>
      </div>
      <div key={group} ref={track} className="featured-rail__track"
        onKeyDown={e => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            go(current + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={{ ...p, summary: intros[p.slug] || p.summary }} index={i} />
        ))}
      </div>
      <div className="featured-rail__bottom">
        <div className="featured-rail__dots">
          {count > 1 && Array.from({ length: count }, (_, i) => (
            <button type="button" key={i} aria-label={`Show ${projects[i].title}`} aria-current={i === current ? "true" : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <Link href="/projects">View all projects <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
}
