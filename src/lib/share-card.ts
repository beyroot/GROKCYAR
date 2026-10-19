/** Branded share image (canvas → PNG) + native share with download fallback. Client-only. */

export type CardRow = { label: string; value: string; color?: string };

export type CardSpec = {
  kicker: string;
  title: string;
  badge?: { text: string; color: string };
  rows: CardRow[];
  footer: string; // e.g. referral link
};

const W = 1080;
const H = 1350;
const NAVY = "#020f2a";
const GOLD = "#ffc21a";
const FG = "#f7f4ec";
const MUTED = "#b3bfd6";
const FONT = '"Vazirmatn Variable", "Inter Variable", sans-serif';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderCard(spec: CardSpec): Promise<Blob | null> {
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
    const lw = (logo.width / logo.height) * lh;
    ctx.drawImage(logo, W - 80 - lw, 80, lw, lh);
  }

  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.fillStyle = GOLD;
  ctx.font = `700 40px ${FONT}`;
  ctx.fillText(spec.kicker, W - 80, 260);
  ctx.fillStyle = FG;
  ctx.font = `800 104px ${FONT}`;
  ctx.fillText(spec.title, W - 80, 380);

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
    roundRect(ctx, 80, y, W - 160, 136, 32);
    ctx.fill();
    ctx.strokeStyle = "rgba(170,196,255,0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.font = `600 38px ${FONT}`;
    ctx.fillText(row.label, W - 120, y + 84);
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
  roundRect(ctx, 80, H - 210, W - 160, 120, 36);
  ctx.fill();
  ctx.fillStyle = "#1a1406";
  ctx.font = `800 40px ${FONT}`;
  ctx.textAlign = "center";
  ctx.direction = "ltr";
  ctx.fillText(spec.footer, W / 2, H - 135);

  return new Promise((resolve) => c.toBlob((b) => resolve(b), "image/png"));
}

/** Share the PNG via the native sheet when files are supported; otherwise download it. */
export async function shareOrDownload(blob: Blob, filename: string, text: string): Promise<"shared" | "downloaded" | "cancelled"> {
  const file = new File([blob], filename, { type: "image/png" });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (typeof nav.share === "function" && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], text });
      return "shared";
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "downloaded";
}

export function referralLink(code: string): string {
  const origin = typeof window === "undefined" ? "https://mycryptoyar.grok.me" : window.location.origin;
  return `${origin}/?ref=${encodeURIComponent(code)}`;
}
