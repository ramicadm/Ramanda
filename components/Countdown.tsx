"use client";
import { useEffect, useState } from "react";

// Counts down to the wedding day (midnight Eastern on the date in content/wedding.ts).
function parts(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  };
}

export default function Countdown({ targetIso }: { targetIso: string }) {
  const target = new Date(targetIso).getTime();
  const [t, setT] = useState<ReturnType<typeof parts> | null>(null);

  useEffect(() => {
    setT(parts(target));
    const id = setInterval(() => setT(parts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (t?.done) return <p className="countdown-done">Just married</p>;

  const cells: [string, number | undefined][] = [
    ["Days", t?.days],
    ["Hours", t?.hours],
    ["Minutes", t?.minutes],
    ["Seconds", t?.seconds],
  ];
  return (
    <div className="countdown" role="timer" aria-label="Countdown to the wedding">
      {cells.map(([label, value]) => (
        <div className="count-cell" key={label}>
          <span className="count-num">{value === undefined ? "–" : String(value).padStart(label === "Days" ? 1 : 2, "0")}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
