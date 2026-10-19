import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { t as authMiddleware } from "./middleware-CmQmZaYA.mjs";
import { a as applyCredit, o as asPlan } from "./plans-CjLC-vWL.mjs";
import { cn as _enum, dn as boolean, gn as object, hn as number, un as array, vn as record, yn as string } from "../_libs/@better-auth/core+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account.functions-CW1NlK0J.js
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
function str(v) {
	return typeof v === "string" && v.length ? v : null;
}
async function logEvent(userId, kind, payload) {
	await (await db())`insert into cy_events (user_id, kind, payload) values (${userId}, ${kind}, ${JSON.stringify(payload).slice(0, 4e3)})`;
}
async function load(userId, fresh) {
	await ensureAdminCols();
	const sql = await db();
	const account = (await sql`select * from cy_accounts where user_id = ${userId}`)[0] ?? {};
	const watch = await sql`select symbol from cy_watch where user_id = ${userId}`;
	const analyses = await sql`
    select id, symbol, payload from cy_analyses where user_id = ${userId} order by created_at desc limit 40
  `;
	const journal = await sql`
    select id, body, at_ms from cy_journal where user_id = ${userId} order by at_ms desc limit 50
  `;
	const alerts = await sql`
    select id, symbol, op, price from cy_alerts where user_id = ${userId}
  `;
	const chat = await sql`
    select role, body, at_ms from cy_chat where user_id = ${userId} order by id desc limit 40
  `;
	const positions = await sql`select * from cy_positions where user_id = ${userId}`;
	const trades = await sql`select * from cy_trades where user_id = ${userId} order by at_ms desc limit 40`;
	const orders = await sql`select * from cy_orders where user_id = ${userId} order by at_ms desc limit 30`;
	const lessons = await sql`select lesson_id, score from cy_lessons where user_id = ${userId}`;
	const holdings = await sql`select * from cy_holdings where user_id = ${userId}`;
	const ledger = await sql`
    select * from cy_ledger where user_id = ${userId} order by at_ms desc limit 40
  `;
	const lessonMap = {};
	for (const lesson of lessons) lessonMap[lesson.lesson_id] = {
		done: true,
		score: num(lesson.score)
	};
	const until = account.plan_until ? new Date(String(account.plan_until)).getTime() : null;
	return {
		fresh,
		plan: until && until < Date.now() ? "free" : asPlan(account.plan),
		planUntil: until,
		credits: num(account.credits ?? 3),
		xp: num(account.xp),
		streak: num(account.streak),
		lastCheckin: str(account.last_checkin),
		phoneHash: str(account.phone_hash),
		phoneLast4: str(account.phone_last4),
		experience: str(account.experience),
		interest: str(account.interest),
		risk: str(account.risk),
		exchange: str(account.exchange),
		locale: account.locale === "en" ? "en" : "fa",
		theme: account.theme === "light" ? "light" : "dark",
		latinDigits: account.latin_digits !== false,
		referralCode: str(account.referral_code) ?? "CY7K2M",
		referralApplied: Boolean(account.referral_applied),
		paperCash: num(account.paper_cash ?? 1e9),
		paperStart: num(account.paper_start ?? 1e9),
		watchlist: watch.map((row) => row.symbol),
		analyses,
		journal: journal.map((row) => ({
			id: row.id,
			text: row.body,
			at: num(row.at_ms)
		})),
		alerts: alerts.filter((row) => row.op === "above" || row.op === "below").map((row) => ({
			id: row.id,
			symbol: row.symbol,
			op: row.op,
			price: num(row.price)
		})),
		chat: chat.reverse().filter((row) => row.role === "user" || row.role === "yar").map((row) => ({
			role: row.role,
			text: row.body,
			at: num(row.at_ms)
		})),
		positions: positions.map((row) => ({
			id: String(row.id),
			symbol: String(row.symbol),
			qtyMicro: num(row.qty_micro),
			entryMicro: num(row.entry_micro),
			costMicro: num(row.cost_micro),
			openedAt: num(row.opened_at)
		})),
		trades: trades.map((row) => ({
			id: String(row.id),
			symbol: String(row.symbol),
			pnlMicro: num(row.pnl_micro),
			at: num(row.at_ms)
		})),
		orders: orders.map((row) => ({
			id: String(row.id),
			productId: String(row.product_id),
			method: String(row.method),
			status: String(row.status),
			credits: num(row.credits),
			tracking: String(row.tracking ?? ""),
			note: String(row.note ?? ""),
			at: num(row.at_ms)
		})),
		lessons: lessonMap,
		holdings: holdings.map((row) => ({
			id: String(row.id),
			symbol: String(row.symbol),
			qty: num(row.qty),
			costUsdt: num(row.cost_usdt)
		})),
		ledger: ledger.reverse().map((row) => ({
			id: String(row.id),
			delta: num(row.delta),
			balanceAfter: num(row.balance_after),
			reason: String(row.reason),
			idempotencyKey: String(row.idempotency_key),
			at: num(row.at_ms)
		})),
		isAdmin: Boolean(account.is_admin)
	};
}
var loadAccount_createServerFn_handler = createServerRpc({
	id: "6763822dbe23e4f64642213373b76d9fb79b97ad3613da51a35bc4fae3b1433a",
	name: "loadAccount",
	filename: "src/lib/account.functions.ts"
}, (opts) => loadAccount.__executeServer(opts));
var loadAccount = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadAccount_createServerFn_handler, async ({ context }) => {
	const sql = await db();
	if (!(await sql`select user_id from cy_accounts where user_id = ${context.userId}`).length) {
		const code = `CY${context.userId.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase() || "7K2M"}`;
		await sql`
        insert into cy_accounts (user_id, referral_code) values (${context.userId}, ${code})
        on conflict (user_id) do nothing
      `;
		await sql`
        insert into cy_ledger (id, user_id, delta, balance_after, reason, idempotency_key, at_ms)
        values (${`led_welcome_${context.userId}`}, ${context.userId}, 3, 3, 'welcome', 'welcome', ${Date.now()})
        on conflict (user_id, idempotency_key) do nothing
      `;
		await logEvent(context.userId, "account_open", { plan: "free" });
		return load(context.userId, true);
	}
	return load(context.userId, false);
});
var archiveAccount_createServerFn_handler = createServerRpc({
	id: "fb6e41307001ec82d05cb30f9bc3af6001e7735961dbf18d94b40eb832bd5f6a",
	name: "archiveAccount",
	filename: "src/lib/account.functions.ts"
}, (opts) => archiveAccount.__executeServer(opts));
var archiveAccount = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = ArchiveInput.safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(archiveAccount_createServerFn_handler, async ({ context, data }) => {
	const userId = context.userId;
	const sql = await db();
	await sql`
      insert into cy_accounts (user_id, referral_code)
      values (${userId}, ${data.referralCode})
      on conflict (user_id) do nothing
    `;
	await sql`
      update cy_accounts set
        xp = ${data.xp},
        streak = ${data.streak},
        last_checkin = ${data.lastCheckin},
        phone_hash = ${data.phoneHash},
        phone_last4 = ${data.phoneLast4},
        experience = ${data.experience},
        interest = ${data.interest},
        risk = ${data.risk},
        exchange = ${data.exchange},
        locale = ${data.locale},
        theme = ${data.theme},
        latin_digits = ${data.latinDigits},
        referral_code = ${data.referralCode},
        referral_applied = ${data.referralApplied},
        paper_cash = ${data.paperCash},
        paper_start = ${data.paperStart},
        updated_at = now()
      where user_id = ${userId}
    `;
	await replaceChildren(userId, data);
	await logEvent(userId, "archive", {
		xp: data.xp,
		journal: data.journal.length,
		analyses: data.analyses.length
	});
	return { ok: true };
});
async function replaceChildren(userId, data) {
	const sql = await db();
	await sql`delete from cy_watch where user_id = ${userId}`;
	await sql`delete from cy_analyses where user_id = ${userId}`;
	await sql`delete from cy_journal where user_id = ${userId}`;
	await sql`delete from cy_alerts where user_id = ${userId}`;
	await sql`delete from cy_chat where user_id = ${userId}`;
	await sql`delete from cy_positions where user_id = ${userId}`;
	await sql`delete from cy_trades where user_id = ${userId}`;
	await sql`delete from cy_lessons where user_id = ${userId}`;
	await sql`delete from cy_holdings where user_id = ${userId}`;
	for (const symbol of data.watchlist) await sql`insert into cy_watch (user_id, symbol) values (${userId}, ${symbol}) on conflict do nothing`;
	for (const row of data.analyses) await sql`
      insert into cy_analyses (id, user_id, symbol, payload) values (${row.id}, ${userId}, ${row.symbol}, ${row.payload})
      on conflict (id) do nothing
    `;
	for (const row of data.journal) await sql`insert into cy_journal (id, user_id, body, at_ms) values (${row.id}, ${userId}, ${row.text}, ${row.at}) on conflict (id) do nothing`;
	for (const row of data.alerts) await sql`insert into cy_alerts (id, user_id, symbol, op, price) values (${row.id}, ${userId}, ${row.symbol}, ${row.op}, ${row.price}) on conflict (id) do nothing`;
	for (const row of data.chat) await sql`insert into cy_chat (user_id, role, body, at_ms) values (${userId}, ${row.role}, ${row.text}, ${row.at})`;
	for (const row of data.positions) await sql`
      insert into cy_positions (id, user_id, symbol, qty_micro, entry_micro, cost_micro, opened_at)
      values (${row.id}, ${userId}, ${row.symbol}, ${row.qtyMicro}, ${row.entryMicro}, ${row.costMicro}, ${row.openedAt})
      on conflict (id) do nothing
    `;
	for (const row of data.trades) await sql`
      insert into cy_trades (id, user_id, symbol, pnl_micro, at_ms)
      values (${row.id}, ${userId}, ${row.symbol}, ${row.pnlMicro}, ${row.at})
      on conflict (id) do nothing
    `;
	for (const [id, lesson] of Object.entries(data.lessons)) await sql`
      insert into cy_lessons (user_id, lesson_id, score) values (${userId}, ${id}, ${lesson.score})
      on conflict (user_id, lesson_id) do update set score = excluded.score
    `;
	for (const row of data.holdings) await sql`
      insert into cy_holdings (id, user_id, symbol, qty, cost_usdt)
      values (${row.id}, ${userId}, ${row.symbol}, ${row.qty}, ${row.costUsdt})
      on conflict (id) do nothing
    `;
}
async function mutateCredits(userId, delta, reason, key) {
	const sql = await db();
	const balance = num((await sql`select credits from cy_accounts where user_id = ${userId}`)[0]?.credits);
	const entries = await sql`select idempotency_key from cy_ledger where user_id = ${userId}`;
	const led = applyCredit({
		balance,
		entries: entries.map((row) => ({
			id: row.idempotency_key,
			delta: 0,
			balanceAfter: balance,
			reason,
			idempotencyKey: row.idempotency_key,
			at: 0
		})),
		delta,
		reason,
		idempotencyKey: key,
		now: Date.now()
	});
	if (!led.ok) return {
		ok: false,
		error: "CREDITS",
		credits: balance
	};
	if (led.applied) {
		const entry = led.entries[led.entries.length - 1];
		await sql`update cy_accounts set credits = ${led.balance}, updated_at = now() where user_id = ${userId}`;
		await sql`
      insert into cy_ledger (id, user_id, delta, balance_after, reason, idempotency_key, at_ms)
      values (${entry.id}, ${userId}, ${entry.delta}, ${entry.balanceAfter}, ${entry.reason}, ${entry.idempotencyKey}, ${entry.at})
      on conflict (user_id, idempotency_key) do nothing
    `;
		await logEvent(userId, reason, {
			delta,
			key
		});
	}
	return {
		ok: true,
		credits: led.balance,
		applied: led.applied
	};
}
var adjustCredits_createServerFn_handler = createServerRpc({
	id: "665d5f61872ff64834387e2050eb07d26df161c55c4e6adbd1caff70867ffc47",
	name: "adjustCredits",
	filename: "src/lib/account.functions.ts"
}, (opts) => adjustCredits.__executeServer(opts));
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
}).handler(adjustCredits_createServerFn_handler, async ({ context, data }) => mutateCredits(context.userId, data.delta, data.reason, data.key));
async function ensureAdminCols() {
	const sql = await db();
	await sql`alter table cy_accounts add column if not exists is_admin boolean not null default false`;
	await sql`alter table cy_accounts add column if not exists header_streak integer not null default 0`;
	await sql`alter table cy_accounts add column if not exists header_at bigint not null default 0`;
}
var tapHeader_createServerFn_handler = createServerRpc({
	id: "69b18277e0d7d12b1c5e5921964e6e19c82cd87a10afa18c080d1488f811e110",
	name: "tapHeader",
	filename: "src/lib/account.functions.ts"
}, (opts) => tapHeader.__executeServer(opts));
var tapHeader = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(tapHeader_createServerFn_handler, async ({ context }) => {
	await ensureAdminCols();
	const sql = await db();
	const userId = context.userId;
	await sql`
      insert into cy_accounts (user_id, referral_code) values (${userId}, ${"CY7K2M"})
      on conflict (user_id) do nothing
    `;
	if ((await sql`
      select header_streak, header_at, is_admin from cy_accounts where user_id = ${userId}
    `)[0]?.is_admin) return {
		admin: true,
		streak: 5
	};
	const now = Date.now();
	const next = (await sql`
      update cy_accounts
      set
        header_streak = case when ${now} - header_at < 2800 then header_streak + 1 else 1 end,
        header_at = ${now},
        is_admin = is_admin or (case when ${now} - header_at < 2800 then header_streak + 1 else 1 end) >= 5,
        updated_at = now()
      where user_id = ${userId}
      returning header_streak, is_admin
    `)[0];
	return {
		admin: Boolean(next?.is_admin),
		streak: num(next?.header_streak)
	};
});
var requestMembership_createServerFn_handler = createServerRpc({
	id: "2c30024a9d134c1384ad7d5204808d211f1a0546c60496d501b55ed36ac73d1e",
	name: "requestMembership",
	filename: "src/lib/account.functions.ts"
}, (opts) => requestMembership.__executeServer(opts));
var requestMembership = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({ plan: _enum(["plus", "pro"]) }).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(requestMembership_createServerFn_handler, async ({ context, data }) => {
	const sql = await db();
	const id = `sub_${Date.now()}`;
	const tracking = id.slice(-6).toUpperCase();
	await sql`
      insert into cy_orders (id, user_id, product_id, method, status, credits, tracking, note, at_ms)
      values (${id}, ${context.userId}, ${data.plan}, 'plan', 'pending_review', 0, ${tracking}, 'membership request', ${Date.now()})
    `;
	await logEvent(context.userId, "plan-request", {
		plan: data.plan,
		id
	});
	return {
		ok: true,
		id,
		tracking,
		plan: data.plan
	};
});
var requestOrder_createServerFn_handler = createServerRpc({
	id: "0ebed12aeb7e2edb391804fc43e5cedb884b015920b538c64bee3d694ff12bf1",
	name: "requestOrder",
	filename: "src/lib/account.functions.ts"
}, (opts) => requestOrder.__executeServer(opts));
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
}).handler(requestOrder_createServerFn_handler, async ({ context, data }) => {
	const credits = {
		c10: 10,
		c30: 33,
		c100: 115,
		pro: 0,
		referral: 5
	}[data.productId];
	if (credits == null) throw new Error("VALIDATION");
	const sql = await db();
	const id = `o_${Date.now()}`;
	const tracking = id.slice(-6).toUpperCase();
	await sql`
      insert into cy_orders (id, user_id, product_id, method, status, credits, tracking, note, at_ms)
      values (${id}, ${context.userId}, ${data.productId}, ${data.method}, 'pending_review', ${credits}, ${tracking}, ${data.note}, ${Date.now()})
    `;
	return {
		ok: true,
		id,
		tracking,
		credits
	};
});
var listReviews_createServerFn_handler = createServerRpc({
	id: "3b8f3fc773ee8ebb64a09cd74d9f4a4a6a762a2924dcad9c4420f874355c9a61",
	name: "listReviews",
	filename: "src/lib/account.functions.ts"
}, (opts) => listReviews.__executeServer(opts));
var listReviews = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listReviews_createServerFn_handler, async ({ context }) => {
	await ensureAdminCols();
	const sql = await db();
	if (!(await sql`select is_admin from cy_accounts where user_id = ${context.userId}`)[0]?.is_admin) return [];
	return (await sql`
      select id, user_id, product_id, method, credits, tracking, note, at_ms
      from cy_orders where status = 'pending_review' order by at_ms asc limit 40
    `).map((row) => ({
		id: String(row.id),
		userId: String(row.user_id),
		productId: String(row.product_id),
		method: String(row.method),
		credits: num(row.credits),
		tracking: String(row.tracking ?? ""),
		note: String(row.note ?? ""),
		at: num(row.at_ms)
	}));
});
var decideReview_createServerFn_handler = createServerRpc({
	id: "1c1c95c65b6e34f66b10ba822dd75abc3e7d5e5daf6a969c4780b14267412deb",
	name: "decideReview",
	filename: "src/lib/account.functions.ts"
}, (opts) => decideReview.__executeServer(opts));
var decideReview = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({
		id: string().min(3).max(80),
		accept: boolean()
	}).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(decideReview_createServerFn_handler, async ({ context, data }) => {
	await ensureAdminCols();
	const sql = await db();
	if (!(await sql`select is_admin from cy_accounts where user_id = ${context.userId}`)[0]?.is_admin) return {
		ok: false,
		error: "ADMIN"
	};
	const order = (await sql`
      select id, user_id, product_id, credits, status from cy_orders where id = ${data.id}
    `)[0];
	if (!order || String(order.status) !== "pending_review") return {
		ok: false,
		error: "MISSING"
	};
	const owner = String(order.user_id);
	const product = String(order.product_id);
	await sql`update cy_orders set status = ${data.accept ? "paid" : "rejected"} where id = ${data.id}`;
	let plan = null;
	let planUntil = null;
	let credits = null;
	if (data.accept && (product === "plus" || product === "pro")) {
		plan = product;
		planUntil = Date.now() + 2592e6;
		const until = new Date(planUntil).toISOString();
		await sql`
        update cy_accounts set plan = ${plan}, plan_until = ${until}, updated_at = now() where user_id = ${owner}
      `;
	}
	const grant = num(order.credits);
	if (data.accept && grant > 0) credits = (await mutateCredits(owner, grant, "purchase", `order:${data.id}`)).credits;
	await logEvent(context.userId, "review", {
		id: data.id,
		accept: data.accept,
		owner
	});
	return {
		ok: true,
		userId: owner,
		plan,
		planUntil,
		credits
	};
});
var subscribePlan_createServerFn_handler = createServerRpc({
	id: "aa5f04385356255c428c47351c985c3d00ad5f4b6b7b96cebd0e5dfcfb97180d",
	name: "subscribePlan",
	filename: "src/lib/account.functions.ts"
}, (opts) => subscribePlan.__executeServer(opts));
var subscribePlan = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const parsed = object({ plan: _enum(["plus", "pro"]) }).safeParse(input);
	if (!parsed.success) throw new Error("VALIDATION");
	return parsed.data;
}).handler(subscribePlan_createServerFn_handler, async ({ context, data }) => {
	const sql = await db();
	const id = `sub_${Date.now()}`;
	const tracking = id.slice(-6).toUpperCase();
	await sql`
      insert into cy_orders (id, user_id, product_id, method, status, credits, tracking, note, at_ms)
      values (${id}, ${context.userId}, ${data.plan}, 'plan', 'pending_review', 0, ${tracking}, 'membership request', ${Date.now()})
    `;
	return {
		ok: true,
		pending: true,
		id,
		tracking,
		plan: data.plan
	};
});
//#endregion
export { adjustCredits_createServerFn_handler, archiveAccount_createServerFn_handler, decideReview_createServerFn_handler, listReviews_createServerFn_handler, loadAccount_createServerFn_handler, requestMembership_createServerFn_handler, requestOrder_createServerFn_handler, subscribePlan_createServerFn_handler, tapHeader_createServerFn_handler };
