import { o as __toESM } from "../_runtime.mjs";
import { i as require_react, n as QueryClientProvider, r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CmQmZaYA.mjs";
import { b as tradeLevels, d as moodKey, f as normalizePhone, h as quickBias, i as allows, l as evaluateSignal, n as WAIT_NOTE_EN, r as WAIT_NOTE_FA, t as PLAN_RULES, u as mistakeFlags, y as trackStats } from "./plans-CjLC-vWL.mjs";
import { cn as _enum, gn as object, un as array, yn as string } from "../_libs/@better-auth/core+[...].mjs";
import { a as decideReview, d as requestOrder, f as tapHeader, i as createSsrRpc, o as listReviews, r as archiveAccount, s as loadAccount, t as adjustCredits, u as requestMembership } from "./account.functions-B5sIWrZW.mjs";
import { i as signOut, t as authClient } from "./client-IWHfIGH2.mjs";
import { a as hasGateSessionMarker } from "./server-CVTIX0Sl.mjs";
import { $ as formatSignedPct, A as IconMarket, B as IconTrophy, C as IconDiamond, D as IconGift, E as IconFileText, F as IconSettings, G as SignalCard, H as IconWallet, I as IconShare, J as cn, K as Skeleton, L as IconShieldCheck, M as IconReferral, N as IconScale, O as IconHome, P as IconSearch, Q as formatPx, R as IconSparkles, S as IconCredits, T as IconExternalLink, U as LESSONS, V as IconUsers, W as PageHead, X as formatIrt, Y as formatCompact, Z as formatNumber, _ as IconChevronLeft, a as Button, at as tehranDay, b as IconClose, c as CreditPill, d as IconBell, et as formatUsdt, f as IconCalculator, g as IconCheckCircle, h as IconCheck, i as BrandMark, it as priceToMicro, j as IconProfile, k as IconLock, l as EmptyState, m as IconChartUp, n as AuthPanel, nt as isPro, o as Card, ot as useApp, p as IconChartDown, q as analysisQuote, r as BiasWord, rt as previousTehranDay, s as ChoiceRow, st as useI18n, t as AppStore, tt as formatWhen, u as IconAnalysis, v as IconChevronRight, w as IconEducation, x as IconCopy, y as IconClock, z as IconStar } from "./auth-panel-DbqNSkv-.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C4aI_HEu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Coin marks from CoinCap. Prices still come from the market server. */
var ICON = "https://assets.coincap.io/assets/icons";
function coin(symbol, name, nameFa) {
	return {
		symbol,
		name,
		nameFa,
		icon: `${ICON}/${symbol.toLowerCase()}@2x.png`
	};
}
var COINS = {
	BTC: coin("BTC", "Bitcoin", "بیت‌کوین"),
	ETH: coin("ETH", "Ethereum", "اتریوم"),
	SOL: coin("SOL", "Solana", "سولانا"),
	BNB: coin("BNB", "BNB", "بی‌ان‌بی"),
	XRP: coin("XRP", "XRP", "ریپل"),
	TON: coin("TON", "Toncoin", "تون"),
	DOGE: coin("DOGE", "Dogecoin", "دوج"),
	ADA: coin("ADA", "Cardano", "کاردانو"),
	AVAX: coin("AVAX", "Avalanche", "آوالانچ"),
	TRX: coin("TRX", "TRON", "ترون"),
	LTC: coin("LTC", "Litecoin", "لایت‌کوین"),
	LINK: coin("LINK", "Chainlink", "چین‌لینک"),
	DOT: coin("DOT", "Polkadot", "پولکادات"),
	ATOM: coin("ATOM", "Cosmos", "کازماس"),
	UNI: coin("UNI", "Uniswap", "یونی‌سواپ"),
	NEAR: coin("NEAR", "NEAR", "نیر"),
	APT: coin("APT", "Aptos", "آپتوس"),
	SUI: coin("SUI", "Sui", "سوی"),
	ARB: coin("ARB", "Arbitrum", "آربیتروم"),
	OP: coin("OP", "Optimism", "آپتیمیزم"),
	FIL: coin("FIL", "Filecoin", "فایل‌کوین"),
	SHIB: coin("SHIB", "Shiba Inu", "شیبا"),
	POL: coin("POL", "Polygon", "پالیگان")
};
function coinOf(symbol) {
	return COINS[symbol] ?? {
		symbol,
		name: symbol,
		nameFa: symbol,
		icon: ""
	};
}
function CoinFace({ symbol, className }) {
	const coin = coinOf(symbol);
	const [failed, setFailed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-surface-2", className),
		children: !failed && coin.icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: coin.icon,
			alt: "",
			className: "size-full object-cover",
			onError: () => setFailed(true)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-semibold text-gold",
			children: symbol.slice(0, 1)
		})
	});
}
function DayRange({ low, high, price }) {
	const span = high - low;
	const pct = span <= 0 ? 50 : Math.min(100, Math.max(0, (price - low) / span * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "relative mt-1.5 block h-1 overflow-hidden rounded-full bg-surface-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute inset-y-0 start-0 rounded-full bg-gold/80",
			style: { width: `${pct}%` }
		})
	});
}
function LiveNum({ value, className, children }) {
	const prev = (0, import_react.useRef)(value);
	const [dir, setDir] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (prev.current === value) return;
		setDir(value > prev.current ? "up" : "down");
		prev.current = value;
		const timer = window.setTimeout(() => setDir(null), 700);
		return () => window.clearTimeout(timer);
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("num", dir === "up" && "tick-up", dir === "down" && "tick-down", className),
		children
	});
}
var LBANK_URL = "https://lbank.com/ref/5F8VZ";
var COOLDOWN_MS = 864e5;
var KEY$1 = (id) => `cy.lbank.dismissed.${id}`;
var COPY = {
	signal: {
		title: "این سیگنال را واقعی معامله کن",
		body: "تحلیلت آماده است؛ اگر قانعت کرد، در صرافی اجرایش کن.",
		icon: IconSparkles
	},
	move: {
		title: "از این حرکت جا نمان",
		body: "بازار در حال حرکت است؛ حساب صرافی‌ات را از قبل آماده داشته باش.",
		icon: IconChartUp
	},
	league: {
		title: "سود واقعی بگیر",
		body: "در لیگ کاغذی تمرین کردی؛ وقتی آماده بودی با مبلغ کم شروع کن.",
		icon: IconTrophy
	},
	lesson: {
		title: "وقت عمل",
		body: "درس را تمام کردی؛ حالا آموخته‌ها را با حجم کوچک امتحان کن.",
		icon: IconEducation
	},
	home: {
		title: "حساب صرافی نداری؟",
		body: "با لینک کریپتویار در LBank ثبت‌نام کن.",
		icon: IconWallet
	},
	me: {
		title: "صرافی پیشنهادی کریپتویار",
		body: "ثبت‌نام در LBank با لینک اختصاصی ما.",
		icon: IconWallet
	},
	plans: {
		title: "صرافی پیشنهادی",
		body: "برای معامله واقعی می‌توانی از LBank استفاده کنی.",
		icon: IconWallet
	},
	referral: {
		title: "دوستانت را به صرافی هم ببر",
		body: "ثبت‌نام در LBank با لینک کریپتویار.",
		icon: IconWallet
	}
};
/** Reads whether this placement was dismissed within the cooldown window (client-only). */
function useDismissed(id, dismissible) {
	const [hidden, setHidden] = (0, import_react.useState)(dismissible);
	(0, import_react.useEffect)(() => {
		if (!dismissible) return;
		try {
			const at = Number(localStorage.getItem(KEY$1(id)) || 0);
			setHidden(Date.now() - at < COOLDOWN_MS);
		} catch {
			setHidden(false);
		}
	}, [id, dismissible]);
	const dismiss = () => {
		try {
			localStorage.setItem(KEY$1(id), String(Date.now()));
		} catch {}
		setHidden(true);
	};
	return {
		hidden,
		dismiss
	};
}
/**
* LBank signup banner. `when` lets callers gate it on an app-state trigger
* (e.g. after N analyses); dismissing hides that placement for 24h.
*/
function LBankBanner({ context, when = true, compact = false, dismissible = !compact, className }) {
	const { hidden, dismiss } = useDismissed(context, dismissible);
	if (!when || hidden) return null;
	const copy = COPY[context];
	const Icon = copy.icon;
	if (compact) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		"aria-label": "LBank",
		className: cn("glass-card flex items-center gap-3 p-3", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "icon-chip size-10 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: copy.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "جایزه ثبت‌نام به تتر (USDT)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: LBANK_URL,
				target: "_blank",
				rel: "noopener sponsored",
				className: "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[var(--r-md)] bg-gold px-3 text-sm font-bold text-ink hover:bg-gold-2",
				children: ["ثبت‌نام", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconExternalLink, { className: "size-4" })]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		"aria-label": "LBank",
		className: cn("card-hero cy-in relative p-4 md:p-5", className),
		children: [
			dismissible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: dismiss,
				"aria-label": "بستن",
				className: "absolute top-2.5 end-2.5 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconClose, { className: "size-4" })
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 pe-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-chip shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold tracking-wide text-gold",
							children: "LBank · همکار کریپتویار"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-0.5 text-lg font-extrabold leading-snug",
							children: copy.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-6 text-muted",
							children: copy.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-6 text-fg",
							children: "با ثبت‌نام از این لینک، از جایزه ثبت‌نام LBank به تتر (USDT) بهره‌مند شو."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: LBANK_URL,
				target: "_blank",
				rel: "noopener sponsored",
				className: "mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--r-md)] bg-gold px-5 text-[0.9375rem] font-bold text-ink shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--gold)_80%,transparent)] transition-colors hover:bg-gold-2",
				children: ["ثبت‌نام در LBank", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconExternalLink, { className: "size-[18px]" })]
			})
		]
	});
}
/** Pure logic for the engagement features (no React, no storage). */
var DAY_MS = 864e5;
var XP_REWARD = {
	analysis: 10,
	lesson: 40,
	checkin: 15,
	predict: 5,
	predictWin: 25,
	spin: 0,
	referral: 30,
	leagueTrade: 10,
	duel: 20
};
var LEVELS = [
	{
		min: 0,
		fa: "تازه‌کار",
		en: "Rookie"
	},
	{
		min: 100,
		fa: "کنجکاو",
		en: "Curious"
	},
	{
		min: 300,
		fa: "معامله‌گر",
		en: "Trader"
	},
	{
		min: 700,
		fa: "تحلیلگر",
		en: "Analyst"
	},
	{
		min: 1500,
		fa: "حرفه‌ای",
		en: "Pro"
	},
	{
		min: 3e3,
		fa: "کوسه",
		en: "Shark"
	},
	{
		min: 6e3,
		fa: "نهنگ",
		en: "Whale"
	}
];
function levelOf(xp) {
	const safe = Math.max(0, Math.floor(xp));
	let index = 0;
	for (let i = 0; i < LEVELS.length; i++) if (safe >= LEVELS[i].min) index = i;
	const cur = LEVELS[index];
	const next = LEVELS[index + 1] ?? null;
	const progress = next ? Math.round((safe - cur.min) / (next.min - cur.min) * 100) : 100;
	return {
		index,
		level: index + 1,
		name: cur,
		next,
		progress,
		toNext: next ? next.min - safe : 0
	};
}
function canPredict(list, today) {
	return !list.some((p) => p.day === today);
}
/** Resolve once 24h have passed. A flat price counts as a loss (no free wins). */
function resolvePrediction(p, price, now) {
	if (p.result || !(price > 0) || now - p.at < 864e5) return p;
	const win = p.dir === "up" ? price > p.price : price < p.price;
	return {
		...p,
		result: {
			price,
			win,
			at: now
		}
	};
}
/** Consecutive resolved wins counting back from the latest resolved pick. */
function predictionStreak(list) {
	const resolved = list.filter((p) => p.result).sort((a, b) => b.at - a.at);
	let n = 0;
	for (const p of resolved) if (p.result?.win) n++;
	else break;
	return n;
}
function predictionScore(list) {
	const resolved = list.filter((p) => p.result);
	const wins = resolved.filter((p) => p.result?.win).length;
	return {
		played: resolved.length,
		wins,
		rate: resolved.length ? Math.round(wins / resolved.length * 100) : null
	};
}
/** Real prizes only: XP (synced with the account) and a badge. Credits / Plus can't be granted client-side. */
var WHEEL_PRIZES = [
	{
		id: "xp5",
		xp: 5,
		fa: "۵ امتیاز",
		en: "5 XP"
	},
	{
		id: "xp10",
		xp: 10,
		fa: "۱۰ امتیاز",
		en: "10 XP"
	},
	{
		id: "xp15",
		xp: 15,
		fa: "۱۵ امتیاز",
		en: "15 XP"
	},
	{
		id: "xp25",
		xp: 25,
		fa: "۲۵ امتیاز",
		en: "25 XP"
	},
	{
		id: "xp5b",
		xp: 5,
		fa: "۵ امتیاز",
		en: "5 XP"
	},
	{
		id: "xp50",
		xp: 50,
		fa: "۵۰ امتیاز",
		en: "50 XP"
	},
	{
		id: "xp10b",
		xp: 10,
		fa: "۱۰ امتیاز",
		en: "10 XP"
	},
	{
		id: "lucky",
		xp: 20,
		badge: "lucky",
		fa: "نشان خوش‌شانس + ۲۰",
		en: "Lucky badge + 20"
	}
];
function canSpin(lastSpinDay, today) {
	return lastSpinDay !== today;
}
/** Map a random number in [0,1) to a prize index (uniform slices). */
function pickPrize(rand) {
	return Math.floor(Math.min(.999999, Math.max(0, rand)) * WHEEL_PRIZES.length);
}
var WHATIF_PERIODS = [
	{
		id: "1w",
		days: 7,
		fa: "۱ هفته",
		en: "1 week"
	},
	{
		id: "1m",
		days: 30,
		fa: "۱ ماه",
		en: "1 month"
	},
	{
		id: "3m",
		days: 90,
		fa: "۳ ماه",
		en: "3 months"
	},
	{
		id: "1y",
		days: 365,
		fa: "۱ سال",
		en: "1 year"
	}
];
/** Candle close at (or the first one after) `days` before the last candle; null if history is too short. */
function closeDaysAgo(bars, days) {
	if (bars.length < 2) return null;
	const target = bars[bars.length - 1].time - days * 86400;
	if (bars[0].time > target + 86400) return null;
	let best = null;
	for (const b of bars) if (b.time >= target) {
		best = b;
		break;
	}
	return best;
}
function availablePeriods(bars) {
	return WHATIF_PERIODS.filter((p) => closeDaysAgo(bars, p.days) != null).map((p) => p.id);
}
function whatIf(bars, amount, days) {
	const from = closeDaysAgo(bars, days);
	const to = bars[bars.length - 1];
	if (!from || !to || !(amount > 0) || !(from.close > 0)) return null;
	const qty = amount / from.close;
	const value = qty * to.close;
	const pnl = value - amount;
	return {
		from,
		to,
		qty,
		value,
		pnl,
		pct: pnl / amount * 100
	};
}
function makeDuelCode(rand = Math.random) {
	const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	let s = "D";
	for (let i = 0; i < 5; i++) s += a[Math.floor(rand() * 32)];
	return s;
}
function createDuel(code, role, startEquity, now) {
	return {
		code,
		role,
		start: now,
		end: now + 7 * DAY_MS,
		startEquity
	};
}
function duelStatus(d, equity, now) {
	const pct = d.startEquity > 0 ? (equity - d.startEquity) / d.startEquity * 100 : 0;
	const left = Math.max(0, d.end - now);
	return {
		pct: Math.round(pct * 100) / 100,
		done: left === 0,
		daysLeft: Math.ceil(left / DAY_MS)
	};
}
var SYMBOLS = [
	"BTC",
	"ETH",
	"SOL",
	"BNB",
	"XRP",
	"TON",
	"DOGE",
	"ADA",
	"AVAX",
	"TRX",
	"LTC",
	"LINK",
	"DOT",
	"ATOM",
	"UNI",
	"NEAR",
	"APT",
	"SUI",
	"ARB",
	"OP",
	"FIL",
	"SHIB",
	"POL"
];
var CandleInput = object({
	symbol: string().trim().toUpperCase(),
	interval: _enum([
		"15m",
		"1h",
		"4h",
		"1d"
	])
});
var AnalysisInput = CandleInput.extend({
	locale: _enum(["fa", "en"]),
	depth: _enum(["quick", "deep"]),
	context: string().max(700).optional()
});
var ChatInput = object({
	locale: _enum(["fa", "en"]),
	message: string().trim().min(1).max(600),
	history: array(object({
		role: _enum(["user", "yar"]),
		text: string().max(800)
	})).max(8),
	context: string().max(700).optional()
});
var getMarketBoard = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("1fcf6e276d679a7521ea540c3afd54ce6198b4bf5555851dc3a6105868d6c77a"));
var getCandles = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((input) => {
	const parsed = CandleInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	const symbol = parsed.data.symbol.replace(/USDT$/, "");
	if (!SYMBOLS.includes(symbol)) throw new Error("VALIDATION");
	return {
		symbol,
		interval: parsed.data.interval
	};
}).handler(createSsrRpc("a0ea1f5b875b2f08f4572a635121a23fc1666e0f661d516a28ddaab54ad782aa"));
var createAnalysis = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = AnalysisInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	const symbol = parsed.data.symbol.replace(/USDT$/, "");
	if (!SYMBOLS.includes(symbol)) throw new Error("VALIDATION");
	return {
		...parsed.data,
		symbol
	};
}).handler(createSsrRpc("25b2dee73b89d7e4be9c90b536f8b3f799a1de4333d0899861cd46a7119e2777"));
var chatWithYar = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = ChatInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("3d581a9be4f3c8f0efb9d2b532277cf94d30081a96f54679a18085a1b5644131"));
function useBoard() {
	return useQuery({
		queryKey: ["board"],
		queryFn: () => getMarketBoard(),
		refetchInterval: 2e4
	});
}
function useCandles(symbol, interval) {
	return useQuery({
		queryKey: [
			"candles",
			symbol,
			interval
		],
		queryFn: () => getCandles({ data: {
			symbol,
			interval
		} }),
		enabled: Boolean(symbol)
	});
}
/** "What if I had bought" — uses real daily candles only; periods without history are not offered. */
function WhatIf({ initialSymbol = "BTC", lockSymbol = false }) {
	const { locale, latin } = useI18n();
	const fa = locale !== "en";
	const [symbol, setSymbol] = (0, import_react.useState)(initialSymbol);
	const [amount, setAmount] = (0, import_react.useState)("100");
	const [period, setPeriod] = (0, import_react.useState)(null);
	const q = useCandles(symbol, "1d");
	const real = q.data && !q.data.stale && q.data.source === "binance" ? q.data.candles : [];
	const periods = (0, import_react.useMemo)(() => availablePeriods(real), [real]);
	const active = period && periods.includes(period) ? period : periods[0] ?? null;
	const days = WHATIF_PERIODS.find((p) => p.id === active)?.days ?? 0;
	const result = active ? whatIf(real, Number(amount), days) : null;
	const up = (result?.pnl ?? 0) >= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: fa ? "ماشین‌حساب «اگر خریده بودم»" : "What-if calculator"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "section-title mt-0.5",
				children: fa ? "اگر آن موقع خریده بودی، الان چقدر داشتی؟" : "If you had bought back then…"
			})] }),
			!lockSymbol ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1",
				children: Object.keys(COINS).slice(0, 10).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": s === symbol,
					onClick: () => setSymbol(s),
					className: cn("flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium ring-1 ring-inset", s === symbol ? "bg-gold-soft ring-gold/60" : "text-muted ring-[var(--border)]"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, {
						symbol: s,
						className: "size-5"
					}), s]
				}, s))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-2 block text-sm font-semibold",
					children: fa ? "مبلغ (تتر)" : "Amount (USDT)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					dir: "ltr",
					inputMode: "decimal",
					value: amount,
					onChange: (e) => setAmount(e.target.value.replace(/[^\d.]/g, "")),
					className: "field num text-left"
				})]
			}),
			q.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-11" }) : periods.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: fa ? "دادهٔ تاریخی واقعی برای این نماد در دسترس نیست." : "No real price history for this coin right now."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "seg",
				children: WHATIF_PERIODS.filter((p) => periods.includes(p.id)).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-on": p.id === active,
					onClick: () => setPeriod(p.id),
					children: fa ? p.fa : p.en
				}, p.id))
			}),
			result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("card-hero p-5 text-center", up ? "" : ""),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: fa ? `${formatNumber(Number(amount), locale, latin, 0)} تتر ${symbol}، ${WHATIF_PERIODS.find((p) => p.id === active)?.fa} پیش` : `${amount} USDT of ${symbol}, ${WHATIF_PERIODS.find((p) => p.id === active)?.en} ago`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("num mt-2 text-4xl font-extrabold", up ? "text-buy" : "text-sell"),
						children: formatNumber(result.value, locale, latin, 2)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: cn("num mt-1 text-lg font-bold", up ? "text-buy" : "text-sell"),
						children: [
							formatSignedPct(result.pct, locale, latin),
							" (",
							up ? "+" : "",
							formatNumber(result.pnl, locale, latin, 2),
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex items-center justify-center gap-1.5 text-base font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSparkles, { className: "size-5" }), up ? fa ? "وای! بازار به صبورها جایزه داد 🚀" : "Wow — patience paid off 🚀" : fa ? "این بار صبر کردن برنده بود 😅" : "Waiting won this time 😅"]
					})
				]
			}) : null,
			result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
				context: "move",
				compact: true
			}) : null
		]
	});
}
var KEY = "cy.games.v1";
var DUEL_PARAM = "duel";
var EMPTY = {
	predictions: [],
	lastSpinDay: null,
	spins: [],
	badges: [],
	duels: [],
	pendingDuel: null
};
var listeners = /* @__PURE__ */ new Set();
function read() {
	if (typeof window === "undefined") return EMPTY;
	try {
		const raw = localStorage.getItem(KEY);
		return raw ? {
			...EMPTY,
			...JSON.parse(raw)
		} : EMPTY;
	} catch {
		return EMPTY;
	}
}
function updateGames(fn) {
	const next = fn(read());
	try {
		localStorage.setItem(KEY, JSON.stringify(next));
	} catch {}
	listeners.forEach((l) => l());
}
function useGames() {
	const [state, setState] = (0, import_react.useState)(EMPTY);
	(0, import_react.useEffect)(() => {
		const sync = () => setState(read());
		sync();
		listeners.add(sync);
		window.addEventListener("storage", sync);
		return () => {
			listeners.delete(sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	return [state, (0, import_react.useCallback)(updateGames, [])];
}
/** Client-only: remember an incoming ?duel= code so the duel screen can offer to join it. */
function captureIncomingDuel() {
	if (typeof window === "undefined") return;
	const code = new URLSearchParams(window.location.search).get(DUEL_PARAM);
	if (code && /^D[A-Z0-9]{5}$/.test(code)) updateGames((s) => ({
		...s,
		pendingDuel: code
	}));
}
function addBadge(s, id) {
	return s.badges.includes(id) ? s : {
		...s,
		badges: [...s.badges, id]
	};
}
var SLICE = 360 / WHEEL_PRIZES.length;
var COLORS = ["#11295a", "#18346c"];
/** One spin per Tehran day. Prizes are XP (synced to the account) and a badge — nothing else is granted. */
function LuckyWheel() {
	const { locale } = useI18n();
	const fa = locale !== "en";
	const { dispatch } = useApp();
	const [games, update] = useGames();
	const [angle, setAngle] = (0, import_react.useState)(0);
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const [won, setWon] = (0, import_react.useState)(null);
	const today = tehranDay();
	const can = canSpin(games.lastSpinDay, today);
	function spin() {
		if (!can || spinning) return;
		const idx = pickPrize(Math.random());
		const target = 2160 + (360 - (idx * SLICE + SLICE / 2));
		setSpinning(true);
		setWon(null);
		setAngle((a) => a - a % 360 + target);
		update((s) => ({
			...s,
			lastSpinDay: today
		}));
		window.setTimeout(() => {
			const prize = WHEEL_PRIZES[idx];
			setSpinning(false);
			setWon(idx);
			dispatch({
				type: "ADD_XP",
				amount: prize.xp
			});
			update((s) => {
				const next = {
					...s,
					spins: [{
						day: today,
						prizeId: prize.id
					}, ...s.spins].slice(0, 30)
				};
				return prize.badge ? addBadge(next, prize.badge) : next;
			});
			toast(fa ? `🎉 بردی: ${prize.fa}` : `🎉 You won: ${prize.en}`);
		}, 4200);
	}
	const gradient = `conic-gradient(${WHEEL_PRIZES.map((_, i) => `${COLORS[i % 2]} ${i * SLICE}deg ${(i + 1) * SLICE}deg`).join(", ")})`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex flex-col items-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: fa ? "گردونهٔ روزانه" : "Daily wheel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mt-0.5",
					children: fa ? "هر روز یک بار بچرخان" : "One spin a day"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative size-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "absolute -top-1 left-1/2 z-10 -translate-x-1/2 border-x-[12px] border-t-[20px] border-x-transparent border-t-gold drop-shadow"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative size-full rounded-full ring-4 ring-gold/60",
					style: {
						background: gradient,
						transform: `rotate(${angle}deg)`,
						transition: spinning ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none"
					},
					children: [WHEEL_PRIZES.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "absolute left-1/2 top-1/2 origin-left text-[11px] font-bold text-fg",
						style: {
							transform: `rotate(${i * SLICE + SLICE / 2 - 90}deg) translateX(38px)`,
							width: 84
						},
						children: [
							p.badge ? "⭐ " : "",
							p.xp,
							" XP"
						]
					}, p.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink shadow-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconGift, { className: "size-7" })
					})]
				})]
			}),
			won != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg font-extrabold text-gold",
				role: "status",
				children: fa ? `جایزه‌ات: ${WHEEL_PRIZES[won].fa}` : `Prize: ${WHEEL_PRIZES[won].en}`
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "w-full",
				onClick: spin,
				disabled: !can || spinning,
				children: spinning ? fa ? "در حال چرخش…" : "Spinning…" : can ? fa ? "بچرخان" : "Spin" : fa ? "فردا دوباره بیا" : "Come back tomorrow"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs text-muted",
				children: fa ? "جایزه‌ها امتیاز تجربه (XP) و نشان‌اند." : "Prizes are XP and badges."
			})
		]
	});
}
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
function profileFrom(remote) {
	if (!remote.experience || !remote.interest || !remote.risk || !remote.exchange) return null;
	if (remote.experience !== "new" && remote.experience !== "mid" && remote.experience !== "pro") return null;
	if (remote.interest !== "spot" && remote.interest !== "futures" && remote.interest !== "hold") return null;
	if (remote.risk !== "low" && remote.risk !== "mid" && remote.risk !== "high") return null;
	return {
		experience: remote.experience,
		interest: remote.interest,
		risk: remote.risk,
		exchange: remote.exchange
	};
}
function analysesFrom(remote) {
	const rows = [];
	for (const row of remote.analyses) try {
		const parsed = JSON.parse(row.payload);
		if (parsed && parsed.id && parsed.symbol) rows.push(parsed);
	} catch {}
	return rows;
}
function AccountSync() {
	const user = useCurrentUser();
	const { state, dispatch } = useApp();
	const userId = user?.id ?? null;
	const ready = (0, import_react.useRef)(false);
	const stateRef = (0, import_react.useRef)(state);
	stateRef.current = state;
	(0, import_react.useEffect)(() => {
		if (!userId) return;
		let cancel = false;
		ready.current = false;
		loadAccount().then((remote) => {
			if (cancel) return;
			const profile = profileFrom(remote);
			dispatch({
				type: "MERGE_REMOTE",
				plan: remote.plan,
				planUntil: remote.planUntil,
				admin: remote.isAdmin,
				credits: remote.credits,
				ledger: remote.ledger,
				xp: remote.xp,
				streak: remote.streak,
				lastCheckin: remote.lastCheckin,
				phoneHash: remote.phoneHash,
				phoneLast4: remote.phoneLast4,
				locale: remote.locale,
				theme: remote.theme,
				latinDigits: remote.latinDigits,
				referralCode: remote.referralCode,
				referralApplied: remote.referralApplied,
				profile,
				watchlist: remote.watchlist,
				analyses: analysesFrom(remote),
				journal: remote.journal,
				alerts: remote.alerts,
				chat: remote.chat,
				lessons: remote.lessons,
				portfolio: remote.holdings,
				orders: remote.orders.flatMap((row) => {
					if (row.method !== "stars" && row.method !== "card" && row.method !== "usdt" && row.method !== "plan") return [];
					if (row.status !== "pending_review" && row.status !== "paid" && row.status !== "rejected") return [];
					return [{
						id: row.id,
						productId: row.productId,
						method: row.method,
						status: row.status,
						credits: row.credits,
						tracking: row.tracking,
						note: row.note,
						at: row.at
					}];
				}),
				paper: {
					cashMicro: remote.paperCash,
					startMicro: remote.paperStart,
					positions: remote.positions,
					trades: remote.trades
				}
			});
			ready.current = true;
		}).catch(() => {
			ready.current = true;
		});
		return () => {
			cancel = true;
		};
	}, [dispatch, userId]);
	(0, import_react.useEffect)(() => {
		if (!userId || !ready.current) return;
		const snapshot = stateRef.current;
		const timer = window.setTimeout(() => {
			const current = stateRef.current;
			if (current !== snapshot && current.credits === snapshot.credits) {}
			archiveAccount({ data: {
				xp: current.xp,
				streak: current.streak,
				lastCheckin: current.lastCheckin,
				phoneHash: current.phoneHash,
				phoneLast4: current.phoneLast4,
				experience: current.profile?.experience ?? null,
				interest: current.profile?.interest ?? null,
				risk: current.profile?.risk ?? null,
				exchange: current.profile?.exchange ?? null,
				locale: current.locale,
				theme: current.theme,
				latinDigits: current.latinDigits,
				referralCode: current.referralCode,
				referralApplied: current.referralApplied,
				paperCash: current.paper.cashMicro,
				paperStart: current.paper.startMicro,
				watchlist: current.watchlist,
				analyses: current.analyses.slice(0, 40).map((row) => ({
					id: row.id,
					symbol: row.symbol,
					payload: JSON.stringify(row).slice(0, 4e3)
				})),
				journal: current.journal.slice(0, 50),
				alerts: current.alerts,
				chat: current.chat.slice(-40),
				positions: current.paper.positions,
				trades: current.paper.trades.slice(0, 40),
				lessons: current.lessons,
				holdings: current.portfolio
			} }).catch(() => void 0);
		}, 800);
		return () => window.clearTimeout(timer);
	}, [state, userId]);
	return null;
}
var NavCtx = (0, import_react.createContext)(null);
function NavProvider({ value, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavCtx.Provider, {
		value,
		children
	});
}
function useNav() {
	const ctx = (0, import_react.useContext)(NavCtx);
	if (!ctx) throw new Error("nav");
	return ctx;
}
function ProfileView() {
	const { t } = useI18n();
	const { pop } = useNav();
	const { state, dispatch } = useApp();
	const [phone, setPhone] = (0, import_react.useState)("");
	const [phoneError, setPhoneError] = (0, import_react.useState)(null);
	const [profile, setProfile] = (0, import_react.useState)(state.profile ?? {
		experience: "new",
		interest: "spot",
		risk: "mid",
		exchange: t.gate.exchanges[0]
	});
	function save() {
		if (phone.trim()) {
			if (!normalizePhone(phone)) {
				setPhoneError(t.gate.phoneBad);
				return;
			}
			dispatch({
				type: "ACCEPT_PHONE",
				raw: phone,
				now: Date.now()
			});
		} else if (!state.phoneHash) {
			setPhoneError(t.gate.phoneBad);
			return;
		}
		dispatch({
			type: "SAVE_PROFILE",
			profile
		});
		toast(t.profilePage.saved);
		pop();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.profilePage.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.profilePage.hint
			}),
			state.phoneLast4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "num text-sm text-gold",
				children: [
					t.me.phone,
					" ····",
					state.phoneLast4
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				dir: "ltr",
				inputMode: "tel",
				value: phone,
				onChange: (e) => setPhone(e.target.value),
				placeholder: t.gate.phonePh,
				className: "num min-h-11 field px-3"
			}),
			phoneError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-sell",
				children: phoneError
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.gate.exp
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceRow, {
				value: profile.experience,
				onChange: (id) => setProfile({
					...profile,
					experience: id
				}),
				options: [
					{
						id: "new",
						label: t.gate.expOpt.new
					},
					{
						id: "mid",
						label: t.gate.expOpt.mid
					},
					{
						id: "pro",
						label: t.gate.expOpt.pro
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.gate.interest
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceRow, {
				value: profile.interest,
				onChange: (id) => setProfile({
					...profile,
					interest: id
				}),
				options: [
					{
						id: "spot",
						label: t.gate.intOpt.spot
					},
					{
						id: "futures",
						label: t.gate.intOpt.futures
					},
					{
						id: "hold",
						label: t.gate.intOpt.hold
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.gate.risk
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceRow, {
				value: profile.risk,
				onChange: (id) => setProfile({
					...profile,
					risk: id
				}),
				options: [
					{
						id: "low",
						label: t.gate.riskOpt.low
					},
					{
						id: "mid",
						label: t.gate.riskOpt.mid
					},
					{
						id: "high",
						label: t.gate.riskOpt.high
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.gate.exchange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceRow, {
				value: profile.exchange,
				onChange: (id) => setProfile({
					...profile,
					exchange: id
				}),
				options: t.gate.exchanges.map((name) => ({
					id: name,
					label: name
				}))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: save,
				children: t.profilePage.save
			})
		]
	});
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var TABS = [
	{
		id: "home",
		icon: IconHome
	},
	{
		id: "market",
		icon: IconMarket
	},
	{
		id: "yar",
		icon: IconAnalysis
	},
	{
		id: "league",
		icon: IconTrophy
	},
	{
		id: "me",
		icon: IconProfile
	}
];
function Shell({ children }) {
	const { t } = useI18n();
	const { state, dispatch } = useApp();
	const { view, tab, pop, canPop, push } = useNav();
	const active = view.name === "symbol" ? "market" : TABS.some((item) => item.id === view.name) ? view.name : "me";
	function onBrand() {
		tapHeader().then((res) => {
			if (res.admin) {
				dispatch({
					type: "SET_ADMIN",
					admin: true
				});
				toast(t.admin.unlocked);
			}
		}).catch(() => void 0);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-transparent text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-xl focus:bg-gold focus:px-4 focus:py-2 focus:text-ink",
				children: "رفتن به محتوا"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex min-h-dvh max-w-7xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-e border-[var(--hair)] px-4 py-6 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mb-8 flex items-center px-2",
							onClick: onBrand,
							"aria-label": "کریپتویار",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/brand/lockup-h.jpg",
								alt: "",
								className: "h-9 w-auto rounded-md"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "main",
							className: "flex flex-col gap-1",
							children: TABS.map((item) => {
								const Icon = item.icon;
								const on = active === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => tab(item.id),
									"aria-current": on ? "page" : void 0,
									className: "side-item",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), t.nav[item.id]]
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => push({ name: "credits" }),
							className: "glass-card mt-6 flex items-center gap-3 p-3 text-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "icon-chip size-10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCredits, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow block",
									children: t.me.credits
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "num text-lg font-bold",
									children: state.credits
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-auto border-t border-[var(--hair)] px-1 pt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
						className: "appbar sticky top-0 z-40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex h-16 w-full max-w-lg items-center gap-2 px-4 md:max-w-4xl md:px-8",
							children: [
								canPop ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": t.back,
									onClick: pop,
									className: "inline-flex size-11 items-center justify-center rounded-full bg-surface text-fg ring-1 ring-[var(--border)] transition-colors hover:bg-surface-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronRight, { className: "size-5 rtl:-scale-x-100" })
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onBrand,
									className: "min-w-0 flex-1 md:hidden",
									"aria-label": "کریپتویار",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/brand/lockup-h.jpg",
										alt: "کریپتویار",
										className: "h-8 w-auto max-w-full rounded-md object-contain object-right"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden flex-1 md:block" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => push({ name: "credits" }),
									className: "rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditPill, { value: state.credits })
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						id: "main",
						className: "mx-auto w-full min-w-0 max-w-lg flex-1 px-4 pt-5 pb-nav md:max-w-4xl md:px-8 md:pt-8 md:pb-12",
						children
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "tabs",
				className: "tabbar fixed inset-x-0 bottom-0 z-30 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid max-w-md grid-cols-5",
					children: TABS.map((item) => {
						const Icon = item.icon;
						const on = active === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => tab(item.id),
							"aria-current": on ? "page" : void 0,
							className: "tab-item isolate",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-[22px]" }), t.nav[item.id]]
						}, item.id);
					})
				})
			})
		]
	});
}
var ORDER = [
	"free",
	"plus",
	"pro"
];
function Plans() {
	const { t } = useI18n();
	const { pop } = useNav();
	const { state, dispatch } = useApp();
	async function choose(plan) {
		const res = await requestMembership({ data: { plan } }).catch(() => null);
		if (!res?.ok) {
			toast(t.yar.failed);
			return;
		}
		dispatch({
			type: "ADD_ORDER",
			order: {
				id: res.id,
				productId: plan,
				method: "plan",
				status: "pending_review",
				credits: 0,
				tracking: res.tracking,
				note: "",
				at: Date.now()
			}
		});
		toast(t.plans.sent);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.plans.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.plans.note
			}),
			ORDER.map((id, index) => {
				const rule = PLAN_RULES[id];
				const on = state.plan === id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "cy-in",
					style: { animationDelay: `${index * 70}ms` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: cn("relative", id === "pro" && "card-hero", on && "border-gold"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "flex items-center gap-2 text-xl font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "icon-chip size-10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconDiamond, { className: "size-5" })
									}), t.plans[id]]
								}), on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink",
									children: t.plans.current
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-base leading-7 text-muted",
								children: id === "free" ? t.plans.freeBody : id === "plus" ? t.plans.plusBody : t.plans.proBody
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "num mt-2 text-xs text-muted",
								children: [
									rule.analysesPerDay,
									" / ",
									t.yar.proFree
								]
							}),
							id !== "free" && !on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-4 w-full",
								onClick: () => void choose(id),
								children: t.plans.choose
							}) : null
						]
					})
				}, id);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
				context: "plans",
				compact: true,
				className: "mt-2 opacity-95"
			})
		]
	});
}
function PlanGate({ feature, children }) {
	const { t } = useI18n();
	const { push } = useNav();
	const { state } = useApp();
	if (allows(state.plan, feature)) return children;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cy-in flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: t.plans.locked
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.plans.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => push({ name: "plans" }),
				children: t.plans.title
			})
		]
	});
}
var SYMBOL = "BTC";
/** Daily BTC up/down pick for the next 24h; resolved from the live price. */
function PredictionCard() {
	const { locale, latin } = useI18n();
	const { dispatch } = useApp();
	const board = useBoard();
	const [games, update] = useGames();
	const price = board.data?.tickers.find((tk) => tk.symbol === SYMBOL)?.price ?? null;
	const today = tehranDay();
	const fa = locale !== "en";
	(0, import_react.useEffect)(() => {
		if (price == null) return;
		const now = Date.now();
		if (!games.predictions.filter((p) => !p.result && now - p.at >= 864e5).length) return;
		let wonXp = 0;
		update((s) => {
			let next = s;
			const predictions = s.predictions.map((p) => {
				const r = resolvePrediction(p, price, now);
				if (r.result && !p.result && r.result.win) {
					wonXp += XP_REWARD.predictWin;
					next = addBadge(next, "predictor");
				}
				return r;
			});
			next = {
				...next,
				predictions
			};
			if (predictionStreak(predictions) >= 3) next = addBadge(next, "oracle");
			return next;
		});
		if (wonXp) {
			dispatch({
				type: "ADD_XP",
				amount: wonXp
			});
			toast(fa ? `پیش‌بینی‌ات درست بود! +${wonXp} امتیاز` : `Your call was right! +${wonXp} XP`);
		}
	}, [
		price,
		games.predictions,
		update,
		dispatch,
		fa
	]);
	const open = games.predictions.find((p) => !p.result);
	const can = canPredict(games.predictions, today) && !open;
	const streak = predictionStreak(games.predictions);
	const score = predictionScore(games.predictions);
	const history = [...games.predictions].sort((a, b) => b.at - a.at).slice(0, 6);
	function pick(dir) {
		if (price == null || !can) return;
		update((s) => ({
			...s,
			predictions: [{
				day: today,
				symbol: SYMBOL,
				dir,
				price,
				at: Date.now()
			}, ...s.predictions].slice(0, 60)
		}));
		dispatch({
			type: "ADD_XP",
			amount: XP_REWARD.predict
		});
		toast(fa ? `ثبت شد! فردا همین ساعت نتیجه را می‌بینی. +${XP_REWARD.predict}` : `Locked in! Check back in 24h. +${XP_REWARD.predict}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: fa ? "چالش روزانه" : "Daily challenge"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mt-0.5",
					children: fa ? "بیت‌کوین تا فردا بالا می‌رود یا پایین؟" : "BTC in 24h: up or down?"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "num text-2xl font-extrabold text-gold",
						children: streak
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: fa ? "برد پیاپی" : "win streak"
					})]
				})]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-[var(--r-md)] bg-bg-2 p-3 ring-1 ring-inset ring-[var(--border)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconClock, { className: "size-6 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm leading-6",
					children: [
						fa ? "انتخاب امروزت: " : "Your pick: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
							className: open.dir === "up" ? "text-buy" : "text-sell",
							children: open.dir === "up" ? fa ? "بالا" : "Up" : fa ? "پایین" : "Down"
						}),
						fa ? " از قیمت " : " from ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num font-bold",
							children: formatPx(open.price, locale, latin)
						}),
						fa ? " — نتیجه ۲۴ ساعت بعد." : " — result in 24h."
					]
				})]
			}) : can ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: price == null,
					onClick: () => pick("up"),
					className: "flex min-h-14 items-center justify-center gap-2 rounded-[var(--r-md)] bg-buy/15 text-base font-bold text-buy ring-1 ring-inset ring-buy/35 transition-colors hover:bg-buy/25 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChartUp, { className: "size-6" }), fa ? "بالا" : "Up"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: price == null,
					onClick: () => pick("down"),
					className: "flex min-h-14 items-center justify-center gap-2 rounded-[var(--r-md)] bg-sell/15 text-base font-bold text-sell ring-1 ring-inset ring-sell/35 transition-colors hover:bg-sell/25 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChartDown, { className: "size-6" }), fa ? "پایین" : "Down"]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: fa ? "پیش‌بینی امروز ثبت شده؛ فردا دوباره بیا." : "Today's pick is in. Come back tomorrow."
			}),
			price != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted",
				children: [
					fa ? "قیمت فعلی: " : "Now: ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num",
						children: formatPx(price, locale, latin)
					}),
					score.rate != null ? ` · ${fa ? "درصد برد" : "win rate"} ${score.rate}% (${score.wins}/${score.played})` : ""
				]
			}) : null,
			history.some((p) => p.result) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex gap-1.5",
				"aria-label": fa ? "نتایج اخیر" : "Recent results",
				children: history.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					title: p.day,
					className: cn("grid size-8 place-items-center rounded-full ring-1 ring-inset", !p.result ? "text-muted ring-[var(--border)]" : p.result.win ? "bg-buy/15 text-buy ring-buy/40" : "bg-sell/15 text-sell ring-sell/40"),
					children: !p.result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconClock, { className: "size-4" }) : p.result.win ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheckCircle, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconClose, { className: "size-4" })
				}, p.at))
			}) : null
		]
	});
}
function Home$1() {
	const { t, locale, latin } = useI18n();
	const { state, dispatch } = useApp();
	const { push, tab } = useNav();
	const board = useBoard();
	const tickers = board.data?.tickers ?? [];
	const fear = board.data?.fear ?? null;
	const mood = t.mood[moodKey(fear)];
	const ranked = [...tickers].sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)).slice(0, 5);
	const rows = state.analyses.filter((a) => a.locked).map((a) => {
		const price = tickers.find((tk) => tk.symbol === a.symbol)?.price ?? null;
		return price == null ? {
			outcome: "open",
			r: null
		} : evaluateSignal(a, price);
	});
	const stats = trackStats(rows);
	const day = tehranDay();
	const checked = state.lastCheckin === day;
	const level = Math.floor(state.xp / 100) + 1;
	const into = state.xp % 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5 md:gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display",
				children: t.hello
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 flex items-center gap-2 text-base text-muted",
				children: [board.data && !board.data.stale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot" }) : null, mood]
			})] }),
			tickers[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => push({
					name: "symbol",
					symbol: tickers[0].symbol
				}),
				className: "cy-in card-hero block w-full p-5 text-start md:p-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, {
								symbol: tickers[0].symbol,
								className: "size-10"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-semibold",
								children: locale === "fa" ? coinOf(tickers[0].symbol).nameFa : tickers[0].symbol
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "num block text-xs text-muted",
								children: [tickers[0].symbol, "/USDT"]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("num rounded-full px-3 py-1 text-sm font-bold", tickers[0].changePct >= 0 ? "bg-buy/15 text-buy" : "bg-sell/15 text-sell"),
							children: formatSignedPct(tickers[0].changePct, locale, latin)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveNum, {
						value: tickers[0].price,
						className: "mt-5 block text-[2.5rem] font-extrabold leading-none md:text-5xl",
						children: formatPx(tickers[0].price, locale, latin)
					}),
					tickers[0].high > tickers[0].low ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative h-2 rounded-full bg-bg-2 ring-1 ring-inset ring-[var(--border)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-gold ring-4 ring-gold/25",
								style: { insetInlineStart: `calc(${Math.max(0, Math.min(100, (tickers[0].price - tickers[0].low) / (tickers[0].high - tickers[0].low) * 100))}% - 7px)` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "num mt-2 flex justify-between text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPx(tickers[0].low, locale, latin) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPx(tickers[0].high, locale, latin) })]
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: t.guide
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, { context: "home" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2 md:grid-cols-8",
				children: [
					{
						label: t.nav.market,
						icon: IconMarket,
						go: () => tab("market"),
						lock: false
					},
					{
						label: t.nav.yar,
						icon: IconAnalysis,
						go: () => tab("yar"),
						lock: false
					},
					{
						label: t.nav.league,
						icon: IconTrophy,
						go: () => allows(state.plan, "league") ? tab("league") : push({ name: "plans" }),
						lock: !allows(state.plan, "league")
					},
					{
						label: t.me.academy,
						icon: IconEducation,
						go: () => push({ name: "academy" }),
						lock: false
					},
					{
						label: t.me.journal,
						icon: IconFileText,
						go: () => allows(state.plan, "journal") ? push({ name: "journal" }) : push({ name: "plans" }),
						lock: !allows(state.plan, "journal")
					},
					{
						label: t.me.plans,
						icon: IconDiamond,
						go: () => push({ name: "plans" }),
						lock: false
					},
					{
						label: locale === "en" ? "What if?" : "اگر خریده بودم",
						icon: IconCalculator,
						go: () => push({ name: "whatif" }),
						lock: false
					},
					{
						label: locale === "en" ? "Daily wheel" : "گردونه",
						icon: IconGift,
						go: () => push({ name: "wheel" }),
						lock: false
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: item.go,
					className: "glass-card relative flex min-h-[6rem] flex-col items-center justify-center gap-2 px-1 text-center text-xs font-semibold leading-tight",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "icon-chip",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
						item.lock ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute top-2 end-2 inline-flex items-center gap-0.5 rounded-full bg-gold px-1.5 py-0.5 text-[10px] font-bold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLock, { className: "size-3" }), t.plans.plus]
						}) : null
					]
				}, item.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t.level,
								" ",
								level
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "num",
								children: [
									t.xp,
									" ",
									state.xp
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2.5 overflow-hidden rounded-full bg-bg-2 ring-1 ring-inset ring-[var(--border)]",
							role: "progressbar",
							"aria-valuenow": into,
							"aria-valuemin": 0,
							"aria-valuemax": 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-gradient-to-l from-gold to-gold-2",
								style: { width: `${into}%` }
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num text-2xl font-extrabold text-gold",
							children: state.streak
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: t.streak
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "surface",
						className: "px-3",
						disabled: checked,
						onClick: () => dispatch({
							type: "CHECKIN",
							day,
							yesterday: previousTehranDay()
						}),
						children: checked ? t.checked : t.checkin
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PredictionCard, {}),
			board.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24 w-36" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24 w-36" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-24 w-36" })
				]
			}) : board.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: t.offline
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				onClick: () => void board.refetch(),
				children: t.retry
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-scrollbar -mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0",
				children: [tickers.slice(0, 6).map((tk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => push({
						name: "symbol",
						symbol: tk.symbol
					}),
					className: "min-w-36 snap-start glass-card px-3.5 py-3.5 text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, { symbol: tk.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "num text-sm font-bold",
								children: tk.symbol
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveNum, {
							value: tk.price,
							className: "mt-2 block text-lg font-bold",
							children: formatPx(tk.price, locale, latin)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("num text-xs font-semibold", tk.changePct >= 0 ? "text-buy" : "text-sell"),
							children: formatSignedPct(tk.changePct, locale, latin)
						})
					]
				}, tk.symbol)), board.data?.usdtIrt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => tab("market"),
					className: "min-w-36 glass-card px-3 py-3 text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: t.market.usdt
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num mt-1 text-base font-semibold",
							children: formatIrt(board.data.usdtIrt, locale, latin)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: board.data.stale ? t.stale : t.live
						})
					]
				}) : null]
			}),
			board.data?.xauUsd || board.data?.brent != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [board.data?.xauUsd ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => tab("market"),
					className: "glass-card px-3 py-3 text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: t.market.xau
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "num mt-1 text-base font-semibold",
						children: formatNumber(board.data.xauUsd, locale, latin, 0)
					})]
				}) : null, board.data?.brent != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => tab("market"),
					className: "glass-card px-3 py-3 text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: t.market.oil
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "num mt-1 text-base font-semibold",
						children: formatNumber(board.data.brent, locale, latin, 2)
					})]
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 flex items-end justify-between gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title",
						children: t.watch
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: t.watchHint
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2.5 md:grid-cols-2",
					children: ranked.map((tk) => {
						const q = quickBias(tk.changePct);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => push({
								name: "symbol",
								symbol: tk.symbol
							}),
							className: "text-start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalCard, {
								symbol: tk.symbol,
								bias: q.bias,
								confidence: q.confidence,
								note: locale === "en" ? q.en : q.fa
							})
						}, tk.symbol);
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => push({ name: "track" }),
				className: "text-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "section-title flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChartUp, { className: "size-5" }), t.track]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted",
							children: board.data?.stale ? t.stale : t.live
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm font-medium text-gold",
						children: t.trackHonest
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 grid grid-cols-3 gap-2 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: t.winRate
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "num text-xl font-extrabold",
								children: stats.winRate == null ? "—" : `${stats.winRate}%`
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: t.avgR
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "num text-xl font-extrabold",
								children: stats.avgR ?? "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: t.dd
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "num text-xl font-extrabold",
								children: stats.maxDd
							})] })
						]
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => tab("yar"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSparkles, { className: "size-5" }), t.analyze]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => tab("league"),
					children: t.paperCta
				})]
			})
		]
	});
}
var W = 1080;
var H = 1350;
var NAVY = "#020f2a";
var GOLD = "#ffc21a";
var FG = "#f7f4ec";
var MUTED = "#b3bfd6";
var FONT = "\"Vazirmatn Variable\", \"Inter Variable\", sans-serif";
function loadImage(src) {
	return new Promise((resolve) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = () => resolve(null);
		img.src = src;
	});
}
function roundRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
async function renderCard(spec) {
	if (typeof document === "undefined") return null;
	await document.fonts?.ready;
	const c = document.createElement("canvas");
	c.width = W;
	c.height = H;
	const ctx = c.getContext("2d");
	if (!ctx) return null;
	const bg = ctx.createLinearGradient(0, 0, W, H);
	bg.addColorStop(0, "#0b2350");
	bg.addColorStop(1, NAVY);
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, W, H);
	const glow = ctx.createRadialGradient(W, 0, 0, W, 0, 700);
	glow.addColorStop(0, "rgba(255,194,26,0.28)");
	glow.addColorStop(1, "rgba(255,194,26,0)");
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, W, H);
	const logo = await loadImage("/brand/lockup-h.jpg");
	if (logo) {
		const lh = 84;
		const lw = logo.width / logo.height * lh;
		ctx.drawImage(logo, 1e3 - lw, 80, lw, lh);
	}
	ctx.direction = "rtl";
	ctx.textAlign = "right";
	ctx.fillStyle = GOLD;
	ctx.font = `700 40px ${FONT}`;
	ctx.fillText(spec.kicker, 1e3, 260);
	ctx.fillStyle = FG;
	ctx.font = `800 104px ${FONT}`;
	ctx.fillText(spec.title, 1e3, 380);
	if (spec.badge) {
		ctx.font = `800 48px ${FONT}`;
		const tw = ctx.measureText(spec.badge.text).width + 64;
		ctx.fillStyle = spec.badge.color + "33";
		roundRect(ctx, 80, 300, tw, 92, 46);
		ctx.fill();
		ctx.fillStyle = spec.badge.color;
		ctx.textAlign = "center";
		ctx.fillText(spec.badge.text, 80 + tw / 2, 362);
		ctx.textAlign = "right";
	}
	let y = 460;
	for (const row of spec.rows) {
		ctx.fillStyle = "rgba(255,255,255,0.05)";
		roundRect(ctx, 80, y, 920, 136, 32);
		ctx.fill();
		ctx.strokeStyle = "rgba(170,196,255,0.18)";
		ctx.lineWidth = 2;
		ctx.stroke();
		ctx.fillStyle = MUTED;
		ctx.font = `600 38px ${FONT}`;
		ctx.fillText(row.label, 960, y + 84);
		ctx.fillStyle = row.color ?? FG;
		ctx.font = `800 56px ${FONT}`;
		ctx.textAlign = "left";
		ctx.direction = "ltr";
		ctx.fillText(row.value, 120, y + 88);
		ctx.textAlign = "right";
		ctx.direction = "rtl";
		y += 160;
	}
	ctx.fillStyle = GOLD;
	roundRect(ctx, 80, 1140, 920, 120, 36);
	ctx.fill();
	ctx.fillStyle = "#1a1406";
	ctx.font = `800 40px ${FONT}`;
	ctx.textAlign = "center";
	ctx.direction = "ltr";
	ctx.fillText(spec.footer, W / 2, 1215);
	return new Promise((resolve) => c.toBlob((b) => resolve(b), "image/png"));
}
/** Share the PNG via the native sheet when files are supported; otherwise download it. */
async function shareOrDownload(blob, filename, text) {
	const file = new File([blob], filename, { type: "image/png" });
	const nav = navigator;
	if (typeof nav.share === "function" && nav.canShare?.({ files: [file] })) try {
		await nav.share({
			files: [file],
			text
		});
		return "shared";
	} catch (err) {
		if (err?.name === "AbortError") return "cancelled";
	}
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
	return "downloaded";
}
function referralLink(code) {
	return `${typeof window === "undefined" ? "https://mycryptoyar.grok.me" : window.location.origin}/?ref=${encodeURIComponent(code)}`;
}
/**
* 7-day paper-trading duel. There is no server sync for duels: each side tracks
* its own league performance locally and shares a stats card to compare.
*/
function DuelCard({ equityMicro }) {
	const { locale, latin } = useI18n();
	const fa = locale !== "en";
	const { state, dispatch } = useApp();
	const [games, update] = useGames();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const now = Date.now();
	const duel = games.duels.find((d) => now < d.end + 2592e5) ?? null;
	const st = duel ? duelStatus(duel, equityMicro, now) : null;
	const link = duel ? `${referralLink(state.referralCode)}&${DUEL_PARAM}=${duel.code}` : "";
	function start(code, role) {
		update((s) => addBadge({
			...s,
			pendingDuel: null,
			duels: [createDuel(code, role, equityMicro, Date.now()), ...s.duels].slice(0, 10)
		}, "duelist"));
		dispatch({
			type: "ADD_XP",
			amount: XP_REWARD.duel
		});
		toast(fa ? "دوئل ۷ روزه شروع شد! ⚔️" : "7-day duel started! ⚔️");
	}
	async function shareCard() {
		if (!duel || !st) return;
		setBusy(true);
		const blob = await renderCard({
			kicker: fa ? "دوئل لیگ کاغذی · کریپتویار" : "Paper duel · Cryptoyar",
			title: fa ? `دوئل ${duel.code}` : `Duel ${duel.code}`,
			badge: {
				text: formatSignedPct(st.pct, "en", true),
				color: st.pct >= 0 ? "#3ddc84" : "#ff6b63"
			},
			rows: [
				{
					label: fa ? "بازدهی من" : "My return",
					value: formatSignedPct(st.pct, "en", true),
					color: st.pct >= 0 ? "#3ddc84" : "#ff6b63"
				},
				{
					label: fa ? "روزهای باقی‌مانده" : "Days left",
					value: String(st.daysLeft)
				},
				{
					label: fa ? "بازدهی تو؟" : "Your return?",
					value: "?",
					color: "#ffc21a"
				}
			],
			footer: link.replace(/^https?:\/\//, "")
		}).catch(() => null);
		setBusy(false);
		if (blob) await shareOrDownload(blob, `cryptoyar-duel-${duel.code}.png`, `${fa ? "بیا دوئل کنیم:" : "Duel me:"} ${link}`);
	}
	async function copy() {
		await navigator.clipboard?.writeText(link).catch(() => void 0);
		toast(fa ? "لینک دوئل کپی شد" : "Duel link copied");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-chip shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconUsers, { className: "size-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: fa ? "دوئل با دوست" : "Duel a friend"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mt-0.5",
					children: fa ? "۷ روز رقابت در لیگ کاغذی" : "7-day paper-trading duel"
				})] })]
			}),
			games.pendingDuel && !duel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[var(--r-md)] bg-gold-soft p-3 ring-1 ring-inset ring-gold/40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: fa ? `دوستت تو را به دوئل ${games.pendingDuel} دعوت کرده!` : `You were invited to duel ${games.pendingDuel}!`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-3 w-full",
					onClick: () => start(games.pendingDuel, "guest"),
					children: fa ? "قبول دوئل" : "Accept duel"
				})]
			}) : null,
			duel && st ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[var(--r-md)] bg-bg-2 p-3 ring-1 ring-inset ring-[var(--border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: fa ? "بازدهی تو" : "Your return"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("num text-2xl font-extrabold", st.pct >= 0 ? "text-buy" : "text-sell"),
							children: formatSignedPct(st.pct, locale, latin)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[var(--r-md)] bg-bg-2 p-3 ring-1 ring-inset ring-[var(--border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: st.done ? fa ? "وضعیت" : "Status" : fa ? "روز باقی‌مانده" : "Days left"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num text-2xl font-extrabold",
							children: st.done ? fa ? "تمام شد" : "Done" : st.daysLeft
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "num text-xs text-muted",
					dir: "ltr",
					children: link
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: () => void copy(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCopy, { className: "size-5" }), fa ? "کپی لینک" : "Copy link"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => void shareCard(),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShare, { className: "size-5" }), fa ? "کارت مقایسه" : "Share card"]
					})]
				})
			] }) : !games.pendingDuel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => start(makeDuelCode(), "host"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTrophy, { className: "size-5" }), fa ? "ساخت دوئل و دعوت دوست" : "Start a duel"]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: fa ? "هر نفر عملکرد خودش را روی دستگاه خودش می‌بیند؛ برای مقایسه، کارت نتیجه را برای هم بفرستید." : "Each player tracks their own result on their device; swap result cards to compare."
			})
		]
	});
}
var BENCH = [
	{
		name: "آرام",
		pnl: 6.4
	},
	{
		name: "صبر",
		pnl: 2.1
	},
	{
		name: "شب‌رو",
		pnl: .6
	},
	{
		name: "شتاب",
		pnl: -1.8
	},
	{
		name: "دفتر",
		pnl: -4.2
	}
];
function League() {
	const { t, locale, latin } = useI18n();
	const { state, dispatch } = useApp();
	const board = useBoard();
	const [symbol, setSymbol] = (0, import_react.useState)("BTC");
	const [amount, setAmount] = (0, import_react.useState)("100");
	const tickers = board.data?.tickers ?? [];
	let equity = state.paper.cashMicro;
	for (const pos of state.paper.positions) {
		const px = tickers.find((tk) => tk.symbol === pos.symbol)?.price;
		if (!px) continue;
		equity += Number(BigInt(pos.qtyMicro) * BigInt(priceToMicro(px)) / 1000000n);
	}
	const pnl = (equity - state.paper.startMicro) / state.paper.startMicro * 100;
	const rows = [{
		name: t.you,
		pnl,
		mine: true
	}, ...BENCH.map((b) => ({
		name: b.name,
		pnl: b.pnl,
		mine: false
	}))].sort((a, b) => b.pnl - a.pnl);
	function buy() {
		const tk = tickers.find((row) => row.symbol === symbol);
		const usdt = Number(amount);
		if (!tk || !Number.isFinite(usdt) || usdt <= 0) {
			toast(t.league.bad);
			return;
		}
		const before = state.paper.positions.length;
		dispatch({
			type: "OPEN_PAPER",
			symbol,
			spendMicro: Math.round(usdt * 1e6),
			priceMicro: priceToMicro(tk.price),
			now: Date.now()
		});
		if (before === state.paper.positions.length && state.paper.cashMicro < Math.round(usdt * 1e6)) toast(t.league.bad);
		else dispatch({
			type: "ADD_XP",
			amount: XP_REWARD.leagueTrade
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, { title: t.league.title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.league.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: t.league.cash
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "num text-lg font-semibold",
						children: formatUsdt(state.paper.cashMicro, locale, latin)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: t.league.equity
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "num text-lg font-semibold",
						children: formatUsdt(equity, locale, latin)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: t.league.pnl
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("num text-lg font-semibold", pnl >= 0 ? "text-buy" : "text-sell"),
						children: formatSignedPct(pnl, locale, latin)
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-muted",
				children: t.league.spotOnly
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: symbol,
						onChange: (e) => setSymbol(e.target.value),
						className: "min-h-11 field px-2 text-sm",
						children: tickers.map((tk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: tk.symbol }, tk.symbol))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						dir: "ltr",
						inputMode: "decimal",
						value: amount,
						onChange: (e) => setAmount(e.target.value),
						"aria-label": t.league.amount,
						className: "num min-h-11 min-w-0 flex-1 field px-3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: buy,
						children: t.league.open
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: t.league.positions
			}),
			state.paper.positions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t.league.empty }) : state.paper.positions.map((pos) => {
				const px = tickers.find((tk) => tk.symbol === pos.symbol)?.price ?? pos.entryMicro / 1e6;
				const openPnl = Number(BigInt(pos.qtyMicro) * BigInt(priceToMicro(px)) / 1000000n) - pos.costMicro;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: pos.symbol
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("num text-sm", openPnl >= 0 ? "text-buy" : "text-sell"),
							children: formatUsdt(openPnl, locale, latin)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => dispatch({
							type: "CLOSE_PAPER",
							id: pos.id,
							priceMicro: priceToMicro(px),
							now: Date.now()
						}),
						children: t.league.close
					})]
				}, pos.id);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: t.league.board
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-2",
				children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("flex items-center gap-3 rounded-2xl border px-3 py-3", row.mine ? "bg-gold/10 shadow-[inset_0_0_0_0.5px_var(--gold)]" : "bg-surface"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num w-6 text-muted",
							children: index + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1 font-semibold",
							children: row.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("num", row.pnl >= 0 ? "text-buy" : "text-sell"),
							children: formatSignedPct(row.pnl, locale, latin)
						})
					]
				}, row.name))
			}),
			state.paper.trades.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: t.league.history
			}), state.paper.trades.slice(0, 8).map((trade) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: trade.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("num", trade.pnlMicro >= 0 ? "text-buy" : "text-sell"),
					children: formatUsdt(trade.pnlMicro, locale, latin)
				})]
			}, trade.id))] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				onClick: () => dispatch({ type: "RESET_PAPER" }),
				children: t.league.reset
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DuelCard, { equityMicro: equity }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
				context: "league",
				when: state.paper.trades.some((tr) => tr.pnlMicro > 0) || state.paper.positions.length > 0 && pnl > 0
			})
		]
	});
}
function CandleChart({ candles, levels }) {
	const ref = (0, import_react.useRef)(null);
	const { t } = useI18n();
	(0, import_react.useEffect)(() => {
		if (!ref.current || candles.length < 2) return;
		let dead = false;
		let chart = null;
		(async () => {
			const lc = await import("../_libs/lightweight-charts.mjs").then((n) => n.t);
			if (dead || !ref.current) return;
			const style = getComputedStyle(document.documentElement);
			const pick = (name) => style.getPropertyValue(name).trim();
			const instance = lc.createChart(ref.current, {
				autoSize: true,
				layout: {
					background: {
						type: lc.ColorType.Solid,
						color: "transparent"
					},
					textColor: pick("--muted"),
					fontFamily: "Vazirmatn Variable, Inter Variable, sans-serif"
				},
				grid: {
					vertLines: { color: pick("--border") },
					horzLines: { color: pick("--border") }
				},
				rightPriceScale: { borderColor: pick("--border") },
				timeScale: {
					borderColor: pick("--border"),
					timeVisible: true,
					secondsVisible: false
				}
			});
			const series = instance.addSeries(lc.CandlestickSeries, {
				upColor: pick("--buy"),
				downColor: pick("--sell"),
				wickUpColor: pick("--buy"),
				wickDownColor: pick("--sell"),
				borderVisible: false
			});
			series.setData(candles.map((c) => ({
				time: c.time,
				open: c.open,
				high: c.high,
				low: c.low,
				close: c.close
			})));
			const line = (price, color) => {
				series.createPriceLine({
					price,
					color,
					lineWidth: 1,
					lineStyle: 2,
					axisLabelVisible: true,
					title: ""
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
	}, [
		candles,
		levels?.entry,
		levels?.stop,
		levels?.targets
	]);
	if (candles.length < 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-8 text-center text-sm text-muted",
		children: t.emptyChart
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "h-72 w-full",
		dir: "ltr"
	});
}
function Market() {
	const { t, locale, latin } = useI18n();
	const { push } = useNav();
	const board = useBoard();
	const [seg, setSeg] = (0, import_react.useState)("crypto");
	const [sort, setSort] = (0, import_react.useState)("move");
	const [q, setQ] = (0, import_react.useState)("");
	const tickers = (0, import_react.useMemo)(() => {
		const next = [...(board.data?.tickers ?? []).filter((tk) => {
			const coin = coinOf(tk.symbol);
			const needle = q.trim().toLowerCase();
			if (!needle) return true;
			return tk.symbol.toLowerCase().includes(needle) || coin.name.toLowerCase().includes(needle) || coin.nameFa.includes(q.trim());
		})];
		if (sort === "vol") next.sort((a, b) => b.volumeQuote - a.volumeQuote);
		else if (sort === "az") next.sort((a, b) => a.symbol.localeCompare(b.symbol));
		else next.sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct));
		return next;
	}, [
		board.data?.tickers,
		q,
		sort
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: t.market.title,
			extra: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5 text-xs text-muted",
				children: [board.data?.stale ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot" }), board.data?.stale ? t.stale : t.live]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "seg mb-3",
			children: [
				"crypto",
				"toman",
				"goods"
			].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSeg(id),
				className: "text-sm",
				"data-on": seg === id,
				children: t.market[id]
			}, id))
		}),
		seg !== "goods" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "relative mb-3 block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: t.market.search
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSearch, { className: "pointer-events-none absolute inset-y-0 start-3.5 my-auto size-5 text-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: t.market.search,
						className: "field ps-11"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-scrollbar mb-4 flex gap-2 overflow-x-auto",
				children: [
					["move", t.market.movers],
					["vol", t.market.byVol],
					["az", t.market.byName]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSort(id),
					"aria-pressed": sort === id,
					className: cn("min-h-10 shrink-0 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors", sort === id ? "bg-gold-soft text-fg ring-gold/60" : "text-muted ring-[var(--border)] hover:text-fg"),
					children: label
				}, id))
			}),
			tickers.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 grid grid-cols-4 gap-1.5 sm:grid-cols-6",
				children: tickers.slice(0, 12).map((tk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => push({
						name: "symbol",
						symbol: tk.symbol
					}),
					className: "flex h-14 flex-col items-center justify-center rounded-[var(--r-sm)] px-0.5 text-fg ring-1 ring-inset transition-transform active:scale-95",
					style: {
						background: tk.changePct >= 0 ? `color-mix(in srgb, var(--buy) ${Math.min(40, 12 + Math.abs(tk.changePct) * 4)}%, var(--surface))` : `color-mix(in srgb, var(--sell) ${Math.min(40, 12 + Math.abs(tk.changePct) * 4)}%, var(--surface))`,
						["--tw-ring-color"]: tk.changePct >= 0 ? "color-mix(in srgb, var(--buy) 35%, transparent)" : "color-mix(in srgb, var(--sell) 35%, transparent)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num text-xs font-bold",
						children: tk.symbol.slice(0, 4)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num text-[11px] opacity-90",
						children: formatSignedPct(tk.changePct, locale, latin)
					})]
				}, tk.symbol))
			}) : null
		] }) : null,
		board.data && board.data.hidden > 0 && seg !== "goods" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => push({ name: "plans" }),
			className: "mb-4 flex w-full items-center justify-center gap-2 rounded-[var(--r-md)] border border-dashed border-gold/45 bg-gold-soft px-3 py-3 text-sm font-semibold text-fg transition-colors hover:border-gold",
			children: [
				"+",
				board.data.hidden,
				" ",
				t.market.more
			]
		}) : null,
		board.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: () => void board.refetch(),
			children: t.retry
		}) : seg === "goods" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Goods, {
					label: t.market.usdt,
					value: board.data?.usdtIrt != null ? formatIrt(board.data.usdtIrt, locale, latin) : "—",
					note: t.market.premium
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Goods, {
					label: t.market.gold,
					value: board.data?.gold18Irt != null ? formatIrt(board.data.gold18Irt, locale, latin) : "—",
					note: t.market.gram
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Goods, {
					label: t.market.coin,
					value: board.data?.coinIrt != null ? formatIrt(board.data.coinIrt, locale, latin) : "—",
					note: board.data?.xauUsd ? `XAU ${formatNumber(board.data.xauUsd, locale, latin, 0)}` : t.stale
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Goods, {
					label: t.market.oil,
					value: board.data?.brent != null ? formatNumber(board.data.brent, locale, latin, 2) : "—",
					note: t.market.oilNote
				}),
				board.data && board.data.usdtIrt == null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: t.market.irtDelay
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FearRing, { value: board.data?.fear ?? null }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: t.market.fear
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num text-3xl font-extrabold text-gold",
							children: board.data?.fear ?? "—"
						})]
					})]
				})
			]
		}) : tickers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t.market.empty }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "group-list",
			children: tickers.map((tk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TapeRow, {
				tk,
				toman: seg === "toman",
				locale,
				latin,
				onOpen: () => push({
					name: "symbol",
					symbol: tk.symbol
				})
			}, tk.symbol))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-xs text-muted",
			children: [
				t.sources,
				": ",
				(board.data?.sources ?? []).join(" · ") || "—"
			]
		})
	] });
}
function TapeRow({ tk, toman, locale, latin, onOpen }) {
	const up = tk.changePct >= 0;
	const coin = coinOf(tk.symbol);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		className: "group-row",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpen,
			className: "flex min-h-[4.5rem] w-full items-center gap-3 px-4 py-3 text-start transition-colors hover:bg-surface-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, { symbol: tk.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num font-bold",
							children: tk.symbol
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveNum, {
							value: tk.price,
							className: "font-bold",
							children: toman && tk.irt != null ? formatIrt(tk.irt, locale, latin) : formatPx(tk.price, locale, latin)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-0.5 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted",
							children: locale === "fa" ? coin.nameFa : coin.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("num rounded-md px-1.5 py-0.5 text-xs font-semibold", up ? "bg-buy/12 text-buy" : "bg-sell/12 text-sell"),
							children: formatSignedPct(tk.changePct, locale, latin)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayRange, {
						low: tk.low,
						high: tk.high,
						price: tk.price
					})
				]
			})]
		})
	});
}
function FearRing({ value }) {
	const v = value ?? 0;
	const r = 26;
	const c = 2 * Math.PI * r;
	const dash = Math.min(100, Math.max(0, v)) / 100 * c;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 72 72",
		className: "size-16 shrink-0 text-fg",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "36",
				cy: "36",
				r,
				fill: "none",
				stroke: "currentColor",
				strokeOpacity: "0.12",
				strokeWidth: "6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "36",
				cy: "36",
				r,
				fill: "none",
				stroke: "var(--gold)",
				strokeWidth: "6",
				strokeLinecap: "round",
				strokeDasharray: `${dash} ${c - dash}`,
				transform: "rotate(-90 36 36)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "36",
				y: "41",
				textAnchor: "middle",
				fill: "currentColor",
				fontSize: "14",
				fontWeight: "600",
				children: value ?? "—"
			})
		]
	});
}
function Goods({ label, value, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "cy-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "num mt-1 text-2xl font-semibold",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: note
			})
		]
	});
}
function SymbolView({ symbol }) {
	const { t, locale, latin } = useI18n();
	const { pop, tab } = useNav();
	const { state, dispatch } = useApp();
	const board = useBoard();
	const [tf, setTf] = (0, import_react.useState)("1h");
	const candles = useCandles(symbol, tf);
	const tk = board.data?.tickers.find((row) => row.symbol === symbol);
	const q = quickBias(tk?.changePct ?? 0);
	const [op, setOp] = (0, import_react.useState)("above");
	const [price, setPrice] = (0, import_react.useState)("");
	const watched = state.watchlist.includes(symbol);
	const coin = coinOf(symbol);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: symbol,
			onBack: pop
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, {
					symbol,
					className: "size-12"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: locale === "fa" ? coin.nameFa : coin.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveNum, {
							value: tk?.price ?? 0,
							className: "text-[2.4rem] font-semibold leading-none",
							children: tk ? formatPx(tk.price, locale, latin) : "—"
						}),
						tk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("num text-sm", tk.changePct >= 0 ? "text-buy" : "text-sell"),
							children: formatSignedPct(tk.changePct, locale, latin)
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiasWord, { bias: q.bias })
			]
		}),
		tk?.irt != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-3 text-sm text-muted",
			children: [formatIrt(tk.irt, locale, latin), tk.premiumPct != null ? ` · ${t.market.premium} ${formatSignedPct(tk.premiumPct, locale, latin)}` : ""]
		}) : null,
		tk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-1 flex justify-between text-[11px] text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						t.market.low,
						" ",
						formatPx(tk.low, locale, latin)
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.market.range }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						t.market.high,
						" ",
						formatPx(tk.high, locale, latin)
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayRange, {
				low: tk.low,
				high: tk.high,
				price: tk.price
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "seg mb-3",
			dir: "ltr",
			children: [
				"15m",
				"1h",
				"4h",
				"1d"
			].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-on": tf === id,
				onClick: () => setTf(id),
				children: id
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-3 overflow-hidden p-2",
			children: [candles.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-72 animate-pulse rounded-xl bg-surface-2" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CandleChart, { candles: candles.data?.candles ?? [] }), candles.data?.stale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-2 pb-2 text-xs text-wait",
				children: t.stale
			}) : null]
		}),
		tk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mb-3 grid grid-cols-3 gap-2 text-center text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: t.market.high
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num",
						children: formatPx(tk.high, locale, latin)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: t.market.low
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num",
						children: formatPx(tk.low, locale, latin)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: t.market.vol
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num",
						children: formatCompact(tk.volumeQuote, locale, latin)
					})]
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => dispatch({
					type: "TOGGLE_WATCH",
					symbol
				}),
				children: watched ? t.symbol.unwatch : t.symbol.watch
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => tab("yar"),
				children: t.symbol.analyze
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm font-semibold",
				children: t.symbol.alert
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: op,
						onChange: (e) => setOp(e.target.value),
						className: "min-h-11 field px-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "above",
							children: t.symbol.above
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "below",
							children: t.symbol.below
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						dir: "ltr",
						inputMode: "decimal",
						value: price,
						onChange: (e) => setPrice(e.target.value),
						placeholder: tk ? String(tk.price) : "",
						className: "num min-h-11 min-w-0 flex-1 field px-3 text-sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							const n = Number(price);
							if (!Number.isFinite(n) || n <= 0) return;
							dispatch({
								type: "ADD_ALERT",
								symbol,
								op,
								price: n
							});
							setPrice("");
						},
						children: t.save
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: locale === "en" ? q.en : q.fa
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatIf, {
				initialSymbol: symbol,
				lockSymbol: true
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
			context: "move",
			when: tk != null && Math.abs(tk.changePct) >= 3,
			className: "mt-3"
		})
	] });
}
var BADGES = [
	{
		id: "first-analysis",
		fa: "اولین تحلیل",
		en: "First analysis"
	},
	{
		id: "first-lesson",
		fa: "اولین درس",
		en: "First lesson"
	},
	{
		id: "scholar",
		fa: "۵ درس",
		en: "Five lessons"
	},
	{
		id: "graduate",
		fa: "همهٔ درس‌ها",
		en: "All lessons"
	},
	{
		id: "streak-3",
		fa: "۳ روز پیاپی",
		en: "3-day streak"
	},
	{
		id: "first-practice",
		fa: "اولین تمرین",
		en: "First practice"
	},
	{
		id: "predictor",
		fa: "پیش‌گو",
		en: "Predictor"
	},
	{
		id: "oracle",
		fa: "۳ پیش‌بینی درست پیاپی",
		en: "3 calls in a row"
	},
	{
		id: "lucky",
		fa: "خوش‌شانس",
		en: "Lucky"
	},
	{
		id: "duelist",
		fa: "اهل رقابت",
		en: "Duelist"
	}
];
function useEarnedBadges() {
	const { state } = useApp();
	const [games] = useGames();
	const done = Object.values(state.lessons).filter((l) => l.done).length;
	const list = [];
	if (state.analyses.length) list.push("first-analysis");
	if (done > 0) list.push("first-lesson");
	if (done >= 5) list.push("scholar");
	if (done >= LESSONS.length) list.push("graduate");
	if (state.streak >= 3) list.push("streak-3");
	if (state.paper.positions.length || state.paper.trades.length) list.push("first-practice");
	return [...list, ...games.badges.filter((b) => !list.includes(b))];
}
/** Compact gold chip with the current level name (for the profile header). */
function LevelChip() {
	const { state } = useApp();
	const { locale } = useI18n();
	const lv = levelOf(state.xp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconStar, { className: "size-3.5" }), locale === "en" ? lv.name.en : lv.name.fa]
	});
}
function LevelCard() {
	const { state } = useApp();
	const { locale } = useI18n();
	const fa = locale !== "en";
	const lv = levelOf(state.xp);
	const earned = useEarnedBadges();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: fa ? `سطح ${lv.level} از ${LEVELS.length}` : `Level ${lv.level} of ${LEVELS.length}`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-extrabold text-gold",
					children: fa ? lv.name.fa : lv.name.en
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "num text-sm text-muted",
					children: [
						state.xp,
						" XP",
						lv.next ? fa ? ` · ${lv.toNext} تا ${lv.next.fa}` : ` · ${lv.toNext} to ${lv.next.en}` : ""
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-3 overflow-hidden rounded-full bg-bg-2 ring-1 ring-inset ring-[var(--border)]",
				role: "progressbar",
				"aria-valuenow": lv.progress,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-gradient-to-l from-gold to-gold-2",
					style: { width: `${lv.progress}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "no-scrollbar flex gap-1.5 overflow-x-auto text-[11px]",
				children: LEVELS.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: cn("shrink-0 rounded-full px-2 py-0.5 ring-1 ring-inset", i <= lv.index ? "bg-gold-soft text-fg ring-gold/40" : "text-muted ring-[var(--border)]"),
					children: fa ? l.fa : l.en
				}, l.min))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mb-2 text-sm font-bold",
				children: fa ? "نشان‌ها" : "Badges"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid grid-cols-3 gap-2 sm:grid-cols-5",
				children: BADGES.map((b) => {
					const on = earned.includes(b.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-[var(--r-md)] p-2 text-center text-xs ring-1 ring-inset", on ? "bg-gold-soft font-bold text-fg ring-gold/40" : "text-muted ring-[var(--border)]"),
						children: [on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconStar, { className: "size-6 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconLock, { className: "size-5 opacity-70" }), fa ? b.fa : b.en]
					}, b.id);
				})
			})] })
		]
	});
}
function Me() {
	const { t } = useI18n();
	const { state } = useApp();
	const { push } = useNav();
	const items = [
		{
			view: { name: "profile" },
			label: t.me.profile,
			icon: IconProfile
		},
		{
			view: { name: "academy" },
			label: t.me.academy,
			icon: IconEducation
		},
		{
			view: { name: "journal" },
			label: t.me.journal,
			icon: IconFileText
		},
		{
			view: { name: "alerts" },
			label: t.me.alerts,
			icon: IconBell
		},
		{
			view: { name: "portfolio" },
			label: t.me.portfolio,
			icon: IconWallet
		},
		{
			view: { name: "plans" },
			label: t.me.plans,
			icon: IconDiamond
		},
		{
			view: { name: "credits" },
			label: t.me.credits,
			icon: IconCredits
		},
		{
			view: { name: "referral" },
			label: t.me.referral,
			icon: IconReferral
		},
		{
			view: { name: "track" },
			label: t.me.track,
			icon: IconChartUp
		},
		{
			view: { name: "settings" },
			label: t.me.settings,
			icon: IconSettings
		},
		{
			view: { name: "legal" },
			label: t.me.legal,
			icon: IconScale
		},
		...state.admin ? [{
			view: { name: "admin" },
			label: t.me.admin,
			icon: IconShieldCheck
		}] : []
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, { title: t.me.title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 place-items-center rounded-[var(--r-lg)] bg-bg-2 ring-1 ring-gold/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { className: "h-8 w-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex flex-wrap items-center gap-2 text-xl font-extrabold",
								children: [t.hello, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelChip, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									t.xp,
									" ",
									state.xp
								]
							}),
							state.phoneLast4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "num text-xs text-muted",
								children: [
									t.me.phone,
									" ····",
									state.phoneLast4
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: t.profilePage.missing
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelCard, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
				context: "me",
				compact: true,
				className: "mt-2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "group-list mt-2 md:grid md:grid-cols-2",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "group-row md:[&:nth-child(2)]:shadow-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => push(item.view),
						className: "flex min-h-14 w-full items-center gap-3 px-4 py-2 text-start text-base font-medium transition-colors hover:bg-surface-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "icon-chip size-10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronLeft, { className: "size-5 text-muted ltr:-scale-x-100" })
						]
					})
				}, item.label))
			})
		]
	});
}
/** Where an incoming ?ref= code is remembered until the user applies it. */
var REF_STORAGE_KEY = "cy.ref.incoming";
/** Client-only: remember an incoming ?ref= code so the referral screen can prefill it. */
function captureIncomingRef() {
	if (typeof window === "undefined") return;
	try {
		const code = new URLSearchParams(window.location.search).get("ref");
		if (code && /^[A-Za-z0-9]{4,16}$/.test(code)) localStorage.setItem(REF_STORAGE_KEY, code.toUpperCase());
	} catch {}
}
var PRODUCTS = [
	{
		id: "c10",
		credits: 10,
		stars: 100,
		toman: 19e4
	},
	{
		id: "c30",
		credits: 33,
		stars: 250,
		toman: 49e4
	},
	{
		id: "c100",
		credits: 115,
		stars: 700,
		toman: 139e4
	},
	{
		id: "pro",
		credits: 0,
		stars: 450,
		toman: 89e4
	}
];
function Academy() {
	const { t, locale } = useI18n();
	const { state } = useApp();
	const { push, pop } = useNav();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		title: t.academy.title,
		onBack: pop
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-col gap-2",
		children: LESSONS.map((lesson, index) => {
			const done = state.lessons[lesson.id]?.done;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => push({
					name: "lesson",
					id: lesson.id
				}),
				className: "flex min-h-16 w-full items-center gap-3 glass-card px-3 text-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "num w-6 text-muted",
						children: index + 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-semibold",
							children: lesson.title[locale]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								lesson.minutes,
								" ",
								t.academy.min
							]
						})]
					}),
					done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-buy",
						children: t.academy.pass
					}) : null
				]
			}) }, lesson.id);
		})
	})] });
}
function LessonView({ id }) {
	const { t, locale } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const lesson = LESSONS.find((item) => item.id === id);
	const [picks, setPicks] = (0, import_react.useState)(lesson ? lesson.quiz.map(() => -1) : []);
	const [result, setResult] = (0, import_react.useState)(state.lessons[id]?.score ?? null);
	if (!lesson) return null;
	const done = state.lessons[id]?.done;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: lesson.title[locale],
				onBack: pop
			}),
			lesson.body[locale].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6",
				children: p
			}, p)),
			lesson.quiz.map((quiz, qi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm font-semibold",
				children: quiz.q[locale]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: quiz.choices.map((choice, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPicks((prev) => prev.map((n, i) => i === qi ? ci : n)),
					className: cn("min-h-11 rounded-xl border px-3 text-start text-sm", picks[qi] === ci ? "border-gold text-gold" : "border-border"),
					children: choice[locale]
				}, choice[locale]))
			})] }, quiz.q[locale])),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: done || picks.some((n) => n < 0),
				onClick: () => {
					const correct = lesson.quiz.filter((quiz, i) => picks[i] === quiz.answer).length;
					const score = Math.round(correct / lesson.quiz.length * 100);
					setResult(score);
					if (score >= 100) dispatch({
						type: "LESSON",
						id,
						score
					});
					else toast(t.academy.fail);
				},
				children: done ? t.academy.pass : t.academy.submit
			}),
			result != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					t.academy.score,
					": ",
					result
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
				context: "lesson",
				when: Boolean(done)
			})
		]
	});
}
function Journal() {
	const { t, locale } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const [text, setText] = (0, import_react.useState)("");
	const equity = state.paper.cashMicro;
	const flags = mistakeFlags(state.paper.trades, Date.now(), equity || state.paper.startMicro);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.journal.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				flags.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: t.journal.calm
				}) : null,
				flags.includes("overtrade") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-wait",
					children: t.journal.overtrade
				}) : null,
				flags.includes("revenge") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sell",
					children: t.journal.revenge
				}) : null,
				flags.includes("risk") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-sell",
					children: t.journal.risk
				}) : null
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: text,
				onChange: (e) => setText(e.target.value),
				placeholder: t.journal.ph,
				className: "min-h-28 glass-card p-3 text-sm outline-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					if (!text.trim()) return;
					dispatch({
						type: "ADD_JOURNAL",
						text: text.trim(),
						now: Date.now()
					});
					setText("");
				},
				children: t.journal.add
			}),
			state.journal.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t.journal.empty }) : null,
			state.journal.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: formatWhen(note.at, locale)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm",
				children: note.text
			})] }, note.id))
		]
	});
}
function Alerts() {
	const { t, locale, latin } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: t.alerts.title,
			onBack: pop
		}),
		state.alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t.alerts.empty }) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col gap-2",
			children: state.alerts.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-3 glass-card px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: alert.symbol
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "num text-sm text-muted",
						children: [
							alert.op === "above" ? t.symbol.above : t.symbol.below,
							" ",
							formatPx(alert.price, locale, latin)
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => dispatch({
						type: "REMOVE_ALERT",
						id: alert.id
					}),
					children: t.cancel
				})]
			}, alert.id))
		})
	] });
}
function Track() {
	const { t, locale, latin } = useI18n();
	const { state } = useApp();
	const { pop } = useNav();
	const board = useBoard();
	const rows = state.analyses.map((a) => {
		const price = board.data?.tickers.find((tk) => tk.symbol === a.symbol)?.price ?? null;
		return {
			a,
			ev: !a.locked || price == null ? {
				outcome: a.bias === "WAIT" ? "skipped" : "open",
				r: null
			} : evaluateSignal(a, price),
			price
		};
	});
	const stats = trackStats(rows.filter((r) => r.a.locked).map((r) => r.ev));
	const label = {
		win: t.trackPage.win,
		loss: t.trackPage.loss,
		open: t.trackPage.open,
		skipped: t.trackPage.wait
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.trackPage.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-gold",
				children: t.trackHonest
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: t.winRate
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num text-xl font-semibold",
							children: stats.winRate == null ? "—" : `${stats.winRate}%`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: t.avgR
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num text-xl font-semibold",
							children: stats.avgR ?? "—"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: t.dd
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "num text-xl font-semibold",
							children: stats.maxDd
						})]
					})
				]
			}),
			state.analyses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t.trackPage.empty }) : null,
			rows.map(({ a, ev }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-semibold",
						children: [
							a.symbol,
							" · ",
							a.bias
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: a.locked ? label[ev.outcome] : t.stale
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm",
					children: a.invalidation
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "num mt-1 text-xs text-muted",
					children: a.bias === "WAIT" ? `${locale === "en" ? WAIT_NOTE_EN : WAIT_NOTE_FA} · ${formatWhen(a.at, locale)}` : `${formatPx(a.entry, locale, latin)} → ${formatPx(a.stop, locale, latin)} · ${formatWhen(a.at, locale)}`
				})
			] }, a.id))
		]
	});
}
function Settings() {
	const { t, locale } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const [fact, setFact] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.settings.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm text-muted",
				children: t.settings.lang
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceRow, {
				value: state.locale,
				onChange: (id) => dispatch({
					type: "SET_LOCALE",
					locale: id
				}),
				options: [{
					id: "fa",
					label: "فارسی"
				}, {
					id: "en",
					label: "English"
				}]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm text-muted",
				children: t.settings.theme
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceRow, {
				value: state.theme,
				onChange: (id) => dispatch({
					type: "SET_THEME",
					theme: id
				}),
				options: [{
					id: "dark",
					label: t.settings.dark
				}, {
					id: "light",
					label: t.settings.light
				}]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => dispatch({
					type: "SET_LATIN",
					latin: !state.latinDigits
				}),
				className: "flex min-h-14 items-center justify-between glass-card px-3 text-start text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.settings.latin }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: state.latinDigits ? "text-gold" : "text-muted",
					children: state.latinDigits ? "ON" : "OFF"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-semibold",
					children: t.settings.memory
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: fact,
						onChange: (e) => setFact(e.target.value),
						placeholder: t.settings.memoryPh,
						className: "min-h-11 min-w-0 flex-1 field px-3 text-sm"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							if (!fact.trim()) return;
							dispatch({
								type: "ADD_MEMORY",
								fact: fact.trim(),
								now: Date.now()
							});
							setFact("");
						},
						children: t.save
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-2",
					children: state.memory.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1",
							children: m.fact
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-xs text-muted",
							onClick: () => dispatch({
								type: "DEL_MEMORY",
								id: m.id
							}),
							children: t.settings.forget
						})]
					}, m.id))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => {
					const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
					const a = document.createElement("a");
					a.href = URL.createObjectURL(blob);
					a.download = "cryptoyar.json";
					a.click();
				},
				children: t.settings.export
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				onClick: () => dispatch({ type: "RESET" }),
				children: t.settings.reset
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: t.settings.about
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: locale === "fa" ? "تهران" : "Tehran"
			})
		]
	});
}
function Referral() {
	const { t } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const [code, setCode] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [origin, setOrigin] = (0, import_react.useState)("https://mycryptoyar.grok.me");
	(0, import_react.useEffect)(() => {
		setOrigin(window.location.origin);
		try {
			const incoming = localStorage.getItem(REF_STORAGE_KEY);
			if (incoming && incoming !== state.referralCode) setCode(incoming);
		} catch {}
	}, [state.referralCode]);
	const link = `${origin}/?ref=${encodeURIComponent(state.referralCode)}`;
	async function copyLink() {
		try {
			await navigator.clipboard.writeText(link);
		} catch {
			const ta = document.createElement("textarea");
			ta.value = link;
			document.body.appendChild(ta);
			ta.select();
			document.execCommand("copy");
			ta.remove();
		}
		setCopied(true);
		toast("لینک دعوت کپی شد");
		window.setTimeout(() => setCopied(false), 2e3);
	}
	async function share() {
		const data = {
			title: "کریپتویار",
			text: "با لینک من به کریپتویار بپیوند:",
			url: link
		};
		if (typeof navigator.share === "function") try {
			await navigator.share(data);
			return;
		} catch (err) {
			if (err?.name === "AbortError") return;
		}
		await copyLink();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.referral.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "card-hero p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "icon-chip mb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconReferral, { className: "size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold",
						children: "دوستانت را به کریپتویار دعوت کن"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm leading-6 text-muted",
						children: "لینک اختصاصی‌ات را بفرست؛ هر کس با این لینک وارد شود، دعوتش به نام تو ثبت می‌شود."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-2 block text-sm font-semibold",
							children: "لینک دعوت تو"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2 rounded-[var(--r-md)] bg-bg-2 p-1.5 ps-3 ring-1 ring-inset ring-[var(--border-strong)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								readOnly: true,
								value: link,
								dir: "ltr",
								onFocus: (e) => e.currentTarget.select(),
								className: "num min-w-0 flex-1 bg-transparent text-left text-sm text-fg outline-none",
								"aria-label": "لینک دعوت"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void copyLink(),
								className: cn("inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[10px] px-3 text-sm font-bold transition-colors", copied ? "bg-buy/15 text-buy" : "bg-surface-2 text-fg hover:bg-surface-3"),
								"aria-live": "polite",
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheck, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCopy, { className: "size-4" }), copied ? "کپی شد" : "کپی لینک"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "mt-3 w-full",
						onClick: () => void share(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShare, { className: "size-5" }), "اشتراک‌گذاری لینک"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted",
						children: ["کد تو: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "num font-bold text-gold",
							children: state.referralCode
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.referral.body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					const entered = code.trim().toUpperCase();
					if (state.referralApplied || entered !== "YAR5" || entered === state.referralCode) {
						toast(t.referral.bad);
						return;
					}
					requestOrder({ data: {
						productId: "referral",
						method: "card",
						credits: 5,
						note: entered
					} }).then((res) => {
						if (!res?.ok) {
							toast(t.yar.failed);
							return;
						}
						dispatch({
							type: "REFERRAL",
							code: entered,
							now: Date.now()
						});
						dispatch({
							type: "ADD_XP",
							amount: XP_REWARD.referral
						});
						dispatch({
							type: "ADD_ORDER",
							order: {
								id: res.id,
								productId: "referral",
								method: "card",
								status: "pending_review",
								credits: 5,
								tracking: res.tracking,
								note: entered,
								at: Date.now()
							}
						});
						toast(t.referral.ok);
					}).catch(() => toast(t.yar.failed));
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: code,
					onChange: (e) => setCode(e.target.value),
					placeholder: "کد دعوت دوستت",
					"aria-label": "کد دعوت دوستت",
					className: "num min-h-11 min-w-0 flex-1 field px-3"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: t.referral.apply
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
				context: "referral",
				compact: true
			})
		]
	});
}
function Credits() {
	const { t, locale, latin } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const [method, setMethod] = (0, import_react.useState)("card");
	const [note, setNote] = (0, import_react.useState)("");
	const methods = [
		"card",
		"usdt",
		"stars"
	];
	function pay(productId, credits) {
		requestOrder({ data: {
			productId,
			method,
			credits,
			note: note.trim()
		} }).then((res) => {
			if (!res?.ok) {
				toast(t.yar.failed);
				return;
			}
			const order = {
				id: res.id,
				productId,
				method,
				status: "pending_review",
				credits: res.credits,
				tracking: res.tracking,
				note: note.trim(),
				at: Date.now()
			};
			dispatch({
				type: "ADD_ORDER",
				order
			});
			toast(t.plans.sent);
		}).catch(() => toast(t.yar.failed));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.creditsPage.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.creditsPage.balance
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "num text-3xl font-semibold text-gold",
				children: formatNumber(state.credits, locale, latin, 0)
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: t.creditsPage.preview
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-1",
				children: methods.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setMethod(id),
					className: cn("min-h-11 rounded-xl text-xs", method === id ? "bg-gold text-ink" : "bg-surface-2 text-muted"),
					children: id === "stars" ? t.creditsPage.stars : id === "card" ? t.creditsPage.card : t.creditsPage.usdt
				}, id))
			}),
			method !== "stars" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: t.creditsPage.cardNo
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "num text-lg",
					children: "6219-8610-0000-1234"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted",
					children: "TRC20 TXYZ…demo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: note,
					onChange: (e) => setNote(e.target.value),
					placeholder: method === "card" ? t.creditsPage.last4 : t.creditsPage.tx,
					className: "num mt-2 min-h-11 w-full field px-3 text-sm"
				})
			] }) : null,
			PRODUCTS.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: t.products[product.id]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "num text-xs text-muted",
						children: [
							product.stars,
							" ★ · ",
							formatIrt(product.toman, locale, latin)
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => pay(product.id, product.credits),
					children: method === "stars" ? t.creditsPage.stars : t.creditsPage.upload
				})]
			}, product.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: t.creditsPage.ledger
			}),
			state.ledger.slice().reverse().slice(0, 12).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.creditsPage.reasons[row.reason] ?? row.reason }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("num", row.delta >= 0 ? "text-buy" : "text-sell"),
					children: [row.delta > 0 ? "+" : "", formatNumber(row.delta, locale, latin, 0)]
				})]
			}, row.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold",
				children: t.creditsPage.track
			}),
			state.orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					order.tracking,
					" · ",
					order.status === "paid" ? t.creditsPage.paid : order.status === "rejected" ? t.creditsPage.rejected : t.creditsPage.pending
				]
			}, order.id))
		]
	});
}
function Portfolio() {
	const { t, locale, latin } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const board = useBoard();
	const [symbol, setSymbol] = (0, import_react.useState)("BTC");
	const [qty, setQty] = (0, import_react.useState)("");
	const [cost, setCost] = (0, import_react.useState)("");
	const tickers = board.data?.tickers ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.portfolio.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.portfolio.empty
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: symbol,
						onChange: (e) => setSymbol(e.target.value),
						className: "min-h-11 field px-2 text-sm",
						children: (tickers.length ? tickers : [{ symbol: "BTC" }]).map((tk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: tk.symbol }, tk.symbol))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						dir: "ltr",
						inputMode: "decimal",
						value: qty,
						onChange: (e) => setQty(e.target.value),
						placeholder: t.portfolio.qty,
						className: "num min-h-11 field px-2 text-sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						dir: "ltr",
						inputMode: "decimal",
						value: cost,
						onChange: (e) => setCost(e.target.value),
						placeholder: t.portfolio.cost,
						className: "num min-h-11 field px-2 text-sm"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					const q = Number(qty);
					const c = Number(cost);
					if (!Number.isFinite(q) || q <= 0 || !Number.isFinite(c) || c <= 0) return;
					dispatch({
						type: "ADD_HOLDING",
						symbol,
						qty: q,
						costUsdt: c
					});
					setQty("");
					setCost("");
				},
				children: t.portfolio.add
			}),
			state.portfolio.map((hold) => {
				const px = tickers.find((tk) => tk.symbol === hold.symbol)?.price ?? null;
				const value = px != null ? hold.qty * px : null;
				const pnl = value != null ? value - hold.qty * hold.costUsdt : null;
				const irt = board.data?.usdtIrt && value != null ? value * board.data.usdtIrt : null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: hold.symbol
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "num text-sm",
								children: [value != null ? formatUsdt(Math.round(value * 1e6), locale, latin) : "—", irt != null ? ` · ${formatIrt(irt, locale, latin)}` : ""]
							}),
							pnl != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("num text-xs", pnl >= 0 ? "text-buy" : "text-sell"),
								children: formatSignedPct(pnl / (hold.qty * hold.costUsdt) * 100, locale, latin)
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => dispatch({
							type: "REMOVE_HOLDING",
							id: hold.id
						}),
						children: t.cancel
					})]
				}, hold.id);
			})
		]
	});
}
function Legal() {
	const { t } = useI18n();
	const { pop } = useNav();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.legal.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6",
				children: t.legal.p2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6",
				children: t.legal.p3
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6",
				children: t.legal.p4
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6",
				children: t.legal.p5
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-gold",
				children: t.slogan
			})
		]
	});
}
function Admin() {
	const { t } = useI18n();
	const { state, dispatch } = useApp();
	const { pop } = useNav();
	const me = useCurrentUser();
	const [rows, setRows] = (0, import_react.useState)([]);
	function refresh() {
		listReviews().then(setRows).catch(() => setRows([]));
	}
	(0, import_react.useEffect)(() => {
		if (state.admin) refresh();
	}, [state.admin]);
	if (!state.admin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: t.admin.title,
			onBack: pop
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: t.admin.need
		})]
	});
	async function decide(row, accept) {
		const res = await decideReview({ data: {
			id: row.id,
			accept
		} }).catch(() => null);
		if (!res?.ok) {
			toast(t.yar.failed);
			return;
		}
		if (me?.id === res.userId) {
			dispatch({
				type: "REVIEW_ORDER",
				id: row.id,
				accept,
				now: Date.now()
			});
			if (accept && res.plan) dispatch({
				type: "SET_PLAN",
				plan: res.plan,
				planUntil: res.planUntil
			});
			if (accept && res.credits != null) dispatch({
				type: "SET_CREDITS",
				credits: res.credits
			});
		}
		refresh();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.admin.title,
				onBack: pop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: t.admin.hint
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: t.admin.empty }) : null,
			rows.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: order.productId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "num text-sm text-muted",
					children: [
						order.tracking,
						" · ",
						order.note || "—"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => void decide(order, true),
						children: t.admin.accept
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						onClick: () => void decide(order, false),
						children: t.admin.reject
					})]
				})
			] }, order.id))
		]
	});
}
/** Share a BUY/SELL signal as a branded PNG. Renders nothing for WAIT. */
function ShareSignalButton({ signal }) {
	const { locale } = useI18n();
	const { state } = useApp();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const levels = tradeLevels(signal);
	if (!levels) return null;
	const fa = locale !== "en";
	const buy = signal.bias === "BUY";
	const link = referralLink(state.referralCode);
	async function go() {
		if (!levels) return;
		setBusy(true);
		const blob = await renderCard({
			kicker: fa ? "سیگنال یار · کریپتویار" : "Yar signal · Cryptoyar",
			title: `${signal.symbol}/USDT`,
			badge: {
				text: buy ? fa ? "خرید" : "BUY" : fa ? "فروش" : "SELL",
				color: buy ? "#3ddc84" : "#ff6b63"
			},
			rows: [
				{
					label: fa ? "ورود" : "Entry",
					value: formatPx(levels.entry, "en", true)
				},
				{
					label: fa ? "حد ضرر" : "Stop",
					value: formatPx(levels.stop, "en", true),
					color: "#ff6b63"
				},
				{
					label: fa ? "هدف‌ها" : "Targets",
					value: levels.targets.map((n) => formatPx(n, "en", true)).join(" · "),
					color: "#3ddc84"
				},
				{
					label: fa ? "اعتماد" : "Confidence",
					value: `${Math.round(signal.confidence)}%`,
					color: "#ffc21a"
				}
			],
			footer: link.replace(/^https?:\/\//, "")
		}).catch(() => null);
		setBusy(false);
		if (!blob) {
			toast(fa ? "ساخت تصویر انجام نشد" : "Couldn't create the image");
			return;
		}
		if (await shareOrDownload(blob, `cryptoyar-${signal.symbol}.png`, `${fa ? "سیگنال" : "Signal"} ${signal.symbol} — ${link}`) === "downloaded") toast(fa ? "تصویر سیگنال دانلود شد" : "Signal image downloaded");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: "ghost",
		onClick: () => void go(),
		disabled: busy,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconShare, { className: "size-5" }), busy ? "…" : fa ? "اشتراک‌گذاری تصویر سیگنال" : "Share signal image"]
	});
}
/** Symbols the analysis server accepts (same order as the server's list; plan limits use this order). */
var KNOWN_SYMBOLS = Object.keys(COINS);
var FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
/**
* Normalize free-typed input to a base symbol: "eth" -> "ETH", "SOLUSDT" -> "SOL",
* "btc/usdt", "BTC-USDT", " doge usdt " -> base symbol. Persian coin names map too.
*/
function normalizeSymbol(raw) {
	const trimmed = raw.trim();
	const byName = Object.values(COINS).find((c) => c.nameFa === trimmed || c.name.toLowerCase() === trimmed.toLowerCase());
	if (byName) return byName.symbol;
	let s = trimmed.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d))).toUpperCase().replace(/[\s/\\\-_.:]+/g, "");
	if (s.length > 4 && /(USDT|USDC|USD|IRT|TMN)$/.test(s)) s = s.replace(/(USDT|USDC|USD|IRT|TMN)$/, "");
	return s.replace(/[^A-Z0-9]/g, "");
}
function isKnownSymbol(symbol) {
	return KNOWN_SYMBOLS.includes(symbol);
}
/** Up to `limit` suggestions for the typed text (symbol prefix first, then name matches). */
function suggestSymbols(raw, limit = 6) {
	const q = raw.trim();
	if (!q) return [];
	const sym = normalizeSymbol(q);
	const lower = q.toLowerCase();
	return Object.values(COINS).map((c) => {
		let score = -1;
		if (sym && c.symbol === sym) score = 0;
		else if (sym && c.symbol.startsWith(sym)) score = 1;
		else if (c.name.toLowerCase().startsWith(lower) || c.nameFa.startsWith(q)) score = 2;
		else if (c.name.toLowerCase().includes(lower) || c.nameFa.includes(q)) score = 3;
		return {
			s: c.symbol,
			score
		};
	}).filter((x) => x.score >= 0).sort((a, b) => a.score - b.score).slice(0, limit).map((x) => x.s);
}
function Yar() {
	const { t, locale } = useI18n();
	const { state, dispatch } = useApp();
	const board = useBoard();
	const [symbolState, setSymbol] = (0, import_react.useState)("BTC");
	const symbol = symbolState;
	const [tf, setTf] = (0, import_react.useState)("1h");
	const [depth, setDepth] = (0, import_react.useState)("quick");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [candles, setCandles] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [chatBusy, setChatBusy] = (0, import_react.useState)(false);
	const latest = state.analyses.find((a) => a.symbol === symbol) ?? state.analyses[0];
	const context = [state.profile ? `${state.profile.experience} ${state.profile.interest} ${state.profile.risk} ${state.profile.exchange}` : "", ...state.memory.map((m) => m.fact)].filter(Boolean).join(" | ").slice(0, 680);
	const [symQuery, setSymQuery] = (0, import_react.useState)("");
	const [symError, setSymError] = (0, import_react.useState)(null);
	const [symOpen, setSymOpen] = (0, import_react.useState)(false);
	const suggestions = suggestSymbols(symQuery);
	/** Validate typed text against the server-supported list and the plan's symbol limit. */
	function pickSymbol(raw) {
		const sym = normalizeSymbol(raw);
		if (!sym) return null;
		if (!isKnownSymbol(sym)) {
			setSymError(locale === "en" ? `${sym} isn't supported yet.` : `نماد ${sym} پشتیبانی نمی‌شود.`);
			return null;
		}
		if (KNOWN_SYMBOLS.indexOf(sym) >= PLAN_RULES[state.plan].market) {
			setSymError(locale === "en" ? `${sym} unlocks with Plus.` : `نماد ${sym} با پلن پلاس باز می‌شود.`);
			return null;
		}
		setSymError(null);
		setSymbol(sym);
		setSymQuery(sym);
		setSymOpen(false);
		return sym;
	}
	async function run(override) {
		const symbol = override ?? symbolState;
		if (depth === "deep" && !allows(state.plan, "deep")) {
			toast(t.yar.plan);
			return;
		}
		const quote = analysisQuote(state, depth);
		if (quote.blocked === "credits") {
			toast(t.yar.needCredit);
			return;
		}
		const key = `an_${crypto.randomUUID()}`;
		const now = Date.now();
		if (quote.cost > 0) {
			const spent = await adjustCredits({ data: {
				delta: -quote.cost,
				reason: "spend",
				key
			} }).catch(() => null);
			if (!spent?.ok) {
				toast(t.yar.needCredit);
				return;
			}
			dispatch({
				type: "SET_CREDITS",
				credits: spent.credits,
				entry: {
					id: key,
					delta: -quote.cost,
					balanceAfter: spent.credits,
					reason: "spend",
					idempotencyKey: key,
					at: now
				}
			});
		}
		setBusy(true);
		try {
			const res = await createAnalysis({ data: {
				symbol,
				interval: tf,
				locale,
				depth,
				context
			} });
			if (!res.ok) {
				if (quote.cost > 0) {
					const back = await adjustCredits({ data: {
						delta: quote.cost,
						reason: "refund",
						key: `refund:${key}`
					} }).catch(() => null);
					if (back?.ok) dispatch({
						type: "SET_CREDITS",
						credits: back.credits,
						entry: {
							id: `refund:${key}`,
							delta: quote.cost,
							balanceAfter: back.credits,
							reason: "refund",
							idempotencyKey: `refund:${key}`,
							at: Date.now()
						}
					});
				}
				toast(res.error === "QUOTA" ? t.yar.quota : res.error === "PLAN" ? t.yar.plan : res.error === "RATE_LIMITED" ? t.offline : t.yar.failed);
				return;
			}
			setCandles(res.candles);
			const record = {
				id: key,
				symbol: res.symbol,
				bias: res.levels.bias,
				confidence: res.levels.confidence,
				entry: res.levels.entry,
				stop: res.levels.stop,
				targets: res.levels.targets,
				rr: res.levels.rr,
				invalidation: locale === "en" ? res.levels.invalidation.en : res.levels.invalidation.fa,
				commentary: res.commentary,
				reasons: locale === "en" ? res.levels.reasons.en : res.levels.reasons.fa,
				provider: res.provider,
				stale: res.stale,
				locked: !res.stale,
				at: res.at,
				feedback: null,
				interval: res.interval
			};
			dispatch({
				type: "ADD_ANALYSIS",
				record,
				day: tehranDay(),
				countAs: depth === "deep" ? 2 : 1
			});
		} catch {
			if (quote.cost > 0) {
				const back = await adjustCredits({ data: {
					delta: quote.cost,
					reason: "refund",
					key: `refund:${key}`
				} }).catch(() => null);
				if (back?.ok) dispatch({
					type: "SET_CREDITS",
					credits: back.credits,
					entry: {
						id: `refund:${key}`,
						delta: quote.cost,
						balanceAfter: back.credits,
						reason: "refund",
						idempotencyKey: `refund:${key}`,
						at: Date.now()
					}
				});
			}
			toast(t.yar.failed);
		} finally {
			setBusy(false);
		}
	}
	async function send(text) {
		const message = text.trim();
		if (!message || chatBusy) return;
		const day = tehranDay();
		const reset = state.chatDay !== day;
		const freeUsed = reset ? 0 : state.chatFreeUsed;
		const paidMsgs = reset ? 0 : state.chatPaidMsgs;
		const charge = freeUsed >= 5 && paidMsgs % 5 === 0;
		const key = `chat_${crypto.randomUUID()}`;
		if (charge) {
			const spent = await adjustCredits({ data: {
				delta: -1,
				reason: "spend",
				key
			} }).catch(() => null);
			if (!spent?.ok) {
				toast(t.yar.needCredit);
				return;
			}
			dispatch({
				type: "SET_CREDITS",
				credits: spent.credits,
				entry: {
					id: key,
					delta: -1,
					balanceAfter: spent.credits,
					reason: "spend",
					idempotencyKey: key,
					at: Date.now()
				}
			});
		}
		setChatBusy(true);
		setDraft("");
		const history = state.chat.slice(-8);
		try {
			const res = await chatWithYar({ data: {
				locale,
				message,
				history,
				context
			} });
			if (!res.ok) {
				if (charge) {
					const back = await adjustCredits({ data: {
						delta: 1,
						reason: "refund",
						key: `refund:${key}`
					} }).catch(() => null);
					if (back?.ok) dispatch({
						type: "SET_CREDITS",
						credits: back.credits,
						entry: {
							id: `refund:${key}`,
							delta: 1,
							balanceAfter: back.credits,
							reason: "refund",
							idempotencyKey: `refund:${key}`,
							at: Date.now()
						}
					});
				}
				toast(t.offline);
				return;
			}
			dispatch({
				type: "CHAT_COMMIT",
				day,
				freeUsed: Math.min(5, freeUsed + (freeUsed < 5 ? 1 : 0)),
				paidMsgs: freeUsed < 5 ? paidMsgs : paidMsgs + 1,
				messages: [
					...state.chat,
					{
						role: "user",
						text: message,
						at: Date.now()
					},
					{
						role: "yar",
						text: res.text,
						at: Date.now()
					}
				]
			});
		} catch {
			toast(t.offline);
		} finally {
			setChatBusy(false);
		}
	}
	const freeLeft = Math.max(0, 5 - (state.chatDay === tehranDay() ? state.chatFreeUsed : 0));
	const levels = latest ? tradeLevels(latest) : null;
	const isWait = latest?.bias === "WAIT";
	const commentary = latest && isWait && latest.commentary && [
		latest.entry,
		latest.stop,
		...latest.targets
	].some((n) => latest.commentary.includes(String(n))) ? null : latest?.commentary ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
				title: t.yar.title,
				extra: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 text-xs text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconDiamond, { className: "size-3.5 text-gold" }), isPro(state) ? t.yar.proFree : state.credits]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "relative",
				onSubmit: (e) => {
					e.preventDefault();
					const sym = pickSymbol(symQuery);
					if (sym) run(sym);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "yar-symbol",
						className: "mb-2 block text-sm font-semibold",
						children: locale === "en" ? "Coin symbol" : "نماد ارز"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSearch, { className: "pointer-events-none absolute inset-y-0 start-3.5 my-auto size-5 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "yar-symbol",
								dir: "ltr",
								autoComplete: "off",
								autoCapitalize: "characters",
								spellCheck: false,
								role: "combobox",
								"aria-expanded": symOpen && suggestions.length > 0,
								"aria-controls": "yar-symbol-list",
								"aria-invalid": symError ? true : void 0,
								value: symQuery,
								placeholder: "BTC, eth, SOLUSDT…",
								onChange: (e) => {
									setSymQuery(e.target.value);
									setSymOpen(true);
									setSymError(null);
								},
								onFocus: () => setSymOpen(true),
								onBlur: () => window.setTimeout(() => setSymOpen(false), 150),
								className: "field num ps-11 text-left uppercase placeholder:normal-case"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy || !symQuery.trim(),
							className: "shrink-0",
							children: locale === "en" ? "Analyze" : "تحلیل"
						})]
					}),
					symOpen && suggestions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						id: "yar-symbol-list",
						role: "listbox",
						className: "group-list absolute inset-x-0 top-full z-20 mt-1.5 max-h-72 overflow-y-auto",
						children: suggestions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "group-row",
							role: "option",
							"aria-selected": s === symbol,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onMouseDown: (e) => e.preventDefault(),
								onClick: () => pickSymbol(s),
								className: "flex min-h-12 w-full items-center gap-3 px-4 text-start hover:bg-surface-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, {
										symbol: s,
										className: "size-6"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "num font-bold",
										children: s
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted",
										children: locale === "fa" ? COINS[s]?.nameFa : COINS[s]?.name
									})
								]
							})
						}, s))
					}) : null,
					symError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-2 rounded-[var(--r-md)] bg-sell/10 px-3 py-2 text-sm text-sell ring-1 ring-sell/25",
						children: symError
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto",
				children: Object.keys(COINS).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setSymbol(s);
						setSymQuery("");
						setSymError(null);
					},
					className: `flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm ${symbol === s ? "bg-surface-2 text-fg shadow-[inset_0_0_0_0.5px_var(--hair)]" : "text-muted"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinFace, {
						symbol: s,
						className: "size-5"
					}), s]
				}, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "seg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-on": depth === "quick",
					onClick: () => setDepth("quick"),
					children: t.yar.quick
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-on": depth === "deep",
					onClick: () => setDepth("deep"),
					children: t.yar.deep
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "seg",
				dir: "ltr",
				children: [
					"15m",
					"1h",
					"4h",
					"1d"
				].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-on": tf === id,
					onClick: () => setTf(id),
					children: id
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void run(),
				disabled: busy,
				children: busy ? t.loading : t.yar.run
			}),
			latest && latest.symbol === symbol ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalCard, {
					symbol: latest.symbol,
					bias: latest.bias,
					confidence: latest.confidence,
					entry: isWait ? void 0 : latest.entry,
					stop: isWait ? void 0 : latest.stop,
					targets: isWait ? void 0 : latest.targets,
					note: commentary || latest.reasons[0] || "",
					invalidation: latest.invalidation
				}),
				!isWait ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareSignalButton, { signal: latest }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: latest.provider === "grok" ? t.yar.grok : t.yar.rules
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: latest.locked ? t.yar.locked : t.yar.unlocked
				}),
				latest.reasons.slice(commentary ? 0 : 1).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: r
				}, r)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => dispatch({
							type: "FEEDBACK",
							id: latest.id,
							vote: "up"
						}),
						children: t.yar.up
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => dispatch({
							type: "FEEDBACK",
							id: latest.id,
							vote: "down"
						}),
						children: t.yar.down
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LBankBanner, {
					context: "signal",
					when: !isWait && state.analyses.length >= 2
				})
			] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden p-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CandleChart, {
					candles,
					levels: levels && latest?.symbol === symbol ? levels : null
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: t.notAdvice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "pt-2 text-base font-semibold",
				children: t.yar.chat
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted",
				children: [
					t.yar.freeLeft,
					": ",
					freeLeft
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: state.chat.slice(-8).map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `max-w-[86%] rounded-[20px] px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "self-start bg-gold text-ink" : "self-end glass-card"}`,
					children: m.text
				}, `${m.at}-${i}`))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: t.yar.suggestions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void send(s),
					className: "min-h-9 rounded-full bg-surface px-3 text-xs text-muted shadow-[inset_0_0_0_0.5px_var(--hair)]",
					children: s
				}, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					send(draft);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (e) => setDraft(e.target.value),
					placeholder: t.yar.ph,
					className: "field min-w-0 flex-1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: chatBusy,
					children: t.yar.send
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: board.data?.stale ? t.stale : t.live
			})
		]
	});
}
function App() {
	const [client] = (0, import_react.useState)(() => new QueryClient({ defaultOptions: { queries: {
		staleTime: 1e4,
		retry: 1,
		refetchOnWindowFocus: false
	} } }));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppStore, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, {}) })
	});
}
function Gate() {
	const { user, isPending } = useCurrentUserState();
	(0, import_react.useEffect)(() => {
		captureIncomingRef();
		captureIncomingDuel();
	}, []);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-dvh place-items-center bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-16 place-items-center rounded-3xl bg-[#04132d]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { className: "h-10 w-10" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-tight",
				children: "کریپتویار"
			})]
		})
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthPanel, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountSync, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {})] });
}
function Body() {
	const { state, dispatch } = useApp();
	const { t } = useI18n();
	const board = useBoard();
	const [stack, setStack] = (0, import_react.useState)([{ name: "home" }]);
	const view = stack[stack.length - 1] ?? { name: "home" };
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.theme = state.theme;
		document.documentElement.lang = state.locale;
		document.documentElement.dir = state.locale === "fa" ? "rtl" : "ltr";
	}, [state.theme, state.locale]);
	(0, import_react.useEffect)(() => {
		const tickers = board.data?.tickers;
		if (!tickers) return;
		for (const alert of state.alerts) {
			const tk = tickers.find((row) => row.symbol === alert.symbol);
			if (!tk) continue;
			if (alert.op === "above" ? tk.price >= alert.price : tk.price <= alert.price) {
				toast(`${t.alerts.hit}: ${alert.symbol}`);
				dispatch({
					type: "MARK_ALERT",
					id: alert.id
				});
			}
		}
	}, [
		board.data?.updatedAt,
		dispatch,
		state.alerts,
		t.alerts.hit
	]);
	const nav = {
		view,
		canPop: stack.length > 1,
		push: (next) => setStack((prev) => [...prev, next]),
		pop: () => setStack((prev) => prev.length > 1 ? prev.slice(0, -1) : prev),
		tab: (name) => setStack([{ name }]),
		openGates: () => setStack((prev) => [...prev, { name: "profile" }])
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NavProvider, {
		value: nav,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "cy-in",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, { view })
		}, viewKey(view)), state.tour != null && view.name === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-x-0 bottom-20 z-20 mx-auto w-[min(100%-2rem,24rem)] rounded-2xl border border-gold/40 bg-surface p-4 shadow-lg md:bottom-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: t.tour[state.tour] ?? t.tour[0]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => dispatch({
						type: "TOUR",
						step: state.tour != null && state.tour >= 3 ? null : (state.tour ?? 0) + 1
					}),
					children: state.tour >= 3 ? t.tourDone : t.tourNext
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => dispatch({
						type: "TOUR",
						step: null
					}),
					children: t.gate.skip
				})]
			})]
		}) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			theme: state.theme,
			position: "top-center"
		})]
	});
}
function viewKey(view) {
	if (view.name === "symbol") return `symbol-${view.symbol}`;
	if (view.name === "lesson") return `lesson-${view.id}`;
	return view.name;
}
function Screen({ view }) {
	switch (view.name) {
		case "home": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home$1, {});
		case "market": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Market, {});
		case "symbol": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SymbolView, { symbol: view.symbol });
		case "yar": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yar, {});
		case "league": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanGate, {
			feature: "league",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(League, {})
		});
		case "me": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Me, {});
		case "profile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileView, {});
		case "plans": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plans, {});
		case "academy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Academy, {});
		case "lesson": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonView, { id: view.id });
		case "credits": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Credits, {});
		case "alerts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanGate, {
			feature: "alerts",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alerts, {})
		});
		case "journal": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanGate, {
			feature: "journal",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journal, {})
		});
		case "track": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, {});
		case "settings": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {});
		case "referral": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Referral, {});
		case "portfolio": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanGate, {
			feature: "portfolio",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portfolio, {})
		});
		case "legal": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legal, {});
		case "admin": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Admin, {});
		case "whatif": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-col gap-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatIf, {})
		});
		case "wheel": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LuckyWheel, {});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home$1, {});
	}
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {});
}
//#endregion
export { Home as component };
