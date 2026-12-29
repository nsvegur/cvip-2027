"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Min", Math.floor((s % 3600) / 60)],
    ["Sec", s % 60],
  ] as const;
}

export function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const diff = now === null ? 0 : new Date(target).getTime() - now;

  return (
    <div className="grid max-w-md grid-cols-4 gap-2 sm:flex sm:max-w-none sm:gap-3" role="timer" aria-label="Time until the conference begins">
      {parts(diff).map(([label, value]) => (
        <div key={label} className="min-w-0 rounded-xl bg-white/10 px-1 py-2.5 sm:min-w-20 sm:px-3 text-center ring-1 ring-white/15 backdrop-blur">
          <div className="text-2xl font-semibold tabular-nums">{now === null ? "--" : String(value).padStart(2, "0")}</div>
          <div className="text-base tracking-widest text-white/70 uppercase">{label}</div>
        </div>
      ))}
    </div>
  );
}
