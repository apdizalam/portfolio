"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Contributions } from "@/lib/types";
import { CONTRIBUTION_LEVELS, formatCount, formatDay } from "@/lib/contributions";
import { BarsIcon } from "./Icons";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Tip = { text: string; x: number; y: number };

export default function GitHubActivity({ data, profileUrl }: { data: Contributions; profileUrl: string }) {
  const weeks = data.weeks.slice(-53);
  const cardRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  // Keep the tooltip inside the card, whatever its width (long dates on narrow phones)
  useLayoutEffect(() => {
    const el = tipRef.current;
    const card = cardRef.current;
    if (!el || !card || !tip) return;
    const half = el.offsetWidth / 2;
    const edge = 6;
    el.style.left = `${Math.min(Math.max(tip.x, half + edge), card.clientWidth - half - edge)}px`;
  }, [tip]);

  let lastMonth = -1;
  const labels = weeks.map((week, w) => {
    const m = Number(week[0][0].slice(5, 7)) - 1;
    if (m !== lastMonth && w < weeks.length - 2) {
      lastMonth = m;
      return MONTHS[m];
    }
    return "";
  });
  const pad = weeks.length ? new Date(weeks[0][0][0] + "T00:00:00Z").getUTCDay() : 0;

  // One listener on the grid instead of one per day
  const show = (target: EventTarget | null) => {
    const cell = target instanceof HTMLElement ? target.closest<HTMLElement>("[data-date]") : null;
    const card = cardRef.current;
    if (!cell || !card) return setTip(null);
    const c = cell.getBoundingClientRect();
    const box = card.getBoundingClientRect();
    const count = Number(cell.dataset.count);
    setTip({
      text: `${formatCount(count)} on ${formatDay(cell.dataset.date!)}`,
      x: c.left + c.width / 2 - box.left,
      y: c.top - box.top,
    });
  };

  return (
    <div className="card github" ref={cardRef}>
      <div className="github__head">
        <h2 className="github__title">
          <a href={profileUrl} target="_blank" rel="noopener"><BarsIcon /> GitHub Activity</a>
        </h2>
        <p className="github__total">{data.total.toLocaleString("en-US")} contributions in the last year</p>
      </div>
      <div className="github__scroll" onScroll={() => setTip(null)}>
        <div className="github__months" aria-hidden="true">
          {labels.map((l, i) => <span key={i}>{l}</span>)}
        </div>
        <div
          className="github__grid"
          role="img"
          aria-label={`${data.total} GitHub contributions in the last year`}
          onPointerOver={(e) => show(e.target)}
          onPointerDown={(e) => show(e.target)}
          onPointerLeave={() => setTip(null)}
        >
          {Array.from({ length: pad }).map((_, i) => <i key={`p${i}`} className="is-pad" />)}
          {weeks.flat().map(([date, count, lvl]) => (
            <i key={date} className={lvl ? `lvl-${lvl}` : undefined} data-date={date} data-count={count} />
          ))}
        </div>
      </div>
      {tip && (
        <div className="github__tip" role="status" ref={tipRef} style={{ left: tip.x, top: tip.y }}>
          {tip.text}
        </div>
      )}
      <div className="github__legend">
        <span>Less</span>
        <i title="No contributions" />
        {CONTRIBUTION_LEVELS.map((b) => (
          <i key={b.level} className={`lvl-${b.level}`} title={`${b.label} contributions`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
