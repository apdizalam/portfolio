"use client";

import { useState } from "react";
import type { Skill } from "@/lib/types";
import SkillChip from "./SkillChip";

// Keep the portfolio's core groups in the same order as the profile README.
const groups: [string, [string, string][]][] = [
  ["Languages", [["TypeScript", "ts"], ["JavaScript", "js"], ["Dart", "dart"], ["HTML", "html"], ["CSS", "css"]]],
  ["Frontend", [["React", "react"], ["Next.js", "nextjs"], ["Tailwind CSS", "tailwind"], ["Vite", "vite"]]],
  ["Backend, Realtime & Databases", [
    ["Node.js", "nodejs"], ["Express", "express"], ["MongoDB", "mongodb"],
    ["PostgreSQL", "postgres"], ["Supabase", "supabase"], ["Socket.IO", "socketdotio"],
  ]],
  ["Mobile", [["Flutter", "flutter"], ["React Native", "react"]]],
  ["Tools", [["Git", "git"], ["GitHub", "github"], ["Vercel", "vercel"], ["Render", "render"], ["Namecheap", "namecheap"]]],
];

const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const known = new Set([
  ...groups.flatMap(([, items]) => items.flatMap(([name, id]) => [normalize(name), id])),
  "reactjs", "expressjs", "html5", "css3", "node", "next", "llm", "llmintegration",
]);

function StackIcon({ name, id }: { name: string; id: string }) {
  const [failed, setFailed] = useState(false);
  const colors: Record<string, string> = { socketdotio: "ffffff", render: "46E3B7", namecheap: "DE3723" };
  const src = colors[id]
    ? `https://cdn.simpleicons.org/${id}/${colors[id]}`
    : `https://skillicons.dev/icons?i=${id}`;
  if (failed) return <li className="stack__text">{name}</li>;
  return (
    <li className="stack__item" title={name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={name} width={44} height={44} loading="lazy" referrerPolicy="no-referrer"
        className={colors[id] ? "stack__mark" : undefined} onError={() => setFailed(true)} />
    </li>
  );
}

export default function TechStack({ skills }: { skills: Skill[] }) {
  const extra = skills.filter(skill => !known.has(normalize(skill.name)));
  return (
    <div className="stack">
      {groups.map(([title, items]) => (
        <div className="stack__group" key={title}>
          <h3>{title}</h3>
          {title === "Tools" && <p className="stack__subtitle">LLM Integration</p>}
          <ul>
            {items.map(([name, id]) => <StackIcon key={name} name={name} id={id} />)}
          </ul>
        </div>
      ))}
      {extra.length > 0 && (
        <div className="stack__group">
          <h3>Additional skills</h3>
          <ul>{extra.map(s => <SkillChip key={s.id} name={s.name} icon={s.icon} />)}</ul>
        </div>
      )}
    </div>
  );
}
