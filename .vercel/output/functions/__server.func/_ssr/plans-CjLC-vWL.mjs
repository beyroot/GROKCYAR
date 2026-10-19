//#region node_modules/.nitro/vite/services/ssr/assets/plans-CjLC-vWL.js
function rialToToman(rial) {
	return Math.round(rial / 10);
}
function normalizePhone(raw) {
	const fa = "۰۱۲۳۴۵۶۷۸۹";
	const ar = "٠١٢٣٤٥٦٧٨٩";
	let d = raw.trim();
	d = d.replace(/[۰-۹]/g, (c) => String(fa.indexOf(c)));
	d = d.replace(/[٠-٩]/g, (c) => String(ar.indexOf(c)));
	d = d.replace(/[^\d+]/g, "");
	if (d.startsWith("00")) d = `+${d.slice(2)}`;
	if (d.startsWith("+98")) d = d.slice(3);
	else if (d.startsWith("98") && d.length >= 12) d = d.slice(2);
	else if (d.startsWith("+")) return d.length >= 9 && d.length <= 16 ? d : null;
	if (d.startsWith("0")) d = d.slice(1);
	if (!/^\d{10}$/.test(d)) return null;
	return `+98${d}`;
}
function phoneHash(e164) {
	let h = 5381;
	for (let i = 0; i < e164.length; i++) h = (h << 5) + h + e164.charCodeAt(i) >>> 0;
	return h.toString(16).padStart(8, "0");
}
function ema(values, period) {
	if (values.length < period || period <= 0) return null;
	const k = 2 / (period + 1);
	let prev = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
	for (let i = period; i < values.length; i++) prev = values[i] * k + prev * (1 - k);
	return prev;
}
function rsi(values, period = 14) {
	if (values.length < period + 1) return null;
	let gains = 0;
	let losses = 0;
	for (let i = values.length - period; i < values.length; i++) {
		const diff = values[i] - values[i - 1];
		if (diff >= 0) gains += diff;
		else losses -= diff;
	}
	if (losses === 0) return 100;
	return 100 - 100 / (1 + gains / period / (losses / period));
}
function atr(candles, period = 14) {
	if (candles.length < period + 1) return null;
	let sum = 0;
	for (let i = candles.length - period; i < candles.length; i++) {
		const c = candles[i];
		const prev = candles[i - 1].close;
		sum += Math.max(c.high - c.low, Math.abs(c.high - prev), Math.abs(c.low - prev));
	}
	return sum / period;
}
function roundPrice(n) {
	if (!Number.isFinite(n)) return 0;
	const abs = Math.abs(n);
	const f = 10 ** (abs >= 1e3 ? 2 : abs >= 1 ? 4 : abs >= .01 ? 6 : 8);
	return Math.round(n * f) / f;
}
function buildLevels(candles) {
	if (candles.length < 30) return null;
	const closes = candles.map((c) => c.close);
	const last = closes[closes.length - 1];
	if (!Number.isFinite(last) || last <= 0) return null;
	const ema20 = ema(closes, 20);
	const ema50 = closes.length >= 50 ? ema(closes, 50) : null;
	const rsi14 = rsi(closes, 14);
	const atr14 = atr(candles, 14);
	if (ema20 == null || rsi14 == null || atr14 == null || atr14 <= 0) return null;
	const up = last > ema20 && (ema50 == null || ema20 >= ema50);
	const down = last < ema20 && (ema50 == null || ema20 <= ema50);
	let bias = "WAIT";
	let confidence = 44;
	const fa = [];
	const en = [];
	if (rsi14 < 32 && up) {
		bias = "BUY";
		confidence = 66;
		fa.push("RSI در ناحیهٔ اشباع فروش است و قیمت هنوز بالای میانگین کوتاه‌مدت مانده.");
		en.push("RSI is washed out and price still holds the short average.");
	} else if (rsi14 > 72 && down) {
		bias = "SELL";
		confidence = 64;
		fa.push("RSI در ناحیهٔ اشباع خرید است و میانگین کوتاه‌مدت رو به پایین است.");
		en.push("RSI is hot and the short average slopes down.");
	} else if (rsi14 >= 45 && rsi14 <= 55) {
		bias = "WAIT";
		confidence = 40;
		fa.push("مومنتوم در میانهٔ بازه است و جهت روشنی ندارد.");
		en.push("Momentum sits mid-range with no clear direction.");
	} else if (up && rsi14 < 64) {
		bias = "BUY";
		confidence = 57;
		fa.push("قیمت بالای میانگین ۲۰ است؛ اعتماد متوسط.");
		en.push("Price is above the 20-period average, with modest confidence.");
	} else if (down && rsi14 > 38) {
		bias = "SELL";
		confidence = 55;
		fa.push("قیمت زیر میانگین ۲۰ مانده و فشار فروش هنوز هست.");
		en.push("Price is under the 20-period average and sellers are still there.");
	} else {
		bias = "WAIT";
		confidence = 38;
		fa.push("نشانه‌ها هم‌جهت نیستند. صبر بهتر از ورود عجولانه است.");
		en.push("The signs disagree. Waiting beats a rushed entry.");
	}
	const stopDist = atr14 * (bias === "WAIT" ? 1 : 1.6);
	const targetDist = stopDist * (bias === "WAIT" ? 1 : 2);
	let entry = roundPrice(last);
	let stop = roundPrice(bias === "SELL" ? last + stopDist : last - stopDist);
	const tp1 = roundPrice(bias === "SELL" ? last - targetDist : last + targetDist);
	const tp2 = roundPrice(bias === "SELL" ? last - targetDist * 1.6 : last + targetDist * 1.6);
	const risk = Math.abs(entry - stop);
	const reward = Math.abs(tp1 - entry);
	let rr = risk > 0 ? Math.round(reward / risk * 100) / 100 : 0;
	if (bias !== "WAIT" && rr < 1.5) {
		bias = "WAIT";
		confidence = Math.min(confidence, 44);
		stop = roundPrice(last - atr14);
		rr = 1;
		fa.push("نسبت پاداش به ریسک زیر ۱٫۵ بود، برای همین سناریو به «صبر» برگشت.");
		en.push("Reward-to-risk was under 1.5, so the call fell back to wait.");
	}
	confidence = Math.max(30, Math.min(84, Math.round(confidence)));
	const bandLo = roundPrice(last - atr14);
	const bandHi = roundPrice(last + atr14);
	const invalidation = {
		fa: bias === "BUY" ? `اگر کندل زیر ${stop} ببندد، این سناریو باطل است.` : bias === "SELL" ? `اگر کندل بالای ${stop} ببندد، این سناریو باطل است.` : `تا وقتی قیمت بین ${bandLo} و ${bandHi} بماند، ورود تازه توجیه ندارد.`,
		en: bias === "BUY" ? `This idea is invalid if a candle closes below ${stop}.` : bias === "SELL" ? `This idea is invalid if a candle closes above ${stop}.` : `No fresh entry while price stays between ${bandLo} and ${bandHi}.`
	};
	return {
		bias,
		confidence,
		entry,
		stop,
		targets: [tp1, tp2],
		rr,
		actionable: bias !== "WAIT",
		watch: bias === "WAIT" ? {
			lo: bandLo,
			hi: bandHi
		} : null,
		rsi: Math.round(rsi14 * 10) / 10,
		atr: roundPrice(atr14),
		invalidation,
		reasons: {
			fa,
			en
		}
	};
}
function quickBias(changePct) {
	if (changePct >= 5) return {
		bias: "WAIT",
		confidence: 56,
		fa: "رشد امروز تند است؛ دنبال کردنش معمولاً دیر است.",
		en: "Today's rally is fast. Chasing it is usually late."
	};
	if (changePct <= -5) return {
		bias: "WAIT",
		confidence: 58,
		fa: "افت تند است. اول ثبات را ببین، بعد تصمیم بگیر.",
		en: "The drop is sharp. Let it stabilize before you decide."
	};
	if (changePct > 1.2) return {
		bias: "BUY",
		confidence: 52,
		fa: "حرکت مثبت ملایم؛ فقط اگر حد ضرر منطقی جا شود بررسی‌اش کن.",
		en: "Mild strength. Only look if a stop actually fits."
	};
	if (changePct < -1.2) return {
		bias: "SELL",
		confidence: 50,
		fa: "ضعف کوتاه‌مدت دیده می‌شود. برای خرید عجله نکن.",
		en: "Short-term weakness. Don't rush a buy."
	};
	return {
		bias: "WAIT",
		confidence: 44,
		fa: "بازار این نماد ساکت است و جهت شفافی ندارد.",
		en: "This market is quiet and has no clear direction."
	};
}
function applyCredit(input) {
	if (input.entries.some((e) => e.idempotencyKey === input.idempotencyKey)) return {
		ok: true,
		balance: input.balance,
		entries: input.entries,
		applied: false
	};
	if (input.balance + input.delta < 0) return {
		ok: false,
		code: "INSUFFICIENT_CREDITS"
	};
	const balanceAfter = input.balance + input.delta;
	const entry = {
		id: input.id ?? `led_${input.idempotencyKey}`,
		delta: input.delta,
		balanceAfter,
		reason: input.reason,
		idempotencyKey: input.idempotencyKey,
		at: input.now ?? 0
	};
	return {
		ok: true,
		balance: balanceAfter,
		entries: [...input.entries, entry],
		applied: true
	};
}
function evaluateSignal(signal, price) {
	if (signal.bias === "WAIT") return {
		outcome: "skipped",
		r: null
	};
	const risk = Math.abs(signal.entry - signal.stop);
	if (!(risk > 0) || !(price > 0)) return {
		outcome: "open",
		r: null
	};
	const favorable = signal.bias === "BUY" ? price - signal.entry : signal.entry - price;
	const r = Math.round(favorable / risk * 100) / 100;
	const hitStop = signal.bias === "BUY" ? price <= signal.stop : price >= signal.stop;
	const hitTarget = signal.bias === "BUY" ? price >= signal.targets[0] : price <= signal.targets[0];
	if (hitStop) return {
		outcome: "loss",
		r: -1
	};
	if (hitTarget) return {
		outcome: "win",
		r
	};
	return {
		outcome: "open",
		r
	};
}
function trackStats(rows) {
	const closed = rows.filter((r) => r.outcome === "win" || r.outcome === "loss");
	const wins = closed.filter((r) => r.outcome === "win").length;
	const winRate = closed.length ? Math.round(wins / closed.length * 100) : null;
	const rs = closed.map((r) => r.r).filter((n) => n != null);
	const avgR = rs.length ? Math.round(rs.reduce((a, b) => a + b, 0) / rs.length * 100) / 100 : null;
	let peak = 0;
	let eq = 0;
	let maxDd = 0;
	for (const row of closed) {
		eq += row.r ?? 0;
		peak = Math.max(peak, eq);
		maxDd = Math.min(maxDd, eq - peak);
	}
	return {
		closed: closed.length,
		winRate,
		avgR,
		maxDd: Math.round(maxDd * 100) / 100
	};
}
function openSpot(input) {
	if (input.priceMicro <= 0 || input.spendMicro <= 0) return {
		ok: false,
		code: "PRICE"
	};
	if (input.cashMicro < input.spendMicro) return {
		ok: false,
		code: "INSUFFICIENT"
	};
	const feeMicro = Math.floor(input.spendMicro * 10 / 1e4);
	const net = input.spendMicro - feeMicro;
	const qtyMicro = Number(BigInt(net) * 1000000n / BigInt(input.priceMicro));
	if (qtyMicro <= 0) return {
		ok: false,
		code: "PRICE"
	};
	return {
		ok: true,
		cashMicro: input.cashMicro - input.spendMicro,
		qtyMicro,
		feeMicro,
		costMicro: input.spendMicro
	};
}
function closeSpot(input) {
	if (input.priceMicro <= 0 || input.qtyMicro <= 0) return {
		ok: false,
		code: "PRICE"
	};
	const gross = Number(BigInt(input.qtyMicro) * BigInt(input.priceMicro) / 1000000n);
	const feeMicro = Math.floor(gross * 10 / 1e4);
	const proceedsMicro = gross - feeMicro;
	return {
		ok: true,
		cashMicro: input.cashMicro + proceedsMicro,
		feeMicro,
		pnlMicro: proceedsMicro - input.costMicro,
		proceedsMicro
	};
}
function mistakeFlags(trades, now, equityMicro) {
	const dayAgo = now - 864e5;
	const today = trades.filter((t) => t.at >= dayAgo);
	const flags = [];
	if (today.length >= 6) flags.push("overtrade");
	const last3 = trades.slice(-3);
	if (last3.length === 3 && last3.every((t) => t.pnlMicro < 0)) flags.push("revenge");
	const dayPnl = today.reduce((sum, t) => sum + t.pnlMicro, 0);
	if (equityMicro > 0 && dayPnl < 0 && Math.abs(dayPnl) > equityMicro * .05) flags.push("risk");
	return flags;
}
function moodKey(value) {
	if (value == null) return "unknown";
	if (value < 25) return "extremeFear";
	if (value < 45) return "fear";
	if (value <= 55) return "neutral";
	if (value < 75) return "greed";
	return "extremeGreed";
}
function synthCandles(price, n, seed, stepSec, nowSec) {
	let p = price * .98;
	let s = seed || 1;
	const out = [];
	for (let i = n - 1; i >= 0; i--) {
		s = Math.imul(s, 1664525) + 1013904223 >>> 0;
		const drift = (s % 1e3 / 1e3 - .48) * price * .012;
		const open = p;
		const close = Math.max(price * .4, p + drift);
		const high = Math.max(open, close) * (1 + (s >>> 8) % 40 / 1e4);
		const low = Math.min(open, close) * (1 - (s >>> 16) % 40 / 1e4);
		out.push({
			time: nowSec - i * stepSec,
			open: roundPrice(open),
			high: roundPrice(high),
			low: roundPrice(low),
			close: roundPrice(close)
		});
		p = close;
	}
	const last = out[out.length - 1];
	if (last) {
		last.close = roundPrice(price);
		last.high = roundPrice(Math.max(last.high, price));
		last.low = roundPrice(Math.min(last.low, price));
	}
	return out;
}
/** Persian note shown instead of entry/stop/targets on a WAIT signal. */
var WAIT_NOTE_FA = "فعلاً نقطه ورود مناسبی نیست؛ منتظر سیگنال بعدی بمان.";
var WAIT_NOTE_EN = "No good entry right now; wait for the next signal.";
/**
* The trade levels a user may see. WAIT signals have none: returns null so
* no entry, stop loss or target is ever rendered or shared for them.
*/
function tradeLevels(signal) {
	if (signal.bias === "WAIT") return null;
	if (signal.entry == null || signal.stop == null || !signal.targets?.length) return null;
	return {
		entry: signal.entry,
		stop: signal.stop,
		targets: signal.targets
	};
}
var PLAN_RULES = {
	free: {
		market: 4,
		goods: false,
		league: false,
		journal: false,
		alerts: false,
		portfolio: false,
		deep: false,
		academy: 3,
		analysesPerDay: 1
	},
	plus: {
		market: 99,
		goods: true,
		league: true,
		journal: true,
		alerts: true,
		portfolio: false,
		deep: false,
		academy: 8,
		analysesPerDay: 8
	},
	pro: {
		market: 99,
		goods: true,
		league: true,
		journal: true,
		alerts: true,
		portfolio: true,
		deep: true,
		academy: 99,
		analysesPerDay: 30
	}
};
function asPlan(value) {
	return value === "plus" || value === "pro" ? value : "free";
}
function allows(plan, key) {
	return PLAN_RULES[plan][key];
}
//#endregion
export { roundPrice as _, applyCredit as a, tradeLevels as b, closeSpot as c, moodKey as d, normalizePhone as f, rialToToman as g, quickBias as h, allows as i, evaluateSignal as l, phoneHash as m, WAIT_NOTE_EN as n, asPlan as o, openSpot as p, WAIT_NOTE_FA as r, buildLevels as s, PLAN_RULES as t, mistakeFlags as u, synthCandles as v, trackStats as y };
