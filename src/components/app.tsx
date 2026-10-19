import { WhatIf } from "@/components/features/what-if";
import { LuckyWheel } from "@/components/features/lucky-wheel";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { toast, Toaster } from "sonner";
import { AccountSync } from "@/components/account-sync";
import { AuthPanel } from "@/components/auth-panel";
import { BrandMark } from "@/components/icons";
import { ProfileView } from "@/components/onboarding";
import { NavProvider, type TabName, type View } from "@/components/nav";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui";
import { Plans, PlanGate } from "@/components/views/plans";
import { Home } from "@/components/views/home";
import { League } from "@/components/views/league";
import { Market, SymbolView } from "@/components/views/market";
import { Me } from "@/components/views/me";
import { Academy, Alerts, Credits, Journal, Legal, LessonView, Portfolio, Referral, Settings, Track } from "@/components/views/more";
import { Admin } from "@/components/views/admin";
import { Hunt } from "@/components/views/hunt";
import { Yar } from "@/components/views/yar";
import { useI18n } from "@/lib/i18n";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { AppStore, useApp } from "@/lib/store";
import { useBoard } from "@/lib/use-board";
import { captureIncomingRef } from "@/lib/referral-link";
import { captureIncomingDuel } from "@/lib/games-store";

export function App() {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 10_000, retry: 1, refetchOnWindowFocus: false } },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <AppStore>
        <Gate />
      </AppStore>
    </QueryClientProvider>
  );
}

function Gate() {
  const { user, isPending } = useCurrentUserState();
  const booted = useRef(false);
  if (!isPending) booted.current = true;
  useEffect(() => {
    captureIncomingRef();
    captureIncomingDuel();
  }, []);
  // A focus refetch (leaving for the SMS app and coming back) sets isPending
  // again while the visitor is still signed out. Swapping to the splash then
  // unmounts the login form and wipes what they typed.
  if (!booted.current && isPending) {
    return (
      <div className="grid min-h-dvh place-items-center bg-bg text-fg">
        <div className="flex flex-col items-center gap-4">
          <span className="grid size-16 place-items-center rounded-3xl bg-[#04132d]">
            <BrandMark className="h-10 w-10" />
          </span>
          <p className="text-sm tracking-tight">کریپتویار</p>
        </div>
      </div>
    );
  }
  if (!user) return <AuthPanel />;
  return (
    <>
      <AccountSync />
      <Body />
    </>
  );
}

function Body() {
  const { state, dispatch } = useApp();
  const { t } = useI18n();
  const board = useBoard();
  const [stack, setStack] = useState<View[]>([{ name: "home" }]);
  const view = stack[stack.length - 1] ?? { name: "home" as const };

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.lang = state.locale;
    document.documentElement.dir = state.locale === "fa" ? "rtl" : "ltr";
  }, [state.theme, state.locale]);

  useEffect(() => {
    const tickers = board.data?.tickers;
    if (!tickers) return;
    for (const alert of state.alerts) {
      const tk = tickers.find((row) => row.symbol === alert.symbol);
      if (!tk) continue;
      const hit = alert.op === "above" ? tk.price >= alert.price : tk.price <= alert.price;
      if (hit) {
        toast(`${t.alerts.hit}: ${alert.symbol}`);
        dispatch({ type: "MARK_ALERT", id: alert.id });
      }
    }
  }, [board.data?.updatedAt, dispatch, state.alerts, t.alerts.hit]);

  const nav = {
    view,
    canPop: stack.length > 1,
    push: (next: View) => setStack((prev) => [...prev, next]),
    pop: () => setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev)),
    tab: (name: TabName) => setStack([{ name }]),
    openGates: () => setStack((prev) => [...prev, { name: "profile" }]),
  };

  return (
    <NavProvider value={nav}>
      <Shell>
        <div key={viewKey(view)} className="cy-in">
          <Screen view={view} />
        </div>
        {state.tour != null && view.name === "home" ? (
          <div className="fixed inset-x-0 bottom-20 z-20 mx-auto w-[min(100%-2rem,24rem)] rounded-2xl border border-gold/40 bg-surface p-4 shadow-lg md:bottom-6">
            <p className="text-sm">{t.tour[state.tour] ?? t.tour[0]}</p>
            <div className="mt-3 flex gap-2">
              <Button
                onClick={() => dispatch({ type: "TOUR", step: state.tour != null && state.tour >= 3 ? null : (state.tour ?? 0) + 1 })}
              >
                {state.tour >= 3 ? t.tourDone : t.tourNext}
              </Button>
              <Button variant="ghost" onClick={() => dispatch({ type: "TOUR", step: null })}>
                {t.gate.skip}
              </Button>
            </div>
          </div>
        ) : null}
      </Shell>
      <Toaster theme={state.theme} position="top-center" />
    </NavProvider>
  );
}

function viewKey(view: View): string {
  if (view.name === "symbol") return `symbol-${view.symbol}`;
  if (view.name === "lesson") return `lesson-${view.id}`;
  return view.name;
}

function Screen({ view }: { view: View }) {
  switch (view.name) {
    case "home":
      return <Home />;
    case "market":
      return <Market />;
    case "symbol":
      return <SymbolView symbol={view.symbol} />;
    case "yar":
      return <Yar />;
    case "league":
      return (
        <PlanGate feature="league">
          <League />
        </PlanGate>
      );
    case "me":
      return <Me />;
    case "profile":
      return <ProfileView />;
    case "plans":
      return <Plans />;
    case "academy":
      return <Academy />;
    case "lesson":
      return <LessonView id={view.id} />;
    case "credits":
      return <Credits />;
    case "alerts":
      return (
        <PlanGate feature="alerts">
          <Alerts />
        </PlanGate>
      );
    case "journal":
      return (
        <PlanGate feature="journal">
          <Journal />
        </PlanGate>
      );
    case "track":
      return <Track />;
    case "settings":
      return <Settings />;
    case "referral":
      return <Referral />;
    case "portfolio":
      return (
        <PlanGate feature="portfolio">
          <Portfolio />
        </PlanGate>
      );
    case "legal":
      return <Legal />;
    case "admin":
      return <Admin />;
    case "hunt":
      return <Hunt />;
    case "whatif":
      return (
        <div className="flex flex-col gap-4">
          <WhatIf />
        </div>
      );
    case "wheel":
      return <LuckyWheel />;
    default:
      return <Home />;
  }
}
