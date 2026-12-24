"use client";

import { Fragment, useState } from "react";
import type { Skill } from "@/lib/types";
import SkillChip from "./SkillChip";

const groups: [string, [string, string][]][] = [
  ["Languages", [["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Dart", "dart"], ["HTML", "html5"], ["CSS", "css"]]],
  ["Frontend", [["Next.js", "nextdotjs"], ["React", "react"], ["Tailwind CSS", "tailwindcss"]]],
  ["Backend", [["Node.js", "nodedotjs"], ["Express", "express"], ["Socket.IO", "socketdotio"]]],
  ["Mobile", [["React Native", "react"], ["Flutter", "flutter"]]],
  ["Databases", [["PostgreSQL", "postgresql"], ["MongoDB", "mongodb"], ["Supabase", "supabase"]]],
  ["AI & LLM Integration", [["Google Gemini", "googlegemini"]]],
  ["Tools & Deployment", [["Git", "git"], ["GitHub", "github"], ["Vercel", "vercel"], ["Render", "render"]]],
];

const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const known = new Set([
  ...groups.flatMap(([, items]) => items.flatMap(([name, id]) => [normalize(name), id])),
  "vite", "namecheap", "gemini", "geminiai", "googlegemini", "ts", "js", "postgres", "tailwind", "reactjs", "expressjs", "html5", "css3", "node", "next", "llm", "llmintegration", "aillmintegration", "llmintegrations",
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
      {!failed && (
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
        <Fragment key={title}>
          {index === groups.length - 1 && extra.length > 0 && (
            <div className="stack__group">
              <h3>Additional skills</h3>
              <ul>{extra.map(s => <SkillChip key={s.id} name={s.name} icon={s.icon} />)}</ul>
            </div>
          )}
          <div className="stack__group" style={{ animationDelay: `${60 + index * 50}ms` }}>
            <h3>{title}</h3>
            <ul>
              {items.map(([name, id]) => <StackIcon key={name} name={name} id={id} />)}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
