import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CmQmZaYA.mjs";
import { o as asPlan, t as PLAN_RULES } from "./plans-CjLC-vWL.mjs";
import { cn as _enum, dn as boolean, gn as object, hn as number, un as array, vn as record, yn as string } from "../_libs/@better-auth/core+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account.functions-B5sIWrZW.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ArchiveInput = object({
	xp: number().int().min(0).max(1e6),
	streak: number().int().min(0).max(1e4),
	lastCheckin: string().max(20).nullable(),
	phoneHash: string().max(80).nullable(),
	phoneLast4: string().max(4).nullable(),
	experience: string().max(20).nullable(),
	interest: string().max(20).nullable(),
	risk: string().max(20).nullable(),
	exchange: string().max(40).nullable(),
	locale: _enum(["fa", "en"]),
	theme: _enum(["dark", "light"]),
	latinDigits: boolean(),
	referralCode: string().min(4).max(16),
	referralApplied: boolean(),
	paperCash: number().int().min(0),
	paperStart: number().int().min(0),
	watchlist: array(string().max(12)).max(20),
	analyses: array(object({
		id: string().max(80),
		symbol: string().max(12),
		payload: string().max(4e3)
	})).max(40),
	journal: array(object({
		id: string().max(80),
		text: string().max(800),
		at: number()
	})).max(50),
	alerts: array(object({
		id: string().max(80),
		symbol: string().max(12),
		op: _enum(["above", "below"]),
		price: number()
	})).max(30),
	chat: array(object({
		role: _enum(["user", "yar"]),
		text: string().max(800),
		at: number()
	})).max(40),
	positions: array(object({
		id: string().max(80),
		symbol: string().max(12),
		qtyMicro: number().int(),
		entryMicro: number().int(),
		costMicro: number().int(),
		openedAt: number()
	})).max(30),
	trades: array(object({
		id: string().max(80),
		symbol: string().max(12),
		pnlMicro: number().int(),
		at: number()
	})).max(40),
	lessons: record(string().max(40), object({
		done: boolean(),
		score: number().int()
	})),
	holdings: array(object({
		id: string().max(80),
		symbol: string().max(12),
		qty: number(),
		costUsdt: number()
	})).max(30)
});
async function db() {
	const { getSql } = await import("./db-BBNN38fM.mjs").then((n) => n.t).then((n) => n.t);
	return getSql();
}
function num(v) {
	const n = typeof v === "number" ? v : Number(v);
	return Number.isFinite(n) ? n : 0;
}
async function readPlan(userId) {
	const row = (await (await db())`
    select plan, plan_until from cy_accounts where user_id = ${userId}
  `)[0];
	if (!row) return "free";
	if (row.plan_until && new Date(row.plan_until).getTime() < Date.now() && row.plan !== "free") return "free";
	return asPlan(row.plan);
}
async function analysesToday(userId) {
	return num((await (await db())`
    select count(*) as n from cy_analyses
    where user_id = ${userId} and created_at > now() - interval '24 hours'
  `)[0]?.n);
}
var loadAccount = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("6763822dbe23e4f64642213373b76d9fb79b97ad3613da51a35bc4fae3b1433a"));
var archiveAccount = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = ArchiveInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("fb6e41307001ec82d05cb30f9bc3af6001e7735961dbf18d94b40eb832bd5f6a"));
var adjustCredits = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({
		delta: number().int().min(-20).max(20),
		reason: _enum(["spend", "refund"]),
		key: string().min(4).max(80)
	}).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	if (parsed.data.reason === "spend" && parsed.data.delta >= 0) throw new Error("VALIDATION");
	if (parsed.data.reason === "refund" && parsed.data.delta <= 0) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("665d5f61872ff64834387e2050eb07d26df161c55c4e6adbd1caff70867ffc47"));
var tapHeader = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("69b18277e0d7d12b1c5e5921964e6e19c82cd87a10afa18c080d1488f811e110"));
var requestMembership = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({ plan: _enum(["plus", "pro"]) }).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("2c30024a9d134c1384ad7d5204808d211f1a0546c60496d501b55ed36ac73d1e"));
var requestOrder = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({
		productId: string().min(2).max(24),
		method: _enum([
			"stars",
			"card",
			"usdt"
		]),
		credits: number().int().min(0).max(500),
		note: string().max(80)
	}).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("0ebed12aeb7e2edb391804fc43e5cedb884b015920b538c64bee3d694ff12bf1"));
var listReviews = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("3b8f3fc773ee8ebb64a09cd74d9f4a4a6a762a2924dcad9c4420f874355c9a61"));
var decideReview = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({
		id: string().min(3).max(80),
		accept: boolean()
	}).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("1c1c95c65b6e34f66b10ba822dd75abc3e7d5e5daf6a969c4780b14267412deb"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({ plan: _enum(["plus", "pro"]) }).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(createSsrRpc("aa5f04385356255c428c47351c985c3d00ad5f4b6b7b96cebd0e5dfcfb97180d"));
function planAllowsSymbol(plan, symbol, symbols) {
	const index = symbols.indexOf(symbol);
	if (index < 0) return false;
	return index < PLAN_RULES[plan].market;
}
//#endregion
export { decideReview as a, planAllowsSymbol as c, requestOrder as d, tapHeader as f, createSsrRpc as i, readPlan as l, analysesToday as n, listReviews as o, archiveAccount as r, loadAccount as s, adjustCredits as t, requestMembership as u };
