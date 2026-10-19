import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from "react";
import { LESSONS } from "@/lib/academy";
import { emptyHunt, sanitizeHunt, type HuntProgress } from "@/lib/hunt";
import { asPlan, type PlanId } from "@/lib/plans";
import {
  applyCredit,
  closeSpot,
  normalizePhone,
  openSpot,
  phoneHash,
  type Bias,
  type LedgerEntry,
} from "@/lib/engine";

const KEY = "cryptoyar.v1";
export const DEMO_DUP_HASH = phoneHash("+989120000000");
export const START_MICRO = 1_000_000_000;

export type AnalysisRecord = {
  id: string;
  symbol: string;
  bias: Bias;
  confidence: number;
  entry: number;
  stop: number;
  targets: number[];
  rr: number;
  invalidation: string;
  commentary: string | null;
  reasons: string[];
  provider: "grok" | "rules";
  stale: boolean;
  locked: boolean;
  at: number;
  feedback: "up" | "down" | null;
  interval: string;
};

export type PayOrder = {
  id: string;
  productId: string;
  method: "stars" | "card" | "usdt" | "plan";
  status: "pending_review" | "paid" | "rejected";
  credits: number;
  tracking: string;
  note: string;
  at: number;
};

export type Profile = {
  experience: "new" | "mid" | "pro";
  interest: "spot" | "futures" | "hold";
  risk: "low" | "mid" | "high";
  exchange: string;
};

export type AppState = {
  v: 1;
  onboarded: boolean;
  guestBrowse: boolean;
  needsChannel: boolean;
  channelAt: number | null;
  phoneHash: string | null;
  phoneLast4: string | null;
  duplicatePhone: boolean;
  welcomed: boolean;
  celebrate: boolean;
  profile: Profile | null;
  locale: "fa" | "en";
  theme: "dark" | "light";
  latinDigits: boolean;
  credits: number;
  ledger: LedgerEntry[];
  xp: number;
  streak: number;
  lastCheckin: string | null;
  tour: number | null;
  watchlist: string[];
  alerts: { id: string; symbol: string; op: "above" | "below"; price: number }[];
  seenAlerts: string[];
  analyses: AnalysisRecord[];
  chat: { role: "user" | "yar"; text: string; at: number }[];
  chatDay: string;
  chatFreeUsed: number;
  chatPaidMsgs: number;
  analysisDay: string;
  analysisCount: number;
  paper: {
    cashMicro: number;
    startMicro: number;
    positions: {
      id: string;
      symbol: string;
      qtyMicro: number;
      entryMicro: number;
      costMicro: number;
      openedAt: number;
    }[];
    trades: { id: string; symbol: string; pnlMicro: number; at: number }[];
  };
  lessons: Record<string, { done: boolean; score: number }>;
  proUntil: number | null;
  referralCode: string;
  referralApplied: boolean;
  plan: PlanId;
  planUntil: number | null;
  admin: boolean;
  orders: PayOrder[];
  portfolio: { id: string; symbol: string; qty: number; costUsdt: number }[];
  journal: { id: string; text: string; at: number }[];
  memory: { id: string; fact: string; at: number }[];
  usedPhoneHashes: string[];
  hunt: HuntProgress;
};

function ensureWelcome(state: AppState): AppState {
  if (state.welcomed) return state;
  const led = applyCredit({
    balance: state.credits,
    entries: state.ledger,
    delta: 3,
    reason: "welcome",
    idempotencyKey: "welcome",
    now: 0,
  });
  if (!led.ok || !led.applied) return { ...state, welcomed: true };
  return { ...state, credits: led.balance, ledger: led.entries, welcomed: true };
}

export function freshState(randomCode = true): AppState {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "CY7K2M";
  if (randomCode) {
    code = "CY";
    for (let i = 0; i < 4; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return ensureWelcome({
    v: 1,
    onboarded: true,
    guestBrowse: true,
    needsChannel: false,
    channelAt: null,
    phoneHash: null,
    phoneLast4: null,
    duplicatePhone: false,
    welcomed: false,
    celebrate: false,
    profile: null,
    locale: "fa",
    theme: "dark",
    latinDigits: true,
    credits: 0,
    ledger: [],
    xp: 0,
    streak: 0,
    lastCheckin: null,
    tour: null,
    watchlist: ["BTC", "ETH", "SOL", "TON"],
    alerts: [],
    seenAlerts: [],
    analyses: [],
    chat: [],
    chatDay: "",
    chatFreeUsed: 0,
    chatPaidMsgs: 0,
    analysisDay: "",
    analysisCount: 0,
    paper: { cashMicro: START_MICRO, startMicro: START_MICRO, positions: [], trades: [] },
    lessons: {},
    proUntil: null,
    referralCode: code,
    referralApplied: false,
    plan: "free",
    planUntil: null,
    admin: false,
    orders: [],
    portfolio: [],
    journal: [],
    memory: [],
    usedPhoneHashes: [DEMO_DUP_HASH],
    hunt: emptyHunt(),
  });
}

function sanitize(input: Partial<AppState>): AppState {
  const base = freshState(false);
  const next: AppState = {
    ...base,
    ...input,
    v: 1,
    onboarded: true,
    guestBrowse: true,
    needsChannel: false,
    celebrate: false,
    ledger: Array.isArray(input.ledger) ? input.ledger : [],
    watchlist: Array.isArray(input.watchlist) ? input.watchlist : base.watchlist,
    alerts: Array.isArray(input.alerts) ? input.alerts : [],
    seenAlerts: Array.isArray(input.seenAlerts) ? input.seenAlerts : [],
    analyses: Array.isArray(input.analyses) ? input.analyses : [],
    chat: Array.isArray(input.chat) ? input.chat : [],
    lessons: input.lessons && typeof input.lessons === "object" ? input.lessons : {},
    orders: Array.isArray(input.orders) ? input.orders : [],
    portfolio: Array.isArray(input.portfolio) ? input.portfolio : [],
    journal: Array.isArray(input.journal) ? input.journal : [],
    memory: Array.isArray(input.memory) ? input.memory : [],
    usedPhoneHashes: Array.isArray(input.usedPhoneHashes) ? input.usedPhoneHashes : base.usedPhoneHashes,
    paper: input.paper?.cashMicro != null ? input.paper : base.paper,
    referralCode: input.referralCode || base.referralCode,
    plan: asPlan(input.plan),
    planUntil: typeof input.planUntil === "number" ? input.planUntil : null,
    admin: input.admin === true,
    hunt: sanitizeHunt(input.hunt),
  };
  return ensureWelcome(next);
}

export type Action =
  | { type: "HYDRATE"; state: AppState }
  | { type: "GUEST" }
  | { type: "CONFIRM_CHANNEL"; now: number }
  | { type: "ACCEPT_PHONE"; raw: string; now: number }
  | { type: "SAVE_PROFILE"; profile: Profile }
  | { type: "SKIP_PROFILE" }
  | { type: "DISMISS_CELEBRATE" }
  | { type: "SET_LOCALE"; locale: "fa" | "en" }
  | { type: "SET_THEME"; theme: "dark" | "light" }
  | { type: "SET_LATIN"; latin: boolean }
  | { type: "CHECKIN"; day: string; yesterday: string }
  | { type: "APPLY_LEDGER"; balance: number; entries: LedgerEntry[] }
  | { type: "ADD_ANALYSIS"; record: AnalysisRecord; day: string; countAs: number }
  | { type: "FEEDBACK"; id: string; vote: "up" | "down" }
  | { type: "CHAT_COMMIT"; day: string; freeUsed: number; paidMsgs: number; messages: AppState["chat"] }
  | { type: "OPEN_PAPER"; symbol: string; spendMicro: number; priceMicro: number; now: number }
  | { type: "CLOSE_PAPER"; id: string; priceMicro: number; now: number }
  | { type: "RESET_PAPER" }
  | { type: "TOGGLE_WATCH"; symbol: string }
  | { type: "ADD_ALERT"; symbol: string; op: "above" | "below"; price: number }
  | { type: "REMOVE_ALERT"; id: string }
  | { type: "MARK_ALERT"; id: string }
  | { type: "LESSON"; id: string; score: number }
  | { type: "ADD_ORDER"; order: PayOrder }
  | { type: "REVIEW_ORDER"; id: string; accept: boolean; now: number }
  | { type: "REFERRAL"; code: string; now: number }
  | { type: "ADD_HOLDING"; symbol: string; qty: number; costUsdt: number }
  | { type: "REMOVE_HOLDING"; id: string }
  | { type: "ADD_JOURNAL"; text: string; now: number }
  | { type: "ADD_MEMORY"; fact: string; now: number }
  | { type: "DEL_MEMORY"; id: string }
  | { type: "TOUR"; step: number | null }
  | { type: "NEED_CHANNEL" }
  | { type: "SET_PLAN"; plan: PlanId; planUntil: number | null }
  | { type: "SET_ADMIN"; admin: boolean }
  | { type: "SET_CREDITS"; credits: number; entry?: LedgerEntry }
  | { type: "ADD_XP"; amount: number }
  | { type: "SET_HUNT"; hunt: HuntProgress }
  | { type: "RESET" }
  | {
      type: "MERGE_REMOTE";
      plan: PlanId;
      planUntil: number | null;
      admin: boolean;
      credits: number;
      ledger: LedgerEntry[];
      xp: number;
      streak: number;
      lastCheckin: string | null;
      phoneHash: string | null;
      phoneLast4: string | null;
      locale: "fa" | "en";
      theme: "dark" | "light";
      latinDigits: boolean;
      referralCode: string;
      referralApplied: boolean;
      profile: Profile | null;
      watchlist: string[];
      analyses: AnalysisRecord[];
      journal: AppState["journal"];
      alerts: AppState["alerts"];
      chat: AppState["chat"];
      lessons: AppState["lessons"];
      portfolio: AppState["portfolio"];
      orders: PayOrder[];
      paper: AppState["paper"];
    };

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "HYDRATE":
      return sanitize(action.state);
    case "GUEST":
      return { ...state, guestBrowse: true, onboarded: true };
    case "CONFIRM_CHANNEL":
      return { ...state, needsChannel: false };
    case "ACCEPT_PHONE": {
      const e164 = normalizePhone(action.raw);
      if (!e164) return state;
      const hash = phoneHash(e164);
      return {
        ...state,
        phoneHash: hash,
        phoneLast4: e164.slice(-4),
        duplicatePhone: false,
        usedPhoneHashes: state.usedPhoneHashes.includes(hash) ? state.usedPhoneHashes : [...state.usedPhoneHashes, hash],
      };
    }
    case "SAVE_PROFILE": {
      const fact = `${action.profile.experience}/${action.profile.interest}/${action.profile.risk}/${action.profile.exchange}`;
      return {
        ...state,
        onboarded: true,
        profile: action.profile,
        memory: [{ id: "profile", fact, at: Date.now() }, ...state.memory.filter((m) => m.id !== "profile")],
      };
    }
    case "SKIP_PROFILE":
      return { ...state, onboarded: true };
    case "DISMISS_CELEBRATE":
      return { ...state, celebrate: false };
    case "SET_LOCALE":
      return { ...state, locale: action.locale };
    case "SET_THEME":
      return { ...state, theme: action.theme };
    case "SET_LATIN":
      return { ...state, latinDigits: action.latin };
    case "CHECKIN": {
      if (state.lastCheckin === action.day) return state;
      const streak = state.lastCheckin === action.yesterday ? state.streak + 1 : 1;
      return { ...state, lastCheckin: action.day, streak, xp: state.xp + 15 };
    }
    case "APPLY_LEDGER":
      return { ...state, credits: action.balance, ledger: action.entries };
    case "ADD_ANALYSIS":
      return {
        ...state,
        analyses: [action.record, ...state.analyses],
        analysisDay: action.day,
        analysisCount: state.analysisDay === action.day ? state.analysisCount + action.countAs : action.countAs,
        xp: state.xp + 10,
      };
    case "FEEDBACK":
      return {
        ...state,
        analyses: state.analyses.map((a) => (a.id === action.id ? { ...a, feedback: action.vote } : a)),
      };
    case "CHAT_COMMIT":
      return {
        ...state,
        chatDay: action.day,
        chatFreeUsed: action.freeUsed,
        chatPaidMsgs: action.paidMsgs,
        chat: action.messages.slice(-40),
      };
    case "OPEN_PAPER": {
      const hit = openSpot({
        cashMicro: state.paper.cashMicro,
        spendMicro: action.spendMicro,
        priceMicro: action.priceMicro,
      });
      if (!hit.ok) return state;
      return {
        ...state,
        xp: state.paper.positions.length === 0 && state.paper.trades.length === 0 ? state.xp + 5 : state.xp,
        paper: {
          ...state.paper,
          cashMicro: hit.cashMicro,
          positions: [
            {
              id: `p_${action.now}`,
              symbol: action.symbol,
              qtyMicro: hit.qtyMicro,
              entryMicro: action.priceMicro,
              costMicro: hit.costMicro,
              openedAt: action.now,
            },
            ...state.paper.positions,
          ],
        },
      };
    }
    case "CLOSE_PAPER": {
      const pos = state.paper.positions.find((p) => p.id === action.id);
      if (!pos) return state;
      const hit = closeSpot({
        cashMicro: state.paper.cashMicro,
        qtyMicro: pos.qtyMicro,
        priceMicro: action.priceMicro,
        costMicro: pos.costMicro,
      });
      if (!hit.ok) return state;
      return {
        ...state,
        paper: {
          ...state.paper,
          cashMicro: hit.cashMicro,
          positions: state.paper.positions.filter((p) => p.id !== action.id),
          trades: [{ id: `t_${action.now}`, symbol: pos.symbol, pnlMicro: hit.pnlMicro, at: action.now }, ...state.paper.trades],
        },
      };
    }
    case "RESET_PAPER":
      return {
        ...state,
        paper: { cashMicro: START_MICRO, startMicro: START_MICRO, positions: [], trades: [] },
      };
    case "TOGGLE_WATCH": {
      const has = state.watchlist.includes(action.symbol);
      return {
        ...state,
        watchlist: has ? state.watchlist.filter((s) => s !== action.symbol) : [...state.watchlist, action.symbol],
      };
    }
    case "ADD_ALERT":
      return {
        ...state,
        alerts: [{ id: `a_${Date.now()}`, symbol: action.symbol, op: action.op, price: action.price }, ...state.alerts].slice(0, 30),
      };
    case "REMOVE_ALERT":
      return { ...state, alerts: state.alerts.filter((a) => a.id !== action.id) };
    case "MARK_ALERT":
      return state.seenAlerts.includes(action.id)
        ? state
        : { ...state, seenAlerts: [...state.seenAlerts, action.id], alerts: state.alerts.filter((a) => a.id !== action.id) };
    case "LESSON": {
      if (state.lessons[action.id]?.done) return state;
      const lessons = { ...state.lessons, [action.id]: { done: true, score: action.score } };
      const done = Object.values(lessons).filter((l) => l.done).length;
      const bonus = done === LESSONS.length ? 30 : 0;
      return { ...state, lessons, xp: state.xp + 40 + bonus };
    }
    case "ADD_ORDER":
      return { ...state, orders: [action.order, ...state.orders] };
    case "REVIEW_ORDER": {
      const order = state.orders.find((o) => o.id === action.id);
      if (!order || order.status !== "pending_review") return state;
      const orders: PayOrder[] = state.orders.map((o) =>
        o.id === action.id ? { ...o, status: action.accept ? ("paid" as const) : ("rejected" as const) } : o,
      );
      if (!action.accept) return { ...state, orders };
      let next: AppState = { ...state, orders };
      if (order.productId === "pro") next.proUntil = action.now + 30 * 24 * 60 * 60 * 1000;
      if (order.credits > 0) {
        const led = applyCredit({
          balance: next.credits,
          entries: next.ledger,
          delta: order.credits,
          reason: "purchase",
          idempotencyKey: `order:${order.id}`,
          now: action.now,
        });
        if (led.ok && led.applied) next = { ...next, credits: led.balance, ledger: led.entries };
      }
      return next;
    }
    case "REFERRAL": {
      const code = action.code.trim().toUpperCase();
      if (state.referralApplied || code === state.referralCode || code !== "YAR5") return state;
      return { ...state, referralApplied: true };
    }
    case "ADD_HOLDING":
      return {
        ...state,
        portfolio: [{ id: `h_${Date.now()}`, symbol: action.symbol, qty: action.qty, costUsdt: action.costUsdt }, ...state.portfolio],
      };
    case "REMOVE_HOLDING":
      return { ...state, portfolio: state.portfolio.filter((h) => h.id !== action.id) };
    case "ADD_JOURNAL":
      return { ...state, journal: [{ id: `j_${action.now}`, text: action.text, at: action.now }, ...state.journal].slice(0, 50) };
    case "ADD_MEMORY":
      return { ...state, memory: [{ id: `m_${action.now}`, fact: action.fact, at: action.now }, ...state.memory].slice(0, 30) };
    case "DEL_MEMORY":
      return { ...state, memory: state.memory.filter((m) => m.id !== action.id) };
    case "TOUR":
      return { ...state, tour: action.step };
    case "NEED_CHANNEL":
      return { ...state, needsChannel: false };
    case "SET_PLAN":
      return { ...state, plan: action.plan, planUntil: action.planUntil };
    case "SET_ADMIN":
      return { ...state, admin: action.admin };
    case "ADD_XP":
      return action.amount > 0 ? { ...state, xp: state.xp + Math.min(100, Math.floor(action.amount)) } : state;
    case "SET_CREDITS":
      return {
        ...state,
        credits: action.credits,
        ledger: action.entry ? [...state.ledger.filter((row) => row.idempotencyKey !== action.entry?.idempotencyKey), action.entry] : state.ledger,
      };
    case "SET_HUNT":
      return { ...state, hunt: sanitizeHunt(action.hunt) };
    case "RESET":
      return freshState();
    case "MERGE_REMOTE":
      return {
        ...state,
        onboarded: true,
        plan: action.plan,
        planUntil: action.planUntil,
        admin: action.admin,
        credits: action.credits,
        ledger: action.ledger,
        xp: action.xp,
        streak: action.streak,
        lastCheckin: action.lastCheckin,
        phoneHash: action.phoneHash,
        phoneLast4: action.phoneLast4,
        locale: action.locale,
        theme: action.theme,
        latinDigits: action.latinDigits,
        referralCode: action.referralCode,
        referralApplied: action.referralApplied,
        profile: action.profile,
        watchlist: action.watchlist.length ? action.watchlist : state.watchlist,
        analyses: action.analyses,
        journal: action.journal,
        alerts: action.alerts,
        chat: action.chat,
        lessons: action.lessons,
        portfolio: action.portfolio,
        orders: action.orders,
        paper: action.paper,
      };
    default:
      return state;
  }
}

export function isPro(state: AppState, now = Date.now()): boolean {
  return state.proUntil != null && state.proUntil > now;
}

export function analysisQuote(state: AppState, depth: "quick" | "deep", now = Date.now()): {
  cost: number;
  blocked: "credits" | null;
} {
  const weight = depth === "deep" ? 2 : 1;
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    new Date(now),
  );
  const todayCount = state.analysisDay === day ? state.analysisCount : 0;
  if (isPro(state, now) && todayCount + weight <= 10) return { cost: 0, blocked: null };
  if (state.credits < weight) return { cost: weight, blocked: "credits" };
  return { cost: weight, blocked: null };
}

const Ctx = createContext<{ state: AppState; dispatch: Dispatch<Action>; ready: boolean } | null>(null);

export function AppStore({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => freshState(false));
  const skipWrite = useRef(true);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        if (parsed && parsed.v === 1) dispatch({ type: "HYDRATE", state: parsed });
      }
    } catch {
      /* keep the default profile */
    }
  }, []);
  useEffect(() => {
    if (skipWrite.current) {
      skipWrite.current = false;
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage may be full or blocked */
    }
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch, ready: true }}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("store");
  return ctx;
}
