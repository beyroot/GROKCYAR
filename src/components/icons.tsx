import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Cryptoyar Brand Icons — 24px grid, 1.7 stroke, duotone:
 * the line art uses `currentColor`; the small gem/dot accent uses
 * `--icon-accent` (gold, falls back to #F5C542).
 */
export type IconProps = SVGProps<SVGSVGElement> & { className?: string; title?: string };

const ACCENT = "var(--icon-accent, #F5C542)";

/** Small gold gem (rhombus) accent centred at x,y. */
function Gem({ x, y, s = 1.6 }: { x: number; y: number; s?: number }) {
  return <path d={`M${x} ${y - s}L${x + s} ${y}L${x} ${y + s}L${x - s} ${y}Z`} fill={ACCENT} stroke="none" />;
}
function Dot({ x, y, r = 1.1 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={ACCENT} stroke="none" />;
}
/** Soft accent fill area (duotone). */
function Tint({ d }: { d: string }) {
  return <path d={d} fill={ACCENT} fillOpacity={0.22} stroke="none" />;
}

function make(name: string, body: ReactNode) {
  function Icon({ className, title, ...props }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        className={cn("size-6 shrink-0", className)}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {body}
      </svg>
    );
  }
  Icon.displayName = `Icon${name}`;
  return Icon;
}

const shield = "M12 3.6 18.6 6.2v5.4c0 4-2.8 6.9-6.6 8.8-3.8-1.9-6.6-4.8-6.6-8.8V6.2z";

export const IconHome = make("Home", <><path d="M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19z" /><Gem x={12} y={14.2} /></>);
export const IconMarket = make("Market", <><path d="M4 19.6h16M7 16.6v-5M12 16.6V8.6M17 16.6v-6" /><Dot x={12} y={4.6} /></>);
export const IconWatchlist = make("Watchlist", <><path d="M6.4 3.8h11.2v16.6L12 16.4l-5.6 4z" /><Gem x={12} y={9.4} /></>);
export const IconAnalysis = make("Analysis", <><circle cx="12" cy="12" r="8.2" /><path d="m7.8 14.6 2.8-3 2.2 1.8 3.4-4" /><Dot x={16.2} y={9.4} r={0.9} /></>);
export const IconEducation = make("Education", <><path d="M2.8 9.4 12 5l9.2 4.4L12 13.8z" /><path d="M6.6 11.4v4.2c1.4 1.4 3.2 2 5.4 2s4-.6 5.4-2v-4.2" /><path d="M21.2 9.4v4.8" /><Gem x={21.2} y={16} s={1.3} /></>);
export const IconProfile = make("Profile", <><circle cx="11" cy="8.2" r="3.6" /><path d="M4.4 20c.8-3.6 3.4-5.6 6.6-5.6s5.8 2 6.6 5.6" /><Gem x={17.6} y={4.6} s={1.3} /></>);
export const IconDashboard = make("Dashboard", <><rect x="4" y="4" width="7" height="9" rx="2" /><rect x="13" y="4" width="7" height="5.4" rx="2" /><rect x="13" y="11.4" width="7" height="8.6" rx="2" /><rect x="4" y="15" width="7" height="5" rx="2" /></>);
export const IconGrid = make("Grid", <><rect x="4" y="4" width="6.8" height="6.8" rx="2" /><rect x="13.2" y="4" width="6.8" height="6.8" rx="2" /><rect x="4" y="13.2" width="6.8" height="6.8" rx="2" /><rect x="13.2" y="13.2" width="6.8" height="6.8" rx="2" /></>);
export const IconAdmin = make("Admin", <><path d="M3.6 8.2 7.8 12 12 6l4.2 6 4.2-3.8-1.6 9.4H5.2z" /><path d="M5.6 20.4h12.8" /><Gem x={12} y={14.4} s={1.3} /></>);
export const IconShield = make("Shield", <><path d={shield} /><Gem x={12} y={11.6} /></>);
export const IconShieldCheck = make("ShieldCheck", <><path d={shield} /><path d="m9 12 2.2 2.2L15.2 10" /></>);
export const IconShieldOff = make("ShieldOff", <><path d={shield} /><path d="M3.6 3.6l16.8 16.8" /></>);
export const IconCopy = make("Copy", <><rect x="9" y="9" width="11" height="11" rx="2.4" /><path d="M15 5.6V5.4A1.4 1.4 0 0 0 13.6 4H5.4A1.4 1.4 0 0 0 4 5.4v8.2A1.4 1.4 0 0 0 5.4 15h.2" /></>);
export const IconShare = make("Share", <><circle cx="17.6" cy="5.6" r="2.4" /><circle cx="6.4" cy="12" r="2.4" /><circle cx="17.6" cy="18.4" r="2.4" /><path d="m8.5 10.8 7-4M8.5 13.2l7 4" /></>);
export const IconRefresh = make("Refresh", <><path d="M19.4 10.4A7.6 7.6 0 0 0 5.6 8M4.6 13.6A7.6 7.6 0 0 0 18.4 16" /><path d="M5.2 4v4.2h4.2M18.8 20v-4.2h-4.2" /></>);
export const IconChevronLeft = make("ChevronLeft", <path d="M14.6 6 8.6 12l6 6" />);
export const IconChevronRight = make("ChevronRight", <path d="M9.4 6l6 6-6 6" />);
export const IconBack = make("Back", <path d="M14.6 5 7.6 12l7 7" />);
export const IconForward = make("Forward", <path d="M9.4 5l7 7-7 7" />);
export const IconClose = make("Close", <path d="M6 6l12 12M18 6 6 18" />);
export const IconSettings = make("Settings", <><circle cx="12" cy="12" r="3" /><path d="M12 3.6v2.2M12 18.2v2.2M3.6 12h2.2M18.2 12h2.2M6.1 6.1l1.5 1.5M16.4 16.4l1.5 1.5M6.1 17.9l1.5-1.5M16.4 7.6l1.5-1.5" /><circle cx="12" cy="12" r="6.2" /></>);
export const IconInfo = make("Info", <><circle cx="12" cy="12" r="8.4" /><path d="M12 11v5.4" /><Dot x={12} y={7.8} /></>);
export const IconHelp = make("Help", <><circle cx="12" cy="12" r="8.4" /><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4" /><Dot x={12} y={16.8} /></>);
export const IconAlert = make("Alert", <><path d="M10.6 4.6a1.6 1.6 0 0 1 2.8 0l7 12.4a1.6 1.6 0 0 1-1.4 2.4H5a1.6 1.6 0 0 1-1.4-2.4z" /><path d="M12 9.4v4" /><Dot x={12} y={16.4} /></>);
export const IconLock = make("Lock", <><rect x="4.8" y="10.4" width="14.4" height="10" rx="2.4" /><path d="M8 10.4V8a4 4 0 0 1 8 0v2.4" /><Gem x={12} y={15.4} /></>);
export const IconWallet = make("Wallet", <><path d="M18 7.6V6.4A1.6 1.6 0 0 0 16.4 4.8H5.6A1.6 1.6 0 0 0 4 6.4v11.2a1.6 1.6 0 0 0 1.6 1.6h12.8a1.6 1.6 0 0 0 1.6-1.6V9.2a1.6 1.6 0 0 0-1.6-1.6H4" /><path d="M20 11.6h-3.6a1.8 1.8 0 0 0 0 3.6H20" /><Dot x={16.6} y={13.4} r={0.9} /></>);
export const IconCredits = make("Credits", <><path d="M13 3.4 5.6 13.4h5.8L10.6 20.6 18 10.6h-5.8z" /><Gem x={19.4} y={4.4} s={1.3} /></>);
export const IconGift = make("Gift", <><rect x="4" y="8.4" width="16" height="4" rx="1.2" /><path d="M5.6 12.4v6.4a1.4 1.4 0 0 0 1.4 1.4h10a1.4 1.4 0 0 0 1.4-1.4v-6.4M12 8.4v11.8" /><path d="M12 8.4C10.8 5 7.4 4.6 7.4 6.6c0 1.4 2 1.8 4.6 1.8M12 8.4c1.2-3.4 4.6-3.8 4.6-1.8 0 1.4-2 1.8-4.6 1.8" /></>);
export const IconReferral = make("Referral", <><circle cx="9.6" cy="8.2" r="3.4" /><path d="M3.4 20c.8-3.4 3.2-5.4 6.2-5.4s5.4 2 6.2 5.4" /><path d="M18.4 9.4v5M15.9 11.9h5" /><Gem x={18.4} y={5} s={1.2} /></>);
export const IconUsers = make("Users", <><circle cx="9" cy="8.2" r="3.2" /><path d="M3.2 19.6c.7-3.2 3-5 5.8-5s5.1 1.8 5.8 5" /><path d="M15.4 5.2a3.2 3.2 0 0 1 0 6.1M17.4 14.8c1.8.5 3 2.2 3.4 4.8" /></>);
export const IconUpload = make("Upload", <><path d="M12 15V4.4M7.8 8.4 12 4.2l4.2 4.2" /><path d="M4.4 14.6v3.6a1.8 1.8 0 0 0 1.8 1.8h11.6a1.8 1.8 0 0 0 1.8-1.8v-3.6" /></>);
export const IconReceipt = make("Receipt", <><path d="M6 3.6h12v16.8l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" /><path d="M9 8.2h6M9 11.6h6M9 15h3.4" /></>);
export const IconPhone = make("Phone", <><rect x="6.8" y="3" width="10.4" height="18" rx="2.4" /><path d="M10.8 17.8h2.4" /></>);
export const IconChannel = make("Channel", <><path d="M3.6 9.6v4.8h3.2l6 4.4V5.2l-6 4.4z" /><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.8a7.4 7.4 0 0 1 0 10.4" /></>);
export const IconSend = make("Send", <><path d="M20.4 3.6 3.6 10.4l7.2 2.8 2.8 7.2z" /><path d="m10.8 13.2 9.6-9.6" /></>);
export const IconCheck = make("Check", <path d="m5 12.4 4.4 4.4L19 7.2" />);
export const IconCheckCircle = make("CheckCircle", <><circle cx="12" cy="12" r="8.4" /><path d="m8.4 12.2 2.4 2.4 4.8-5" /></>);
export const IconPlus = make("Plus", <path d="M12 4.6v14.8M4.6 12h14.8" />);
export const IconMinus = make("Minus", <path d="M4.6 12h14.8" />);
export const IconSearch = make("Search", <><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.4 15.4 4.6 4.6" /></>);
export const IconFilter = make("Filter", <path d="M4 4.8h16l-6.2 7.4v6.4l-3.6 1.8v-8.2z" />);
export const IconStar = make("Star", <path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />);
export const IconDiamond = make("Diamond", <><Tint d="M8.6 9.4h6.8L12 19.4z" /><path d="M7.4 4.6h9.2l3.8 4.8L12 19.6 3.6 9.4z" /><path d="M3.6 9.4h16.8M9.4 4.6 8.6 9.4 12 19.6l3.4-10.2-.8-4.8" /></>);
export const IconSparkles = make("Sparkles", <><path d="M10 4.4c.6 3.4 2 4.8 5.4 5.4-3.4.6-4.8 2-5.4 5.4-.6-3.4-2-4.8-5.4-5.4 3.4-.6 4.8-2 5.4-5.4z" /><path d="M17.4 14.2c.3 1.6 1 2.3 2.6 2.6-1.6.3-2.3 1-2.6 2.6-.3-1.6-1-2.3-2.6-2.6 1.6-.3 2.3-1 2.6-2.6z" fill={ACCENT} stroke={ACCENT} strokeWidth={1} /></>);
export const IconChartUp = make("ChartUp", <><Tint d="M3.6 18.6 9 13l3.6 3L20.4 8v10.6z" /><path d="M3.6 18.6 9 13l3.6 3L20.4 8" /><path d="M15.6 8h4.8v4.8" /></>);
export const IconChartDown = make("ChartDown", <><Tint d="M3.6 6.4 9 12l3.6-3 7.8 8v1.6H3.6z" /><path d="M3.6 6.4 9 12l3.6-3 7.8 8" /><path d="M15.6 17h4.8v-4.8" /></>);
export const IconCandles = make("Candles", <><path d="M7.6 3.6v3.4M7.6 17v3.4M16.4 3.6v5.4M16.4 15.4v5" /><rect x="5.4" y="7" width="4.4" height="10" rx="1.2" /><rect x="14.2" y="9" width="4.4" height="6.4" rx="1.2" fill={ACCENT} fillOpacity={0.3} /></>);
export const IconLineChart = make("LineChart", <><Tint d="M7 17l3.6-4.6 3 2.4 5.4-6.6V19H7z" /><path d="M4 4v15.6h16.4" /><path d="m7 17 3.6-4.6 3 2.4 5.4-6.6" /></>);
export const IconSignalBuy = make("SignalBuy", <><circle cx="12" cy="12" r="8.4" /><path d="M12 16.4V7.8M8.4 11.2 12 7.6l3.6 3.6" /></>);
export const IconSignalSell = make("SignalSell", <><circle cx="12" cy="12" r="8.4" /><path d="M12 7.6v8.6M8.4 12.8 12 16.4l3.6-3.6" /></>);
export const IconSignalWait = make("SignalWait", <><circle cx="12" cy="12" r="8.4" /><path d="M10 9v6M14 9v6" /></>);
export const IconGauge = make("Gauge", <><path d="M3.8 17a8.2 8.2 0 1 1 16.4 0" /><path d="m12 15.6 3.6-4.6" /><Dot x={12} y={15.8} r={1.3} /></>);
export const IconCalculator = make("Calculator", <><rect x="5.4" y="3.4" width="13.2" height="17.2" rx="2.4" /><rect x="8.2" y="6.4" width="7.6" height="3.4" rx="0.8" /><path d="M8.8 13.2h.01M12 13.2h.01M15.2 13.2h.01M8.8 16.6h.01M12 16.6h.01M15.2 16.6h.01" strokeWidth={2.1} /></>);
export const IconTrophy = make("Trophy", <><path d="M7.6 4h8.8v5.6a4.4 4.4 0 0 1-8.8 0z" /><path d="M7.6 6.2H4.8v1a3 3 0 0 0 3 3M16.4 6.2h2.8v1a3 3 0 0 1-3 3M12 14v3.4M8.4 20.2h7.2M9.6 17.4h4.8v2.8" /><Gem x={12} y={8.4} s={1.4} /></>);
export const IconDumbbell = make("Dumbbell", <><path d="M8 12h8" /><rect x="4.6" y="7.6" width="3.4" height="8.8" rx="1.2" /><rect x="16" y="7.6" width="3.4" height="8.8" rx="1.2" /><path d="M2.6 10.4v3.2M21.4 10.4v3.2" /></>);
export const IconClock = make("Clock", <><circle cx="12" cy="12" r="8.4" /><path d="M12 7.4V12l3 1.8" /></>);
export const IconBookmark = make("Bookmark", <path d="M6.4 3.8h11.2v16.6L12 16.4l-5.6 4z" />);
export const IconBook = make("Book", <><path d="M12 6.6c-1.8-1.6-4.6-2.2-8-1.8v13.4c3.4-.4 6.2.2 8 1.8 1.8-1.6 4.6-2.2 8-1.8V4.8c-3.4-.4-6.2.2-8 1.8z" /><path d="M12 6.6V20" /></>);
export const IconFileText = make("FileText", <><path d="M13.6 3.6H7a1.8 1.8 0 0 0-1.8 1.8v13.2A1.8 1.8 0 0 0 7 20.4h10a1.8 1.8 0 0 0 1.8-1.8V8.8z" /><path d="M13.4 3.8v5.2h5.2M9 13h6M9 16.4h4" /></>);
export const IconPlay = make("Play", <><circle cx="12" cy="12" r="8.4" /><path d="M10.2 8.6v6.8l5.4-3.4z" /></>);
export const IconVideo = make("Video", <><rect x="3.4" y="6.4" width="12.2" height="11.2" rx="2.4" /><path d="m15.6 10.4 5-3v9.2l-5-3" /></>);
export const IconHeadphones = make("Headphones", <><path d="M4.4 16v-3.6a7.6 7.6 0 0 1 15.2 0V16" /><rect x="3.6" y="13.4" width="4" height="6.6" rx="1.6" /><rect x="16.4" y="13.4" width="4" height="6.6" rx="1.6" /></>);
export const IconMic = make("Mic", <><rect x="9" y="3.4" width="6" height="11" rx="3" /><path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0M12 17.6v3" /></>);
export const IconLive = make("Live", <><path d="M8.4 8.4a5 5 0 0 0 0 7.2M15.6 8.4a5 5 0 0 1 0 7.2M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" /><Dot x={12} y={12} r={2} /></>);
export const IconImage = make("Image", <><rect x="3.6" y="4.4" width="16.8" height="15.2" rx="2.6" /><circle cx="9" cy="9.6" r="1.6" /><path d="m20.4 15.6-4.6-4.6-9.6 8.6" /></>);
export const IconBug = make("Bug", <><rect x="7.6" y="7.6" width="8.8" height="12" rx="4.4" /><path d="M12 11v8.6M9 5.2l1.4 2.4M15 5.2l-1.4 2.4M3.8 13h3.8M16.4 13h3.8M4.6 8.6l3.2 1.6M19.4 8.6l-3.2 1.6M4.6 18l3.4-1.6M19.4 18 16 16.4" /></>);
export const IconBan = make("Ban", <><circle cx="12" cy="12" r="8.4" /><path d="m6.1 6.1 11.8 11.8" /></>);
export const IconExternalLink = make("ExternalLink", <><path d="M18.6 13.4v5a1.8 1.8 0 0 1-1.8 1.8H5.6a1.8 1.8 0 0 1-1.8-1.8V7.2a1.8 1.8 0 0 1 1.8-1.8h5" /><path d="M14.4 3.8h5.8v5.8M20.2 3.8 11 13" /></>);
export const IconLogOut = make("LogOut", <><path d="M10 4H6.4A1.8 1.8 0 0 0 4.6 5.8v12.4A1.8 1.8 0 0 0 6.4 20H10" /><path d="M10.4 12h9.6M16.4 8l4 4-4 4" /></>);
export const IconMenu = make("Menu", <path d="M4.4 6.4h15.2M4.4 12h15.2M4.4 17.6h10" />);
export const IconMore = make("More", <path d="M5.4 12h.01M12 12h.01M18.6 12h.01" strokeWidth={2.4} />);
export const IconGrip = make("Grip", <path d="M9 5.4h.01M15 5.4h.01M9 12h.01M15 12h.01M9 18.6h.01M15 18.6h.01" strokeWidth={2.4} />);
export const IconPanel = make("Panel", <><rect x="3.6" y="4.4" width="16.8" height="15.2" rx="2.6" /><path d="M9.6 4.4v15.2" /></>);
export const IconExpand = make("Expand", <path d="M14.2 3.8h6v6M20.2 3.8l-6.4 6.4M9.8 20.2h-6v-6M3.8 20.2l6.4-6.4" />);
export const IconCollapse = make("Collapse", <path d="M20 4l-6.2 6.2M13.8 5.4v4.8h4.8M4 20l6.2-6.2M10.2 18.6v-4.8H5.4" />);
export const IconDot = make("Dot", <circle cx="12" cy="12" r="2.6" />);
export const IconSpinner = make("Spinner", <path d="M12 3.6a8.4 8.4 0 1 1-7.9 5.6" />);
export const IconChevronDown = make("ChevronDown", <path d="m6 9.4 6 6 6-6" />);
export const IconChevronUp = make("ChevronUp", <path d="m6 14.6 6-6 6 6" />);
export const IconArrowLeft = make("ArrowLeft", <path d="M20 12H4.4M10.6 5.8 4.4 12l6.2 6.2" />);
export const IconArrowRight = make("ArrowRight", <path d="M4 12h15.6M13.4 5.8l6.2 6.2-6.2 6.2" />);
/* App-specific extras in the same style (not on the reference sheet). */
export const IconBell = make("Bell", <><path d="M5.8 16.8h12.4l-1.4-2V11a4.8 4.8 0 0 0-9.6 0v3.8z" /><path d="M10 19.4a2.2 2.2 0 0 0 4 0" /><Gem x={17.6} y={5.2} s={1.3} /></>);
export const IconScale = make("Scale", <><path d="M12 4v15.6M6.4 7h11.2M6.4 7 3.8 12.6a2.8 2.8 0 0 0 5.2 0zM17.6 7l-2.6 5.6a2.8 2.8 0 0 0 5.2 0zM8 20h8" /><Gem x={12} y={4} s={1.3} /></>);

/** Every icon from the Cryptoyar Brand Icons sheet, in sheet order. */
export const BRAND_ICONS = {
  Home: IconHome, Market: IconMarket, Watchlist: IconWatchlist, Analysis: IconAnalysis, Education: IconEducation, Profile: IconProfile, Dashboard: IconDashboard, Grid: IconGrid, Admin: IconAdmin,
  Shield: IconShield, ShieldCheck: IconShieldCheck, ShieldOff: IconShieldOff, Copy: IconCopy, Share: IconShare, Refresh: IconRefresh, Back: IconBack, Forward: IconForward, Close: IconClose,
  Settings: IconSettings, Info: IconInfo, Help: IconHelp, Alert: IconAlert, Lock: IconLock, Wallet: IconWallet, Credits: IconCredits, Gift: IconGift, Referral: IconReferral,
  Users: IconUsers, Upload: IconUpload, Receipt: IconReceipt, Phone: IconPhone, Channel: IconChannel, Send: IconSend, Check: IconCheck, CheckCircle: IconCheckCircle, Plus: IconPlus,
  Minus: IconMinus, Search: IconSearch, Filter: IconFilter, Star: IconStar, Diamond: IconDiamond, Sparkles: IconSparkles, ChartUp: IconChartUp, ChartDown: IconChartDown, Candles: IconCandles,
  LineChart: IconLineChart, SignalBuy: IconSignalBuy, SignalSell: IconSignalSell, SignalWait: IconSignalWait, Gauge: IconGauge, Calculator: IconCalculator, Trophy: IconTrophy, Dumbbell: IconDumbbell, Clock: IconClock,
  Bookmark: IconBookmark, Book: IconBook, FileText: IconFileText, Play: IconPlay, Video: IconVideo, Headphones: IconHeadphones, Mic: IconMic, Live: IconLive, Image: IconImage,
  Bug: IconBug, Ban: IconBan, ExternalLink: IconExternalLink, LogOut: IconLogOut, Menu: IconMenu, More: IconMore, Grip: IconGrip, Panel: IconPanel, Expand: IconExpand,
  Collapse: IconCollapse, Dot: IconDot, Spinner: IconSpinner, ChevronDown: IconChevronDown, ChevronUp: IconChevronUp, ChevronLeft: IconChevronLeft, ChevronRight: IconChevronRight, ArrowLeft: IconArrowLeft, ArrowRight: IconArrowRight,
} as const;

/** Official Cryptoyar linked-rings mark (geometry unchanged, served from /brand/mark.svg). */
export function BrandMark({ className }: { className?: string }) {
  return <img src="/brand/mark.svg" alt="" className={cn("h-8 w-8", className)} />;
}
