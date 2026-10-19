import { IconChevronRight, IconCredits, IconSignalWait, IconSparkles } from "@/components/icons";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { tradeLevels, WAIT_NOTE_EN, WAIT_NOTE_FA, type Bias } from "@/lib/engine";
import { formatNumber, formatPx } from "@/lib/format";
import { useI18n } from "@/lib/i18n";

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "surface" | "danger";
}) {
  const styles = {
    primary:
      "bg-gold text-ink font-bold shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--gold)_80%,transparent)] hover:bg-gold-2 active:scale-[0.98]",
    ghost: "bg-transparent text-fg ring-1 ring-inset ring-[var(--border-strong)] hover:bg-surface",
    surface: "bg-surface-2 text-fg ring-1 ring-inset ring-[var(--border)] hover:bg-surface-3",
    danger: "bg-sell/12 text-sell ring-1 ring-inset ring-sell/25 hover:bg-sell/20",
  }[variant];
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--r-md)] px-5 text-[0.9375rem] font-semibold transition-[transform,background-color] duration-200 disabled:cursor-not-allowed disabled:opacity-45",
        styles,
        className,
      )}
      {...props}
    />
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("glass-card p-4 md:p-5", className)}>{children}</section>;
}

export function BackIcon() {
  return <IconChevronRight className="size-5 rtl:-scale-x-100" />;
}

export function PageHead({ title, extra }: { title: string; onBack?: () => void; extra?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      <h1 className="min-w-0 flex-1 text-2xl font-extrabold tracking-tight">{title}</h1>
      {extra}
    </div>
  );
}

export function biasText(bias: Bias) {
  return bias === "BUY" ? "text-buy" : bias === "SELL" ? "text-sell" : "text-wait";
}

export function biasBorder(bias: Bias) {
  return bias === "BUY" ? "border-s-buy" : bias === "SELL" ? "border-s-sell" : "border-s-wait";
}

export function BiasWord({ bias }: { bias: Bias }) {
  const { t } = useI18n();
  const label = bias === "BUY" ? t.buy : bias === "SELL" ? t.sell : t.wait;
  return <span className={cn("text-sm font-semibold", biasText(bias))}>{label}</span>;
}

export function Ring({ value }: { value: number }) {
  const r = 16;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(100, value)) / 100);
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0" aria-hidden="true">
      <circle cx="22" cy="22" r={r} stroke="var(--border)" strokeWidth="4" fill="none" />
      <circle
        cx="22"
        cy="22"
        r={r}
        stroke="var(--gold)"
        strokeWidth="4"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={off}
        strokeLinecap="round"
        transform="rotate(-90 22 22)"
      />
      <text x="22" y="26" textAnchor="middle" fontSize="11" fill="var(--fg)" className="num">
        {Math.round(value)}
      </text>
    </svg>
  );
}

export function SignalCard({
  symbol,
  bias,
  confidence,
  entry,
  stop,
  targets,
  note,
  invalidation,
}: {
  symbol: string;
  bias: Bias;
  confidence: number;
  entry?: number;
  stop?: number;
  targets?: number[];
  note: string;
  invalidation?: string;
}) {
  const { t, locale, latin } = useI18n();
  const levels = tradeLevels({ bias, entry, stop, targets });
  return (
    <article className="glass-card p-4 md:p-5">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="num text-lg font-bold">{symbol}</h3>
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", bias === "BUY" ? "bg-buy/15 text-buy" : bias === "SELL" ? "bg-sell/15 text-sell" : "bg-wait/15 text-wait")}>
              {bias === "BUY" ? t.buy : bias === "SELL" ? t.sell : t.wait}
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p>
        </div>
        <Ring value={confidence} />
      </div>
      {bias === "WAIT" ? (
        <div className="mt-3 rounded-[var(--r-md)] bg-wait/10 p-3 ring-1 ring-inset ring-wait/25">
          <p className="flex items-center gap-2 text-sm font-bold text-wait">
            <IconSignalWait className="size-5" />
            {locale === "en" ? WAIT_NOTE_EN : WAIT_NOTE_FA}
          </p>
          {invalidation ? (
            <p className="mt-1.5 text-sm leading-6 text-fg">
              <span className="text-muted">{locale === "en" ? "Watch for: " : "چه چیزی را زیر نظر بگیری: "}</span>
              {invalidation}
            </p>
          ) : null}
        </div>
      ) : levels ? (
        <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
          <div>
            <dt className="text-muted">{t.entry}</dt>
            <dd className="num font-semibold">{formatPx(levels.entry, locale, latin)}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.stop}</dt>
            <dd className="num font-semibold text-sell">{formatPx(levels.stop, locale, latin)}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.targets}</dt>
            <dd className="num font-semibold text-buy">{levels.targets.map((n) => formatPx(n, locale, latin)).join(" · ")}</dd>
          </div>
        </dl>
      ) : null}
      {invalidation && bias !== "WAIT" ? <p className="mt-3 text-sm text-fg">{invalidation}</p> : null}
    </article>
  );
}

export function CreditPill({ value }: { value: number }) {
  const { latin, locale, t } = useI18n();
  return (
    <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-surface px-3.5 text-sm font-bold text-fg ring-1 ring-inset ring-[var(--border-strong)] transition-colors hover:bg-surface-2">
      <IconCredits className="size-[18px] text-gold" />
      <span className="num">{formatNumber(value, locale, latin, 0)}</span>
      <span className="sr-only">{t.credits}</span>
    </span>
  );
}

export function EmptyState({ title, body }: { title: string; body?: string }) {
  return (
    <div className="glass-card flex flex-col items-center px-6 py-12 text-center">
      <span className="icon-chip mb-4 size-14">
        <IconSparkles className="size-7" />
      </span>
      <p className="text-lg font-bold">{title}</p>
      {body ? <p className="mt-1 max-w-xs text-sm text-muted">{body}</p> : null}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-[var(--r-lg)] bg-surface-2", className)} />;
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="mb-2 block text-sm font-semibold text-muted">{children}</span>;
}

export function ChoiceRow<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((op) => (
        <button
          key={op.id}
          type="button"
          onClick={() => onChange(op.id)}
          aria-pressed={value === op.id}
          className={cn(
            "min-h-11 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors",
            value === op.id ? "bg-gold-soft text-fg ring-gold/60" : "text-muted ring-[var(--border)] hover:text-fg",
          )}
        >
          {op.label}
        </button>
      ))}
    </div>
  );
}
