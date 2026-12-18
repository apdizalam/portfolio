"use client";

import { useState } from "react";
import type { Skill } from "@/lib/types";
import SkillChip from "./SkillChip";

const groups: [string, [string, string][]][] = [
  ["Frontend", [["Next.js", "nextdotjs"], ["React", "react"], ["Tailwind CSS", "tailwindcss"], ["Vite", "vite"]]],
  ["Backend", [["Node.js", "nodedotjs"], ["Express", "express"], ["Socket.IO", "socketdotio"]]],
  ["Mobile", [["React Native", "react"], ["Flutter", "flutter"]]],
  ["Databases", [["PostgreSQL", "postgresql"], ["MongoDB", "mongodb"], ["Supabase", "supabase"]]],
  ["AI", [["AI/LLM Integration", "llm"]]],
  ["Languages", [["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Dart", "dart"], ["HTML", "html5"], ["CSS", "css"]]],
  ["Tools", [["Git", "git"], ["GitHub", "github"], ["Vercel", "vercel"], ["Render", "render"], ["Namecheap", "namecheap"]]],
];

const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const known = new Set([
  ...groups.flatMap(([, items]) => items.flatMap(([name, id]) => [normalize(name), id])),
  "ts", "js", "postgres", "tailwind", "reactjs", "expressjs", "html5", "css3", "node", "next", "llm", "llmintegration",
]);

const colors: Record<string, string> = {
  react: "19B5DA", tailwindcss: "13B8CE", vite: "9871FF", nodedotjs: "67AA43",
  flutter: "37AEF5", postgresql: "548BBC", mongodb: "47A248", supabase: "3ECF8E",
  typescript: "3984D9", javascript: "E4C72E", dart: "279BCB", html5: "EE572B",
  css: "9766D3", git: "F05032", render: "21BB99", namecheap: "EF4826",
};

function StackIcon({ name, id }: { name: string; id: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <li className="stack__item">
      {id === "llm" ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M10 3Q10 12 1 13Q10 13 10 23Q11 13 20 13Q11 12 10 3ZM19 1V9M15 5H23" />
        </svg>
      ) : !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" width={14} height={14} loading="lazy" referrerPolicy="no-referrer"
          src={`https://cdn.simpleicons.org/${id}/${colors[id] || "ffffff"}`}
          className={colors[id] ? undefined : "stack__mono"} onError={() => setFailed(true)} />
      )}
      {name}
    </li>
  );
}

export default function TechStack({ skills }: { skills: Skill[] }) {
  const extra = skills.filter(skill => !known.has(normalize(skill.name)));
  return (
    <div className="stack">
      {groups.map(([title, items], index) => (
        <div className="stack__group" key={title} style={{ animationDelay: `${60 + index * 50}ms` }}>
          <h3>{title}</h3>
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
