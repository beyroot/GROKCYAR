import { useEffect, useRef, useState } from "react";
import { coinOf } from "@/lib/coins";
import { cn } from "@/lib/cn";

export function CoinFace({ symbol, className }: { symbol: string; className?: string }) {
  const coin = coinOf(symbol);
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn("relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-surface-2", className)}>
      {!failed && coin.icon ? (
        <img src={coin.icon} alt="" className="size-full object-cover" onError={() => setFailed(true)} />
      ) : (
        <span className="text-xs font-semibold text-gold">{symbol.slice(0, 1)}</span>
      )}
    </span>
  );
}

export function DayRange({ low, high, price }: { low: number; high: number; price: number }) {
  const span = high - low;
  const pct = span <= 0 ? 50 : Math.min(100, Math.max(0, ((price - low) / span) * 100));
  return (
    <span className="relative mt-1.5 block h-1 overflow-hidden rounded-full bg-surface-2">
      <span className="absolute inset-y-0 start-0 rounded-full bg-gold/80" style={{ width: `${pct}%` }} />
    </span>
  );
}

export function LiveNum({ value, className, children }: { value: number; className?: string; children: string }) {
  const prev = useRef(value);
  const [dir, setDir] = useState<"up" | "down" | null>(null);
  useEffect(() => {
    if (prev.current === value) return;
    setDir(value > prev.current ? "up" : "down");
    prev.current = value;
    const timer = window.setTimeout(() => setDir(null), 700);
    return () => window.clearTimeout(timer);
  }, [value]);
  return <span className={cn("num", dir === "up" && "tick-up", dir === "down" && "tick-down", className)}>{children}</span>;
}
