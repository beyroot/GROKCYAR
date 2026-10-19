import { useEffect, useRef } from "react";
import type { Candle } from "@/lib/engine";
import { useI18n } from "@/lib/i18n";

type Levels = { entry: number; stop: number; targets: number[] };

export function CandleChart({ candles, levels }: { candles: Candle[]; levels?: Levels | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    const el = ref.current;
    if (!el || candles.length < 2) return;
    let dead = false;
    let chart: { remove: () => void } | null = null;
    void (async () => {
      const lc = await import("lightweight-charts");
      if (dead || !ref.current) return;
      const style = getComputedStyle(document.documentElement);
      const pick = (name: string) => style.getPropertyValue(name).trim();
      const instance = lc.createChart(ref.current, {
        autoSize: true,
        layout: {
          background: { type: lc.ColorType.Solid, color: "transparent" },
          textColor: pick("--muted"),
          fontFamily: "Vazirmatn Variable, Inter Variable, sans-serif",
        },
        grid: {
          vertLines: { color: pick("--border") },
          horzLines: { color: pick("--border") },
        },
        rightPriceScale: { borderColor: pick("--border") },
        timeScale: { borderColor: pick("--border"), timeVisible: true, secondsVisible: false },
      });
      const series = instance.addSeries(lc.CandlestickSeries, {
        upColor: pick("--buy"),
        downColor: pick("--sell"),
        wickUpColor: pick("--buy"),
        wickDownColor: pick("--sell"),
        borderVisible: false,
      });
      series.setData(
        candles.map((c) => ({
          time: c.time as import("lightweight-charts").UTCTimestamp,
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
        })),
      );
      const line = (price: number, color: string) => {
        series.createPriceLine({
          price,
          color,
          lineWidth: 1,
          lineStyle: 2,
          axisLabelVisible: true,
          title: "",
        });
      };
      if (levels) {
        line(levels.entry, pick("--accent"));
        line(levels.stop, pick("--sell"));
        for (const tp of levels.targets) line(tp, pick("--buy"));
      }
      instance.timeScale().fitContent();
      chart = instance;
    })();
    return () => {
      dead = true;
      chart?.remove();
    };
  }, [candles, levels?.entry, levels?.stop, levels?.targets]);

  if (candles.length < 2) {
    return <p className="py-8 text-center text-sm text-muted">{t.emptyChart}</p>;
  }
  return <div ref={ref} className="h-72 w-full" dir="ltr" />;
}
