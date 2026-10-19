import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { t as authMiddleware } from "./middleware-CmQmZaYA.mjs";
import { _ as roundPrice, g as rialToToman, s as buildLevels, t as PLAN_RULES, v as synthCandles } from "./plans-CjLC-vWL.mjs";
import { cn as _enum, gn as object, un as array, yn as string } from "../_libs/@better-auth/core+[...].mjs";
import { c as planAllowsSymbol, l as readPlan, n as analysesToday } from "./account.functions-B5sIWrZW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api.functions-C7G67BHv.js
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
var SEED_USD = {
	BTC: 67240,
	ETH: 3510,
	SOL: 178,
	BNB: 610,
	XRP: .62,
	TON: 5.4,
	DOGE: .18,
	ADA: .72,
	AVAX: 36,
	TRX: .16,
	LTC: 86,
	LINK: 15,
	DOT: 7,
	ATOM: 8,
	UNI: 8,
	NEAR: 5,
	APT: 9,
	SUI: 2,
	ARB: .8,
	OP: 1.6,
	FIL: 5,
	SHIB: 2e-5,
	POL: .45
};
var boardCache = { current: null };
var candleCache = /* @__PURE__ */ new Map();
var hits = [];
function limited() {
	const now = Date.now();
	while (hits.length && now - hits[0] > 6e4) hits.shift();
	if (hits.length >= 10) return true;
	hits.push(now);
	return false;
}
async function fetchJson(url, ms = 4e3) {
	try {
		const res = await fetch(url, {
			signal: AbortSignal.timeout(ms),
			headers: { accept: "application/json" }
		});
		if (!res.ok) return null;
		return await res.json();
	} catch {
		return null;
	}
}
function num(v) {
	if (typeof v === "number" && Number.isFinite(v)) return v;
	if (typeof v === "string" && v.trim() && Number.isFinite(Number(v))) return Number(v);
	return null;
}
function seedBoard(stale, sources) {
	const usdtIrt = 92400;
	return {
		tickers: SYMBOLS.map((symbol) => {
			const price = SEED_USD[symbol] ?? 1;
			const irt = Math.round(price * usdtIrt);
			return {
				symbol,
				price,
				changePct: 0,
				high: roundPrice(price * 1.02),
				low: roundPrice(price * .98),
				volumeQuote: 0,
				irt,
				premiumPct: null
			};
		}),
		usdtIrt,
		gold18Irt: 715e4,
		coinIrt: 78e6,
		xauUsd: 3380,
		brent: 74,
		fear: null,
		updatedAt: Date.now(),
		stale,
		sources,
		plan: "free",
		lockedGoods: false,
		hidden: 0
	};
}
async function loadBoard() {
	const now = Date.now();
	if (boardCache.current && now - boardCache.current.at < 15e3) return boardCache.current.data;
	const pairs = SYMBOLS.map((s) => `${s}USDT`);
	const encoded = encodeURIComponent(JSON.stringify(pairs));
	const [vision, binance, okx, nobitex, fearRaw, goldRaw, goldFut, oilRaw] = await Promise.all([
		fetchJson(`https://data-api.binance.vision/api/v3/ticker/24hr?symbols=${encoded}`),
		fetchJson(`https://api.binance.com/api/v3/ticker/24hr?symbols=${encoded}`, 2500),
		fetchJson("https://www.okx.com/api/v5/market/tickers?instType=SPOT", 2500),
		fetchJson("https://apiv2.nobitex.ir/market/stats", 1600),
		fetchJson("https://api.alternative.me/fng/?limit=1", 2500),
		fetchJson("https://api.gold-api.com/price/XAU", 2500),
		fetchJson("https://query1.finance.yahoo.com/v8/finance/chart/GC=F?interval=1d&range=1d", 2500),
		fetchJson("https://query1.finance.yahoo.com/v8/finance/chart/BZ=F?interval=1d&range=1d", 2500)
	]);
	const sources = [];
	const bySymbol = /* @__PURE__ */ new Map();
	if (Array.isArray(vision) || Array.isArray(binance)) {
		sources.push(Array.isArray(vision) ? "binance-vision" : "binance");
		for (const row of Array.isArray(vision) ? vision : binance) {
			if (!row || typeof row !== "object") continue;
			const rec = row;
			const pair = String(rec.symbol ?? "");
			if (!pair.endsWith("USDT")) continue;
			const symbol = pair.slice(0, -4);
			const price = num(rec.lastPrice);
			if (price == null) continue;
			bySymbol.set(symbol, {
				price,
				changePct: num(rec.priceChangePercent) ?? 0,
				high: num(rec.highPrice) ?? price,
				low: num(rec.lowPrice) ?? price,
				volumeQuote: num(rec.quoteVolume) ?? 0
			});
		}
	}
	if (bySymbol.size === 0 && okx && typeof okx === "object") {
		const rows = okx.data;
		if (Array.isArray(rows)) {
			sources.push("okx");
			for (const rec of rows) {
				const inst = String(rec.instId ?? "");
				if (!inst.endsWith("-USDT")) continue;
				const symbol = inst.slice(0, -5);
				if (!SYMBOLS.includes(symbol)) continue;
				const price = num(rec.last);
				const open = num(rec.open24h);
				if (price == null) continue;
				bySymbol.set(symbol, {
					price,
					changePct: open ? (price - open) / open * 100 : 0,
					high: num(rec.high24h) ?? price,
					low: num(rec.low24h) ?? price,
					volumeQuote: num(rec.volCcy24h) ?? 0
				});
			}
		}
	}
	let usdtIrt = null;
	const localIrt = /* @__PURE__ */ new Map();
	if (nobitex && typeof nobitex === "object") {
		const stats = nobitex.stats;
		if (stats) {
			sources.push("nobitex");
			const usdtRial = num(stats["usdt-rls"]?.latest);
			if (usdtRial && usdtRial > 0) usdtIrt = rialToToman(usdtRial);
			for (const symbol of SYMBOLS) {
				const row = stats[`${symbol.toLowerCase()}-rls`];
				const latest = num(row?.latest);
				if (latest && latest > 0) localIrt.set(symbol, rialToToman(latest));
			}
		}
	}
	if (bySymbol.size === 0) {
		const seeded = seedBoard(true, sources.length ? sources : ["seed"]);
		boardCache.current = {
			at: now,
			data: seeded
		};
		return seeded;
	}
	const tickers = SYMBOLS.filter((s) => bySymbol.has(s)).map((symbol) => {
		const row = bySymbol.get(symbol);
		const irt = localIrt.get(symbol) ?? (usdtIrt ? Math.round(row.price * usdtIrt) : null);
		let premiumPct = null;
		const local = localIrt.get(symbol);
		if (local && usdtIrt && row.price > 0) {
			const globalIrt = row.price * usdtIrt;
			premiumPct = Math.round((local / globalIrt - 1) * 100 * 100) / 100;
		}
		return {
			symbol,
			...row,
			irt,
			premiumPct
		};
	});
	let fear = null;
	if (fearRaw && typeof fearRaw === "object") {
		const value = num(fearRaw.data?.[0]?.value);
		if (value != null) {
			fear = value;
			sources.push("fear-greed");
		}
	}
	let xauUsd = null;
	if (goldRaw && typeof goldRaw === "object") {
		const direct = num(goldRaw.price);
		const legacy = num(goldRaw.items?.[0]?.xauPrice);
		const px = direct && direct > 200 ? direct : legacy;
		if (px) {
			xauUsd = px;
			sources.push("gold");
		}
	}
	if (xauUsd == null && goldFut && typeof goldFut === "object") {
		const meta = goldFut.chart?.result?.[0]?.meta;
		const px = num(meta?.regularMarketPrice);
		if (px && px > 200) {
			xauUsd = px;
			sources.push("gold-fut");
		}
	}
	let brent = null;
	if (oilRaw && typeof oilRaw === "object") {
		const meta = oilRaw.chart?.result?.[0]?.meta;
		const px = num(meta?.regularMarketPrice);
		if (px) {
			brent = px;
			sources.push("brent");
		}
	}
	const gold18Irt = xauUsd && usdtIrt ? Math.round(xauUsd / 31.1034768 * .75 * usdtIrt) : null;
	const coinIrt = xauUsd && usdtIrt ? Math.round(xauUsd / 31.1034768 * 8.133 * .9 * usdtIrt) : null;
	const board = {
		tickers,
		usdtIrt,
		gold18Irt,
		coinIrt,
		xauUsd,
		brent,
		fear,
		updatedAt: now,
		stale: !sources.some((s) => s === "binance" || s === "binance-vision" || s === "okx"),
		sources,
		plan: "free",
		lockedGoods: false,
		hidden: 0
	};
	boardCache.current = {
		at: now,
		data: board
	};
	return board;
}
var stepFor = {
	"15m": 900,
	"1h": 3600,
	"4h": 14400,
	"1d": 86400
};
async function loadCandles(symbol, interval) {
	const key = `${symbol}:${interval}`;
	const hit = candleCache.get(key);
	if (hit && Date.now() - hit.at < 6e4) return hit.data;
	const pair = `${symbol}USDT`;
	const raw = await fetchJson(`https://data-api.binance.vision/api/v3/klines?symbol=${pair}&interval=${interval}&limit=150`, 5e3);
	const rows = Array.isArray(raw) ? raw : await fetchJson(`https://api.binance.com/api/v3/klines?symbol=${pair}&interval=${interval}&limit=150`, 5e3);
	if (Array.isArray(rows) && rows.length > 30) {
		const candles = [];
		for (const row of rows) {
			if (!Array.isArray(row)) continue;
			const time = Math.floor(Number(row[0]) / 1e3);
			const open = Number(row[1]);
			const high = Number(row[2]);
			const low = Number(row[3]);
			const close = Number(row[4]);
			if (![
				time,
				open,
				high,
				low,
				close
			].every(Number.isFinite)) continue;
			candles.push({
				time,
				open,
				high,
				low,
				close
			});
		}
		const pack = {
			symbol,
			interval,
			candles,
			stale: false,
			source: "binance"
		};
		candleCache.set(key, {
			at: Date.now(),
			data: pack
		});
		return pack;
	}
	const price = (await loadBoard()).tickers.find((t) => t.symbol === symbol)?.price ?? SEED_USD[symbol] ?? 100;
	const seed = symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
	const pack = {
		symbol,
		interval,
		candles: synthCandles(price, 90, seed, stepFor[interval] ?? 3600, Math.floor(Date.now() / 1e3)),
		stale: true,
		source: "synthetic"
	};
	candleCache.set(key, {
		at: Date.now(),
		data: pack
	});
	return pack;
}
function digitsOk(text, allowed) {
	return (text.replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c))).replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c))).match(/\d+(?:[.,]\d+)?/g) ?? []).every((token) => {
		const n = Number(token.replace(/,/g, ""));
		if (!Number.isFinite(n)) return false;
		if (n <= 100) return true;
		return allowed.some((a) => a > 0 && Math.abs(n - a) / a < .02);
	});
}
async function grokText(system, user, maxTokens) {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return null;
	try {
		const res = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			signal: AbortSignal.timeout(14e3),
			headers: {
				"content-type": "application/json",
				authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-4.5",
				temperature: .4,
				max_tokens: maxTokens,
				messages: [{
					role: "system",
					content: system
				}, {
					role: "user",
					content: user
				}]
			})
		});
		if (!res.ok) return null;
		const text = (await res.json()).choices?.[0]?.message?.content;
		return typeof text === "string" ? text.trim() : null;
	} catch {
		return null;
	}
}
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
var getMarketBoard_createServerFn_handler = createServerRpc({
	id: "1fcf6e276d679a7521ea540c3afd54ce6198b4bf5555851dc3a6105868d6c77a",
	name: "getMarketBoard",
	filename: "src/lib/api.functions.ts"
}, (opts) => getMarketBoard.__executeServer(opts));
var getMarketBoard = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMarketBoard_createServerFn_handler, async ({ context }) => {
	const board = await loadBoard();
	const plan = await readPlan(context.userId);
	const rule = PLAN_RULES[plan];
	return {
		...board,
		plan,
		lockedGoods: !rule.goods,
		tickers: board.tickers.slice(0, rule.market),
		usdtIrt: rule.goods ? board.usdtIrt : null,
		gold18Irt: rule.goods ? board.gold18Irt : null,
		coinIrt: rule.goods ? board.coinIrt : null,
		xauUsd: rule.goods ? board.xauUsd : null,
		brent: rule.goods ? board.brent : null,
		fear: rule.goods ? board.fear : null,
		hidden: Math.max(0, board.tickers.length - rule.market)
	};
});
var getCandles_createServerFn_handler = createServerRpc({
	id: "a0ea1f5b875b2f08f4572a635121a23fc1666e0f661d516a28ddaab54ad782aa",
	name: "getCandles",
	filename: "src/lib/api.functions.ts"
}, (opts) => getCandles.__executeServer(opts));
var getCandles = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((input) => {
	const parsed = CandleInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	const symbol = parsed.data.symbol.replace(/USDT$/, "");
	if (!SYMBOLS.includes(symbol)) throw new Error("VALIDATION");
	return {
		symbol,
		interval: parsed.data.interval
	};
}).handler(getCandles_createServerFn_handler, async ({ context, data }) => {
	const plan = await readPlan(context.userId);
	if (!planAllowsSymbol(plan, data.symbol, SYMBOLS)) return {
		symbol: data.symbol,
		interval: data.interval,
		candles: [],
		stale: true,
		source: "plan"
	};
	return loadCandles(data.symbol, data.interval);
});
var createAnalysis_createServerFn_handler = createServerRpc({
	id: "25b2dee73b89d7e4be9c90b536f8b3f799a1de4333d0899861cd46a7119e2777",
	name: "createAnalysis",
	filename: "src/lib/api.functions.ts"
}, (opts) => createAnalysis.__executeServer(opts));
var createAnalysis = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = AnalysisInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	const symbol = parsed.data.symbol.replace(/USDT$/, "");
	if (!SYMBOLS.includes(symbol)) throw new Error("VALIDATION");
	return {
		...parsed.data,
		symbol
	};
}).handler(createAnalysis_createServerFn_handler, async ({ context, data }) => {
	if (limited()) return {
		ok: false,
		error: "RATE_LIMITED"
	};
	const plan = await readPlan(context.userId);
	if (!planAllowsSymbol(plan, data.symbol, SYMBOLS)) return {
		ok: false,
		error: "PLAN"
	};
	if (data.depth === "deep" && !PLAN_RULES[plan].deep) return {
		ok: false,
		error: "PLAN"
	};
	if (await analysesToday(context.userId) + (data.depth === "deep" ? 2 : 1) > PLAN_RULES[plan].analysesPerDay) return {
		ok: false,
		error: "QUOTA"
	};
	const interval = data.depth === "deep" ? "4h" : data.interval;
	const pack = await loadCandles(data.symbol, interval);
	const levels = buildLevels(pack.candles);
	if (!levels) return {
		ok: false,
		error: "PROVIDER_UNAVAILABLE"
	};
	const price = pack.candles[pack.candles.length - 1]?.close ?? levels.entry;
	let commentary = await grokText([
		"You are Yar, a calm crypto companion for retail traders.",
		`Write in ${data.locale === "en" ? "English" : "Persian (Farsi)"}, second person, short and warm, never hype.`,
		"Never promise profit, never say guaranteed, never say 100 percent.",
		"Do not invent prices or indicators. You may repeat only numbers that appear in FACTS.",
		"Two or three short sentences. Mention the invalidation idea without new prices.",
		"This is analysis, not financial advice."
	].join(" "), [
		`Symbol ${data.symbol}. Bias ${levels.bias}. Confidence ${levels.confidence}.`,
		`Entry ${levels.entry}. Stop ${levels.stop}. Targets ${levels.targets.join(", ")}. R ${levels.rr}.`,
		`RSI ${levels.rsi}. ATR ${levels.atr}.`,
		`Reasons: ${(data.locale === "en" ? levels.reasons.en : levels.reasons.fa).join(" ")}`,
		data.context ? `User context: ${data.context}` : "",
		pack.stale ? "Market feed was delayed." : ""
	].filter(Boolean).join("\n"), data.depth === "deep" ? 360 : 240);
	let provider = commentary ? "grok" : "rules";
	if (commentary && !digitsOk(commentary, [
		levels.entry,
		levels.stop,
		...levels.targets,
		levels.atr ?? 0,
		price
	])) {
		commentary = null;
		provider = "rules";
	}
	return {
		ok: true,
		provider,
		stale: pack.stale,
		symbol: data.symbol,
		interval,
		price,
		levels,
		commentary,
		candles: pack.candles.slice(-90),
		at: Date.now()
	};
});
var chatWithYar_createServerFn_handler = createServerRpc({
	id: "3d581a9be4f3c8f0efb9d2b532277cf94d30081a96f54679a18085a1b5644131",
	name: "chatWithYar",
	filename: "src/lib/api.functions.ts"
}, (opts) => chatWithYar.__executeServer(opts));
var chatWithYar = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = ChatInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(chatWithYar_createServerFn_handler, async ({ data }) => {
	if (limited()) return {
		ok: false,
		error: "RATE_LIMITED"
	};
	const board = await loadBoard();
	const market = board.tickers.slice(0, 8).map((t) => `${t.symbol} ${t.price} (${t.changePct}%)`).join(", ");
	const usdt = board.usdtIrt ? `USDT/IRT ${board.usdtIrt}` : "USDT/IRT unavailable";
	const system = [
		"You are Yar, a Persian-first crypto copilot inside Cryptoyar.",
		`Reply in ${data.locale === "en" ? "English" : "Persian (Farsi)"}. Sound like a precise friend, not a guru.`,
		"Never promise returns, never say a signal is guaranteed, never ask for seed phrases or withdrawal API keys.",
		"Use only prices from MARKET. If you lack a number, say so and tell the user to run Analyze for coded levels.",
		"Do not tell them to increase leverage. Prefer WAIT when the picture is muddy.",
		"Keep it under 120 words. End with a short risk reminder.",
		data.context ? `User memory: ${data.context}` : ""
	].filter(Boolean).join(" ");
	const history = data.history.map((m) => `${m.role === "yar" ? "Yar" : "User"}: ${m.text}`).join("\n");
	const text = await grokText(system, `MARKET: ${market}. ${usdt}. Fear ${board.fear ?? "n/a"}. Stale ${board.stale}.\n${history}\nUser: ${data.message}`, 420);
	if (text) return {
		ok: true,
		text,
		provider: "grok"
	};
	const btc = board.tickers.find((t) => t.symbol === "BTC");
	return {
		ok: true,
		text: data.locale === "en" ? btc ? `I don't have the model online, so here is only the feed: Bitcoin is ${btc.price} USDT (${btc.changePct}% today). I won't invent a trade. Run Analyze if you want levels from the engine. Risk stays yours.` : "The model and the price feed are both quiet. Try again in a moment. I won't guess a number." : btc ? `مدل الان در دسترس نیست، پس فقط از فید می‌گویم: بیت‌کوین ${btc.price} تتر است و امروز ${btc.changePct}٪ تغییر کرده. سطح ورود نمی‌سازم. برای سطح‌ها دکمه تحلیل را بزن. ریسک با خودت است.` : "هم مدل و هم فید قیمت الان ساکت‌اند. کمی بعد دوباره امتحان کن. عدد حدس نمی‌زنم.",
		provider: "rules"
	};
});
//#endregion
export { chatWithYar_createServerFn_handler, createAnalysis_createServerFn_handler, getCandles_createServerFn_handler, getMarketBoard_createServerFn_handler };
