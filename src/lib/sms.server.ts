import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { getRequest } from "@tanstack/react-start/server";
import { hashPassword } from "better-auth/crypto";
import { auth } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { normalizePhone } from "@/lib/engine";

const PEPPER = "cryptoyar-sms-otp-v1";
const LINE = 500031995747754;
const TTL_MS = 3 * 60 * 1000;
const RESEND_MS = 60 * 1000;
const MAX_ATTEMPTS = 5;

function apiKey(): string {
  return process.env.SMSIR_API_KEY?.trim() || "fhJiEB6ogNWfUOzDSC0hHF2VeLvCQTDW5i1335qrfW2ftx6S";
}

function hashCode(phone: string, code: string): string {
  return createHash("sha256").update(`${PEPPER}:${phone}:${code}`).digest("hex");
}

function sameHash(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function phoneEmail(e164: string): string {
  return `${e164.replace("+", "")}@phone.cryptoyar.app`;
}

export async function requestSmsCode(rawPhone: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const phone = normalizePhone(rawPhone);
  if (!phone || !phone.startsWith("+98")) return { ok: false, error: "شماره موبایل ایران را درست وارد کن." };
  const sql = await getSql();
  const now = new Date();
  const rows = await sql<{ sent_at: Date | string }>`select sent_at from cy_sms_otp where phone = ${phone}`;
  const sentAt = rows[0] ? new Date(rows[0].sent_at).getTime() : 0;
  if (sentAt && now.getTime() - sentAt < RESEND_MS) {
    return { ok: false, error: "کد قبلی هنوز معتبر است. یک دقیقه بعد دوباره بخواه." };
  }
  const code = String(randomInt(0, 100000)).padStart(5, "0");
  const mobile = `0${phone.slice(3)}`;
  const sent = await fetch("https://api.sms.ir/v1/send/bulk", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "x-api-key": apiKey(),
    },
    body: JSON.stringify({
      lineNumber: LINE,
      messageText: `کد ورود کریپتویار: ${code}\nاین کد را به کسی نده.`,
      mobiles: [mobile],
    }),
    signal: AbortSignal.timeout(12_000),
  });
  const body = (await sent.json().catch(() => null)) as { status?: number; message?: string } | null;
  if (!sent.ok || body?.status !== 1) {
    const message = body?.message ?? "";
    if (message.includes("اعتبار")) return { ok: false, error: "اعتبار پیامک تمام شده. کمی بعد دوباره امتحان کن." };
    return { ok: false, error: "ارسال پیامک انجام نشد. دوباره امتحان کن." };
  }
  const expires = new Date(now.getTime() + TTL_MS);
  await sql`
    insert into cy_sms_otp (phone, code_hash, expires_at, attempts, sent_at)
    values (${phone}, ${hashCode(phone, code)}, ${expires.toISOString()}, 0, ${now.toISOString()})
    on conflict (phone) do update set
      code_hash = excluded.code_hash,
      expires_at = excluded.expires_at,
      attempts = 0,
      sent_at = excluded.sent_at
  `;
  return { ok: true };
}

async function openSession(phone: string): Promise<string> {
  const email = phoneEmail(phone);
  const password = randomBytes(24).toString("base64url");
  const headers = getRequest()?.headers ?? new Headers();
  const sql = await getSql();
  const existing = await sql<{ id: string }>`select id from "user" where email = ${email}`;
  if (!existing.length) {
    const created = await auth.api.signUpEmail({
      body: { email, password, name: `موبایل ${phone.slice(-4)}` },
      headers,
    });
    if (!created?.token) throw new Error("session");
    return created.token;
  }
  const hash = await hashPassword(password);
  await sql`
    update "account"
    set password = ${hash}, "updatedAt" = now()
    where "userId" = ${existing[0].id} and "providerId" = 'credential'
  `;
  const signed = await auth.api.signInEmail({
    body: { email, password },
    headers,
  });
  if (!signed?.token) throw new Error("session");
  return signed.token;
}

export async function verifySmsCode(
  rawPhone: string,
  rawCode: string,
): Promise<{ ok: true; token: string; phone: string } | { ok: false; error: string }> {
  const phone = normalizePhone(rawPhone);
  const code = rawCode.replace(/[^\d]/g, "");
  if (!phone || !phone.startsWith("+98")) return { ok: false, error: "شماره موبایل ایران را درست وارد کن." };
  if (!/^\d{5}$/.test(code)) return { ok: false, error: "کد پنج‌رقمی را وارد کن." };
  const sql = await getSql();
  const rows = await sql<{ code_hash: string; expires_at: Date | string; attempts: number }>`
    select code_hash, expires_at, attempts from cy_sms_otp where phone = ${phone}
  `;
  const row = rows[0];
  if (!row) return { ok: false, error: "اول کد را بگیر." };
  if (Number(row.attempts) >= MAX_ATTEMPTS || new Date(row.expires_at).getTime() < Date.now()) {
    await sql`delete from cy_sms_otp where phone = ${phone}`;
    return { ok: false, error: "این کد منقضی شده. یک کد تازه بگیر." };
  }
  if (!sameHash(row.code_hash, hashCode(phone, code))) {
    await sql`update cy_sms_otp set attempts = attempts + 1 where phone = ${phone}`;
    return { ok: false, error: "کد درست نیست." };
  }
  await sql`delete from cy_sms_otp where phone = ${phone}`;
  try {
    const token = await openSession(phone);
    return { ok: true, token, phone };
  } catch {
    return { ok: false, error: "ورود انجام نشد. دوباره امتحان کن." };
  }
}
