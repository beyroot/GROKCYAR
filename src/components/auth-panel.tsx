import { useEffect, useState, type FormEvent } from "react";
import { BrandMark, IconAnalysis, IconShieldCheck, IconTrophy } from "@/components/icons";
import { GROK_PROVIDERS, authClient, signIn } from "@/lib/auth/client";
import { Button } from "@/components/ui";
import { requestSmsCode, verifySmsCode } from "@/lib/sms.functions";
import { normalizePhone, phoneHash } from "@/lib/engine";

const BEARER_KEY = "grok-auth.bearer-token";
const SMS_DRAFT = "cryptoyar.sms.draft";
const SMS_TTL = 3 * 60 * 1000;

function loadSmsDraft(): { phone: string; code: string; sentAt: number } | null {
  try {
    const raw = localStorage.getItem(SMS_DRAFT);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { phone?: string; code?: string; sentAt?: number };
    if (!parsed.phone) return null;
    return { phone: parsed.phone, code: parsed.code ?? "", sentAt: parsed.sentAt ?? 0 };
  } catch {
    return null;
  }
}

function ProviderLogo({ id }: { id: string }) {
  const key = id.toLowerCase();
  if (key.includes("google")) {
    return (
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 12 1 11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
      </svg>
    );
  }
  if (key === "x" || key.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true" fill="currentColor">
        <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.18h1.7L7.4 4.73H5.58z" />
      </svg>
    );
  }
  return null;
}

const PERKS = [
  { icon: IconAnalysis, text: "تحلیل روزانه یار، کوتاه و صادق" },
  { icon: IconTrophy, text: "لیگ معامله کاغذی برای تمرین" },
  { icon: IconShieldCheck, text: "کارنامه شفاف سیگنال‌ها" },
];

function rememberPhone(raw: string) {
  const e164 = normalizePhone(raw);
  if (!e164) return;
  try {
    const saved = localStorage.getItem("cryptoyar.v1");
    if (!saved) return;
    const state = JSON.parse(saved) as { v?: number; phoneHash?: string; phoneLast4?: string; usedPhoneHashes?: string[] };
    if (state.v !== 1) return;
    const hash = phoneHash(e164);
    state.phoneHash = hash;
    state.phoneLast4 = e164.slice(-4);
    const used = state.usedPhoneHashes ?? [];
    state.usedPhoneHashes = used.includes(hash) ? used : [...used, hash];
    localStorage.setItem("cryptoyar.v1", JSON.stringify(state));
  } catch {
    /* keep the login even if the local profile can't be updated */
  }
}

export function AuthPanel() {
  const [mode, setMode] = useState<"in" | "up">("up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [smsPhone, setSmsPhone] = useState("");
  const [smsCode, setSmsCode] = useState("");
  const [smsSent, setSmsSent] = useState(false);
  const [smsSentAt, setSmsSentAt] = useState(0);
  const [smsBusy, setSmsBusy] = useState(false);
  const [smsError, setSmsError] = useState<string | null>(null);
  const [draftReady, setDraftReady] = useState(false);

  useEffect(() => {
    const draft = loadSmsDraft();
    if (draft) {
      const fresh = draft.sentAt > 0 && Date.now() - draft.sentAt < SMS_TTL;
      setSmsPhone(draft.phone);
      setSmsCode(fresh ? draft.code : "");
      setSmsSent(fresh);
      setSmsSentAt(fresh ? draft.sentAt : 0);
    }
    setDraftReady(true);
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    try {
      if (!smsPhone && !smsCode) {
        localStorage.removeItem(SMS_DRAFT);
        return;
      }
      localStorage.setItem(SMS_DRAFT, JSON.stringify({ phone: smsPhone, code: smsCode, sentAt: smsSentAt }));
    } catch {
      /* the form still works for this visit */
    }
  }, [draftReady, smsPhone, smsCode, smsSentAt]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const result =
      mode === "up"
        ? await authClient.signUp.email({
            email: email.trim(),
            password,
            name: name.trim() || email.split("@")[0] || "Trader",
            callbackURL: "/",
          })
        : await authClient.signIn.email({ email: email.trim(), password, callbackURL: "/" });
    setBusy(false);
    if (result.error) setError(result.error.message || "ورود انجام نشد");
  }

  async function sendCode() {
    setSmsBusy(true);
    setSmsError(null);
    const result = await requestSmsCode({ data: { phone: smsPhone } });
    setSmsBusy(false);
    if (!result.ok) {
      setSmsError(result.error);
      return;
    }
    setSmsSent(true);
    setSmsSentAt(Date.now());
  }

  async function confirmCode(e: FormEvent) {
    e.preventDefault();
    setSmsBusy(true);
    setSmsError(null);
    const result = await verifySmsCode({ data: { phone: smsPhone, code: smsCode } });
    setSmsBusy(false);
    if (!result.ok) {
      setSmsError(result.error);
      return;
    }
    try {
      sessionStorage.setItem(BEARER_KEY, result.token);
    } catch {
      /* cookie session still applies outside the preview iframe */
    }
    rememberPhone(result.phone);
    try {
      localStorage.removeItem(SMS_DRAFT);
    } catch {
      /* reload still signs them in */
    }
    window.location.assign("/");
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden border-e border-[var(--hair)] p-12 lg:flex lg:flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -end-40 size-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--gold)_22%,transparent),transparent_65%)]"
        />
        <img src="/brand/lockup-h.jpg" alt="کریپتویار" className="relative h-10 w-auto self-start rounded-md" />
        <div className="relative mt-auto max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight">
            یار همیشگی تو
            <br />
            <span className="text-gold">در بازار کریپتو</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">یک مینی‌اپ همه‌کاره برای فعالیت درست در کریپتو؛ با آرامش، با عدد، بدون هیجان.</p>
          <ul className="mt-8 flex flex-col gap-3">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-base">
                <span className="icon-chip">
                  <p.icon className="size-5" />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <main className="mx-auto flex w-full max-w-[28rem] flex-col justify-center gap-7 px-6 py-10">
        <div>
          <span className="mb-6 grid size-16 place-items-center rounded-[var(--r-lg)] bg-surface ring-1 ring-[var(--border-strong)] lg:hidden">
            <BrandMark className="h-10 w-10" />
          </span>
          <h1 className="display">{mode === "up" ? "ساخت حساب کریپتویار" : "ورود به کریپتویار"}</h1>
          <p className="mt-3 text-base leading-7 text-muted">با پیامک، گوگل، ایکس یا ایمیل وارد شو. هرچه بسازی روی همین حساب می‌ماند.</p>
        </div>

        <div className="flex flex-col gap-3">
          {GROK_PROVIDERS.map((provider) => (
            <Button
              key={provider.providerId}
              variant="surface"
              className="h-13 justify-center gap-3 bg-surface"
              onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
            >
              <ProviderLogo id={provider.label} />
              ادامه با {provider.label}
            </Button>
          ))}
        </div>

        <p className="divider-text" role="separator">
          یا با پیامک
        </p>

        <form className="flex flex-col gap-4" onSubmit={(e) => void confirmCode(e)}>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">شماره موبایل</span>
            <input
              value={smsPhone}
              onChange={(e) => {
                setSmsPhone(e.target.value);
                setSmsSent(false);
                setSmsSentAt(0);
              }}
              inputMode="tel"
              autoComplete="tel"
              placeholder="۰۹۱۲…"
              dir="ltr"
              className="field text-left"
              required
            />
          </label>
          {smsSent ? (
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">کد یکبارمصرف</span>
              <input
                value={smsCode}
                onChange={(e) => setSmsCode(e.target.value)}
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="۱۲۳۴۵"
                dir="ltr"
                className="field text-left tracking-[0.4em]"
                required
              />
            </label>
          ) : null}
          {smsError ? (
            <p role="alert" className="rounded-[var(--r-md)] bg-sell/10 px-4 py-3 text-sm text-sell ring-1 ring-sell/25">
              {smsError}
            </p>
          ) : smsSent ? (
            <p className="text-sm text-muted">کد تا سه دقیقه معتبر است.</p>
          ) : null}
          {smsSent ? (
            <Button type="submit" disabled={smsBusy} className="h-13 text-base">
              {smsBusy ? "…" : "ورود با کد"}
            </Button>
          ) : (
            <Button type="button" disabled={smsBusy} className="h-13 text-base" onClick={() => void sendCode()}>
              {smsBusy ? "…" : "دریافت کد"}
            </Button>
          )}
        </form>

        <p className="divider-text" role="separator">
          یا با ایمیل
        </p>

        <form className="flex flex-col gap-4" onSubmit={(e) => void onSubmit(e)} noValidate={false}>
          {mode === "up" ? (
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold">نام</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثلاً سروش" autoComplete="name" className="field" />
            </label>
          ) : null}
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold">ایمیل</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@domain.com"
              autoComplete="email"
              dir="ltr"
              className="field text-left"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="flex items-center justify-between text-sm font-semibold">
              رمز عبور
              <span className="text-xs font-normal text-muted">حداقل ۸ حرف</span>
            </span>
            <span className="relative">
              <input
                type={showPw ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                dir="ltr"
                className="field pe-4 ps-16 text-left"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute inset-y-1 start-1 rounded-[10px] px-3 text-xs font-semibold text-muted hover:text-fg"
                aria-pressed={showPw}
              >
                {showPw ? "پنهان" : "نمایش"}
              </button>
            </span>
          </label>
          {error ? (
            <p role="alert" className="rounded-[var(--r-md)] bg-sell/10 px-4 py-3 text-sm text-sell ring-1 ring-sell/25">
              {error}
            </p>
          ) : null}
          <Button type="submit" disabled={busy} className="mt-1 h-13 text-base">
            {busy ? "…" : mode === "up" ? "ساخت حساب" : "ورود"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted">
          {mode === "up" ? "قبلاً حساب ساخته‌ای؟" : "حساب نداری؟"}{" "}
          <button type="button" className="font-bold text-gold underline-offset-4 hover:underline" onClick={() => setMode(mode === "up" ? "in" : "up")}>
            {mode === "up" ? "وارد شو" : "حساب تازه بساز"}
          </button>
        </p>
      </main>
    </div>
  );
}
