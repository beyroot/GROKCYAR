import { o as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as applyCredit, b as tradeLevels, c as closeSpot, f as normalizePhone, m as phoneHash, n as WAIT_NOTE_EN, o as asPlan, p as openSpot, r as WAIT_NOTE_FA } from "./plans-CjLC-vWL.mjs";
import { r as signIn, t as authClient } from "./client-IWHfIGH2.mjs";
import { t as GROK_PROVIDERS } from "./server-CVTIX0Sl.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-panel-DbqNSkv-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var ACCENT = "var(--icon-accent, #F5C542)";
/** Small gold gem (rhombus) accent centred at x,y. */
function Gem({ x, y, s = 1.6 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: `M${x} ${y - s}L${x + s} ${y}L${x} ${y + s}L${x - s} ${y}Z`,
		fill: ACCENT,
		stroke: "none"
	});
}
function Dot({ x, y, r = 1.1 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: x,
		cy: y,
		r,
		fill: ACCENT,
		stroke: "none"
	});
}
/** Soft accent fill area (duotone). */
function Tint({ d }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d,
		fill: ACCENT,
		fillOpacity: .22,
		stroke: "none"
	});
}
function make(name, body) {
	function Icon({ className, title, ...props }) {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 1.7,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": title ? void 0 : true,
			role: title ? "img" : void 0,
			className: cn("size-6 shrink-0", className),
			...props,
			children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }) : null, body]
		});
	}
	Icon.displayName = `Icon${name}`;
	return Icon;
}
var shield = "M12 3.6 18.6 6.2v5.4c0 4-2.8 6.9-6.6 8.8-3.8-1.9-6.6-4.8-6.6-8.8V6.2z";
var IconHome = make("Home", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
	x: 12,
	y: 14.2
})] }));
var IconMarket = make("Market", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 19.6h16M7 16.6v-5M12 16.6V8.6M17 16.6v-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
	x: 12,
	y: 4.6
})] }));
make("Watchlist", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.4 3.8h11.2v16.6L12 16.4l-5.6 4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
	x: 12,
	y: 9.4
})] }));
var IconAnalysis = make("Analysis", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "8.2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7.8 14.6 2.8-3 2.2 1.8 3.4-4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
		x: 16.2,
		y: 9.4,
		r: .9
	})
] }));
var IconEducation = make("Education", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.8 9.4 12 5l9.2 4.4L12 13.8z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.6 11.4v4.2c1.4 1.4 3.2 2 5.4 2s4-.6 5.4-2v-4.2" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21.2 9.4v4.8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 21.2,
		y: 16,
		s: 1.3
	})
] }));
var IconProfile = make("Profile", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "11",
		cy: "8.2",
		r: "3.6"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.4 20c.8-3.6 3.4-5.6 6.6-5.6s5.8 2 6.6 5.6" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 17.6,
		y: 4.6,
		s: 1.3
	})
] }));
make("Dashboard", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4",
		y: "4",
		width: "7",
		height: "9",
		rx: "2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "13",
		y: "4",
		width: "7",
		height: "5.4",
		rx: "2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "13",
		y: "11.4",
		width: "7",
		height: "8.6",
		rx: "2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4",
		y: "15",
		width: "7",
		height: "5",
		rx: "2"
	})
] }));
make("Grid", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4",
		y: "4",
		width: "6.8",
		height: "6.8",
		rx: "2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "13.2",
		y: "4",
		width: "6.8",
		height: "6.8",
		rx: "2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4",
		y: "13.2",
		width: "6.8",
		height: "6.8",
		rx: "2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "13.2",
		y: "13.2",
		width: "6.8",
		height: "6.8",
		rx: "2"
	})
] }));
make("Admin", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.6 8.2 7.8 12 12 6l4.2 6 4.2-3.8-1.6 9.4H5.2z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.6 20.4h12.8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 12,
		y: 14.4,
		s: 1.3
	})
] }));
make("Shield", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: shield }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
	x: 12,
	y: 11.6
})] }));
var IconShieldCheck = make("ShieldCheck", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: shield }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m9 12 2.2 2.2L15.2 10" })] }));
make("ShieldOff", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: shield }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.6 3.6l16.8 16.8" })] }));
var IconCopy = make("Copy", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
	x: "9",
	y: "9",
	width: "11",
	height: "11",
	rx: "2.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 5.6V5.4A1.4 1.4 0 0 0 13.6 4H5.4A1.4 1.4 0 0 0 4 5.4v8.2A1.4 1.4 0 0 0 5.4 15h.2" })] }));
var IconShare = make("Share", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "17.6",
		cy: "5.6",
		r: "2.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "6.4",
		cy: "12",
		r: "2.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "17.6",
		cy: "18.4",
		r: "2.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m8.5 10.8 7-4M8.5 13.2l7 4" })
] }));
make("Refresh", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.4 10.4A7.6 7.6 0 0 0 5.6 8M4.6 13.6A7.6 7.6 0 0 0 18.4 16" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.2 4v4.2h4.2M18.8 20v-4.2h-4.2" })] }));
var IconChevronLeft = make("ChevronLeft", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.6 6 8.6 12l6 6" }));
var IconChevronRight = make("ChevronRight", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.4 6l6 6-6 6" }));
make("Back", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.6 5 7.6 12l7 7" }));
make("Forward", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.4 5l7 7-7 7" }));
var IconClose = make("Close", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }));
var IconSettings = make("Settings", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3.6v2.2M12 18.2v2.2M3.6 12h2.2M18.2 12h2.2M6.1 6.1l1.5 1.5M16.4 16.4l1.5 1.5M6.1 17.9l1.5-1.5M16.4 7.6l1.5-1.5" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "6.2"
	})
] }));
make("Info", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "8.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 11v5.4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
		x: 12,
		y: 7.8
	})
] }));
make("Help", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "8.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
		x: 12,
		y: 16.8
	})
] }));
make("Alert", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.6 4.6a1.6 1.6 0 0 1 2.8 0l7 12.4a1.6 1.6 0 0 1-1.4 2.4H5a1.6 1.6 0 0 1-1.4-2.4z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 9.4v4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
		x: 12,
		y: 16.4
	})
] }));
var IconLock = make("Lock", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4.8",
		y: "10.4",
		width: "14.4",
		height: "10",
		rx: "2.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 10.4V8a4 4 0 0 1 8 0v2.4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 12,
		y: 15.4
	})
] }));
var IconWallet = make("Wallet", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 7.6V6.4A1.6 1.6 0 0 0 16.4 4.8H5.6A1.6 1.6 0 0 0 4 6.4v11.2a1.6 1.6 0 0 0 1.6 1.6h12.8a1.6 1.6 0 0 0 1.6-1.6V9.2a1.6 1.6 0 0 0-1.6-1.6H4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 11.6h-3.6a1.8 1.8 0 0 0 0 3.6H20" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
		x: 16.6,
		y: 13.4,
		r: .9
	})
] }));
var IconCredits = make("Credits", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 3.4 5.6 13.4h5.8L10.6 20.6 18 10.6h-5.8z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
	x: 19.4,
	y: 4.4,
	s: 1.3
})] }));
var IconGift = make("Gift", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4",
		y: "8.4",
		width: "16",
		height: "4",
		rx: "1.2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.6 12.4v6.4a1.4 1.4 0 0 0 1.4 1.4h10a1.4 1.4 0 0 0 1.4-1.4v-6.4M12 8.4v11.8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 8.4C10.8 5 7.4 4.6 7.4 6.6c0 1.4 2 1.8 4.6 1.8M12 8.4c1.2-3.4 4.6-3.8 4.6-1.8 0 1.4-2 1.8-4.6 1.8" })
] }));
var IconReferral = make("Referral", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "9.6",
		cy: "8.2",
		r: "3.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.4 20c.8-3.4 3.2-5.4 6.2-5.4s5.4 2 6.2 5.4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.4 9.4v5M15.9 11.9h5" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 18.4,
		y: 5,
		s: 1.2
	})
] }));
var IconUsers = make("Users", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "9",
		cy: "8.2",
		r: "3.2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.2 19.6c.7-3.2 3-5 5.8-5s5.1 1.8 5.8 5" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.4 5.2a3.2 3.2 0 0 1 0 6.1M17.4 14.8c1.8.5 3 2.2 3.4 4.8" })
] }));
make("Upload", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 15V4.4M7.8 8.4 12 4.2l4.2 4.2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.4 14.6v3.6a1.8 1.8 0 0 0 1.8 1.8h11.6a1.8 1.8 0 0 0 1.8-1.8v-3.6" })] }));
make("Receipt", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 3.6h12v16.8l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 8.2h6M9 11.6h6M9 15h3.4" })] }));
make("Phone", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
	x: "6.8",
	y: "3",
	width: "10.4",
	height: "18",
	rx: "2.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.8 17.8h2.4" })] }));
make("Channel", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.6 9.6v4.8h3.2l6 4.4V5.2l-6 4.4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 9.2a4 4 0 0 1 0 5.6M18.6 6.8a7.4 7.4 0 0 1 0 10.4" })] }));
make("Send", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20.4 3.6 3.6 10.4l7.2 2.8 2.8 7.2z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m10.8 13.2 9.6-9.6" })] }));
var IconCheck = make("Check", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m5 12.4 4.4 4.4L19 7.2" }));
var IconCheckCircle = make("CheckCircle", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m8.4 12.2 2.4 2.4 4.8-5" })] }));
make("Plus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4.6v14.8M4.6 12h14.8" }));
make("Minus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.6 12h14.8" }));
var IconSearch = make("Search", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "10.6",
	cy: "10.6",
	r: "6.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m15.4 15.4 4.6 4.6" })] }));
make("Filter", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 4.8h16l-6.2 7.4v6.4l-3.6 1.8v-8.2z" }));
var IconStar = make("Star", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" }));
var IconDiamond = make("Diamond", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tint, { d: "M8.6 9.4h6.8L12 19.4z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.4 4.6h9.2l3.8 4.8L12 19.6 3.6 9.4z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.6 9.4h16.8M9.4 4.6 8.6 9.4 12 19.6l3.4-10.2-.8-4.8" })
] }));
var IconSparkles = make("Sparkles", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 4.4c.6 3.4 2 4.8 5.4 5.4-3.4.6-4.8 2-5.4 5.4-.6-3.4-2-4.8-5.4-5.4 3.4-.6 4.8-2 5.4-5.4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
	d: "M17.4 14.2c.3 1.6 1 2.3 2.6 2.6-1.6.3-2.3 1-2.6 2.6-.3-1.6-1-2.3-2.6-2.6 1.6-.3 2.3-1 2.6-2.6z",
	fill: ACCENT,
	stroke: ACCENT,
	strokeWidth: 1
})] }));
var IconChartUp = make("ChartUp", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tint, { d: "M3.6 18.6 9 13l3.6 3L20.4 8v10.6z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.6 18.6 9 13l3.6 3L20.4 8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.6 8h4.8v4.8" })
] }));
var IconChartDown = make("ChartDown", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tint, { d: "M3.6 6.4 9 12l3.6-3 7.8 8v1.6H3.6z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.6 6.4 9 12l3.6-3 7.8 8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.6 17h4.8v-4.8" })
] }));
make("Candles", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.6 3.6v3.4M7.6 17v3.4M16.4 3.6v5.4M16.4 15.4v5" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "5.4",
		y: "7",
		width: "4.4",
		height: "10",
		rx: "1.2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "14.2",
		y: "9",
		width: "4.4",
		height: "6.4",
		rx: "1.2",
		fill: ACCENT,
		fillOpacity: .3
	})
] }));
make("LineChart", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tint, { d: "M7 17l3.6-4.6 3 2.4 5.4-6.6V19H7z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 4v15.6h16.4" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7 17 3.6-4.6 3 2.4 5.4-6.6" })
] }));
make("SignalBuy", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 16.4V7.8M8.4 11.2 12 7.6l3.6 3.6" })] }));
make("SignalSell", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 7.6v8.6M8.4 12.8 12 16.4l3.6-3.6" })] }));
var IconSignalWait = make("SignalWait", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 9v6M14 9v6" })] }));
make("Gauge", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.8 17a8.2 8.2 0 1 1 16.4 0" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 15.6 3.6-4.6" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
		x: 12,
		y: 15.8,
		r: 1.3
	})
] }));
var IconCalculator = make("Calculator", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "5.4",
		y: "3.4",
		width: "13.2",
		height: "17.2",
		rx: "2.4"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "8.2",
		y: "6.4",
		width: "7.6",
		height: "3.4",
		rx: "0.8"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: "M8.8 13.2h.01M12 13.2h.01M15.2 13.2h.01M8.8 16.6h.01M12 16.6h.01M15.2 16.6h.01",
		strokeWidth: 2.1
	})
] }));
var IconTrophy = make("Trophy", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.6 4h8.8v5.6a4.4 4.4 0 0 1-8.8 0z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.6 6.2H4.8v1a3 3 0 0 0 3 3M16.4 6.2h2.8v1a3 3 0 0 1-3 3M12 14v3.4M8.4 20.2h7.2M9.6 17.4h4.8v2.8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 12,
		y: 8.4,
		s: 1.4
	})
] }));
make("Dumbbell", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 12h8" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "4.6",
		y: "7.6",
		width: "3.4",
		height: "8.8",
		rx: "1.2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "16",
		y: "7.6",
		width: "3.4",
		height: "8.8",
		rx: "1.2"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.6 10.4v3.2M21.4 10.4v3.2" })
] }));
var IconClock = make("Clock", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 7.4V12l3 1.8" })] }));
make("Bookmark", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.4 3.8h11.2v16.6L12 16.4l-5.6 4z" }));
make("Book", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 6.6c-1.8-1.6-4.6-2.2-8-1.8v13.4c3.4-.4 6.2.2 8 1.8 1.8-1.6 4.6-2.2 8-1.8V4.8c-3.4-.4-6.2.2-8 1.8z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 6.6V20" })] }));
var IconFileText = make("FileText", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.6 3.6H7a1.8 1.8 0 0 0-1.8 1.8v13.2A1.8 1.8 0 0 0 7 20.4h10a1.8 1.8 0 0 0 1.8-1.8V8.8z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.4 3.8v5.2h5.2M9 13h6M9 16.4h4" })] }));
make("Play", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.2 8.6v6.8l5.4-3.4z" })] }));
make("Video", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
	x: "3.4",
	y: "6.4",
	width: "12.2",
	height: "11.2",
	rx: "2.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m15.6 10.4 5-3v9.2l-5-3" })] }));
make("Headphones", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.4 16v-3.6a7.6 7.6 0 0 1 15.2 0V16" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "3.6",
		y: "13.4",
		width: "4",
		height: "6.6",
		rx: "1.6"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "16.4",
		y: "13.4",
		width: "4",
		height: "6.6",
		rx: "1.6"
	})
] }));
make("Mic", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
	x: "9",
	y: "3.4",
	width: "6",
	height: "11",
	rx: "3"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.8 11.4a6.2 6.2 0 0 0 12.4 0M12 17.6v3" })] }));
make("Live", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.4 8.4a5 5 0 0 0 0 7.2M15.6 8.4a5 5 0 0 1 0 7.2M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dot, {
	x: 12,
	y: 12,
	r: 2
})] }));
make("Image", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "3.6",
		y: "4.4",
		width: "16.8",
		height: "15.2",
		rx: "2.6"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "9",
		cy: "9.6",
		r: "1.6"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m20.4 15.6-4.6-4.6-9.6 8.6" })
] }));
make("Bug", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
	x: "7.6",
	y: "7.6",
	width: "8.8",
	height: "12",
	rx: "4.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 11v8.6M9 5.2l1.4 2.4M15 5.2l-1.4 2.4M3.8 13h3.8M16.4 13h3.8M4.6 8.6l3.2 1.6M19.4 8.6l-3.2 1.6M4.6 18l3.4-1.6M19.4 18 16 16.4" })] }));
make("Ban", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "8.4"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6.1 6.1 11.8 11.8" })] }));
var IconExternalLink = make("ExternalLink", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.6 13.4v5a1.8 1.8 0 0 1-1.8 1.8H5.6a1.8 1.8 0 0 1-1.8-1.8V7.2a1.8 1.8 0 0 1 1.8-1.8h5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.4 3.8h5.8v5.8M20.2 3.8 11 13" })] }));
make("LogOut", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 4H6.4A1.8 1.8 0 0 0 4.6 5.8v12.4A1.8 1.8 0 0 0 6.4 20H10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.4 12h9.6M16.4 8l4 4-4 4" })] }));
make("Menu", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.4 6.4h15.2M4.4 12h15.2M4.4 17.6h10" }));
make("More", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
	d: "M5.4 12h.01M12 12h.01M18.6 12h.01",
	strokeWidth: 2.4
}));
make("Grip", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
	d: "M9 5.4h.01M15 5.4h.01M9 12h.01M15 12h.01M9 18.6h.01M15 18.6h.01",
	strokeWidth: 2.4
}));
make("Panel", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
	x: "3.6",
	y: "4.4",
	width: "16.8",
	height: "15.2",
	rx: "2.6"
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.6 4.4v15.2" })] }));
make("Expand", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.2 3.8h6v6M20.2 3.8l-6.4 6.4M9.8 20.2h-6v-6M3.8 20.2l6.4-6.4" }));
make("Collapse", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 4l-6.2 6.2M13.8 5.4v4.8h4.8M4 20l6.2-6.2M10.2 18.6v-4.8H5.4" }));
make("Dot", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
	cx: "12",
	cy: "12",
	r: "2.6"
}));
make("Spinner", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3.6a8.4 8.4 0 1 1-7.9 5.6" }));
make("ChevronDown", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 9.4 6 6 6-6" }));
make("ChevronUp", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 14.6 6-6 6 6" }));
make("ArrowLeft", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 12H4.4M10.6 5.8 4.4 12l6.2 6.2" }));
make("ArrowRight", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 12h15.6M13.4 5.8l6.2 6.2-6.2 6.2" }));
var IconBell = make("Bell", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.8 16.8h12.4l-1.4-2V11a4.8 4.8 0 0 0-9.6 0v3.8z" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 19.4a2.2 2.2 0 0 0 4 0" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
		x: 17.6,
		y: 5.2,
		s: 1.3
	})
] }));
var IconScale = make("Scale", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4v15.6M6.4 7h11.2M6.4 7 3.8 12.6a2.8 2.8 0 0 0 5.2 0zM17.6 7l-2.6 5.6a2.8 2.8 0 0 0 5.2 0zM8 20h8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, {
	x: 12,
	y: 4,
	s: 1.3
})] }));
/** Official Cryptoyar linked-rings mark (geometry unchanged, served from /brand/mark.svg). */
function BrandMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: "/brand/mark.svg",
		alt: "",
		className: cn("h-8 w-8", className)
	});
}
function localeTag(locale, latin) {
	return locale === "fa" && !latin ? "fa-IR" : "en-US";
}
function formatNumber(n, locale, latin, digits = 0) {
	if (!Number.isFinite(n)) return "—";
	return new Intl.NumberFormat(localeTag(locale, latin), {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(n);
}
function formatPx(n, locale, latin) {
	const abs = Math.abs(n);
	return formatNumber(n, locale, latin, abs >= 1e3 ? 2 : abs >= 1 ? 2 : abs >= .01 ? 4 : 6);
}
function formatSignedPct(n, locale, latin) {
	return `${n > 0 ? "+" : ""}${formatNumber(n, locale, latin, 2)}%`;
}
function formatIrt(toman, locale, latin) {
	const n = formatNumber(Math.round(toman), locale, latin, 0);
	return locale === "fa" ? `${n} ت` : `${n} T`;
}
function formatUsdt(micro, locale, latin) {
	return formatNumber(micro / 1e6, locale, latin, 2);
}
function formatCompact(n, locale, latin) {
	const abs = Math.abs(n);
	if (abs >= 1e9) return `${formatNumber(n / 1e9, locale, latin, 2)}B`;
	if (abs >= 1e6) return `${formatNumber(n / 1e6, locale, latin, 1)}M`;
	if (abs >= 1e3) return `${formatNumber(n / 1e3, locale, latin, 1)}K`;
	return formatNumber(n, locale, latin, 0);
}
function formatWhen(ts, locale) {
	return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
		timeZone: "Asia/Tehran",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(new Date(ts));
}
function tehranDay(now = Date.now()) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Tehran",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(new Date(now));
}
function previousTehranDay(now = Date.now()) {
	const today = tehranDay(now);
	let t = now - 36e5;
	while (tehranDay(t) === today) t -= 36e5;
	return tehranDay(t);
}
function priceToMicro(price) {
	return Math.round(price * 1e6);
}
var LESSONS = [
	{
		id: "what",
		minutes: 4,
		title: {
			fa: "کریپتو دقیقاً چیست",
			en: "What crypto actually is"
		},
		body: {
			fa: ["کریپتو یک دفتر حساب مشترک است که بدون بانک مرکزی بین آدم‌ها جابه‌جا می‌شود. قیمتش را عرضه، تقاضا و روایت بازار می‌سازد، نه قول یک شرکت.", "خرید یک کوین یعنی مالکیت همان واحد روی شبکه، به شرطی که کلیدش دست خودت یا یک صرافی باشد. اگر کلید را نداری، در واقع به صرافی بدهکاری."],
			en: ["Crypto is a shared ledger that moves value without a central bank. Price comes from supply, demand, and the story the market is telling.", "Owning a coin means you control that unit, or a custodian does. If you don't hold the keys, you have a claim on an exchange."]
		},
		quiz: [{
			q: {
				fa: "قیمت بیت‌کوین را چه چیزی تعیین می‌کند؟",
				en: "What sets the bitcoin price?"
			},
			choices: [
				{
					fa: "قول سود یک کانال",
					en: "A channel's profit promise"
				},
				{
					fa: "عرضه و تقاضای بازار",
					en: "Market supply and demand"
				},
				{
					fa: "یک نرخ رسمی ثابت",
					en: "A fixed official rate"
				}
			],
			answer: 1
		}]
	},
	{
		id: "exchanges",
		minutes: 5,
		title: {
			fa: "صرافی و چیزی که هرگز نباید بدهی",
			en: "Exchanges, and what you never share"
		},
		body: {
			fa: ["نوبیتکس، والکس، بیت‌پین و بقیه فقط ویترین خرید و فروش‌اند. برای شروع، احراز هویت و انتقال از حساب خودت کافی است.", "عبارت بازیابی (Seed) و رمز برداشت را هیچ‌کس حق ندارد بخواهد؛ نه پشتیبانی، نه «یار»، نه یک ادمین تلگرام. اگر کسی خواست، کلاهبرداری است."],
			en: ["Local exchanges are just venues. Start with your own verified account and transfers you initiate.", "Nobody legitimate asks for your seed phrase or withdrawal password — not support, not Yar, not a Telegram admin."]
		},
		quiz: [{
			q: {
				fa: "پشتیبانی واقعی چه چیزی نمی‌خواهد؟",
				en: "What will real support never ask for?"
			},
			choices: [
				{
					fa: "عبارت بازیابی کیف پول",
					en: "Your wallet seed phrase"
				},
				{
					fa: "شماره سفارش",
					en: "An order id"
				},
				{
					fa: "اسکرین‌شات واریز از خودت",
					en: "Your own deposit screenshot"
				}
			],
			answer: 0
		}]
	},
	{
		id: "spot",
		minutes: 5,
		title: {
			fa: "اسپات، فیوچرز، هولد",
			en: "Spot, futures, holding"
		},
		body: {
			fa: ["اسپات یعنی خود دارایی را می‌خری. اگر قیمت نصف شود، هنوز همان کوین را داری و لیکویید نمی‌شوی.", "فیوچرز قرض گرفتن برای بزرگ کردن سود و ضرر است. حرکت کوچک خلاف جهت می‌تواند کل وجه تضمین را صفر کند. هولد افق بلند است و به مسیر روزانه کاری ندارد."],
			en: ["Spot means you own the asset. A 50% drop hurts, but you are not liquidated.", "Futures borrow size. A small move against you can wipe the margin. Holding ignores the intraday noise on purpose."]
		},
		quiz: [{
			q: {
				fa: "در اسپات، لیکویید شدن یعنی چه؟",
				en: "In spot, what is liquidation?"
			},
			choices: [
				{
					fa: "در اسپات ساده رخ نمی‌دهد",
					en: "It doesn't happen in plain spot"
				},
				{
					fa: "هر روز ساعت ۱۲",
					en: "Every day at noon"
				},
				{
					fa: "فقط وقتی سود می‌کنی",
					en: "Only when you are in profit"
				}
			],
			answer: 0
		}]
	},
	{
		id: "orders",
		minutes: 4,
		title: {
			fa: "انواع سفارش",
			en: "Order types"
		},
		body: {
			fa: ["سفارش بازار همان قیمت لحظه را می‌گیرد و برای وقتی است که سرعت از چند دهم درصد مهم‌تر است.", "سفارش محدود قیمت تو را حفظ می‌کند ولی شاید پر نشود. حد ضرر از قبل مشخص می‌کند کجا اشتباه را می‌پذیری."],
			en: ["A market order takes the price that is there. Use it when speed matters more than a few tenths of a percent.", "A limit keeps your price and may not fill. A stop decides in advance where you admit you were wrong."]
		},
		quiz: [{
			q: {
				fa: "سفارش محدود چه ویژگی‌ای دارد؟",
				en: "What is true of a limit order?"
			},
			choices: [
				{
					fa: "ممکن است پر نشود",
					en: "It might not fill"
				},
				{
					fa: "همیشه بدتر از بازار پر می‌شود",
					en: "It always fills worse than market"
				},
				{
					fa: "اهرم را بالا می‌برد",
					en: "It increases leverage"
				}
			],
			answer: 0
		}]
	},
	{
		id: "risk",
		minutes: 6,
		title: {
			fa: "اندازه پوزیشن",
			en: "Position size"
		},
		body: {
			fa: ["قبل از ورود بپرس: اگر حد ضرر بخورد، چند درصد کل حساب از بین می‌رود؟ خیلی‌ها این عدد را زیر یک تا دو درصد نگه می‌دارند.", "فرمول ساده: مقدار ورود = (سرمایه × درصد ریسک) ÷ فاصله تا حد ضرر. اگر فاصله جا نمی‌شود، معامله را کوچک کن یا بی‌خیال شو."],
			en: ["Before you enter, ask what percent of the account dies if the stop is hit. Many people cap that near one or two percent.", "Size = (capital × risk percent) ÷ distance to the stop. If the distance doesn't fit, trade smaller or skip it."]
		},
		quiz: [{
			q: {
				fa: "اگر حد ضرر دور باشد چه باید کرد؟",
				en: "If the stop is far away, you should…"
			},
			choices: [
				{
					fa: "حجم را کوچک‌تر کرد",
					en: "Make the size smaller"
				},
				{
					fa: "اهرم را زیاد کرد",
					en: "Add leverage"
				},
				{
					fa: "حد ضرر را پاک کرد",
					en: "Delete the stop"
				}
			],
			answer: 0
		}]
	},
	{
		id: "invalidation",
		minutes: 4,
		title: {
			fa: "شرط ابطال",
			en: "Invalidation"
		},
		body: {
			fa: ["هر ایده باید یک جمله داشته باشد: «اگر این اتفاق بیفتد، اشتباه کرده‌ام.» این جمله همان شرط ابطال است.", "یار هم همین را کنار هر تحلیل می‌گذارد. بدون شرط ابطال، تحلیل فقط یک آرزوست."],
			en: ["Every idea needs one sentence: if this happens, I am wrong. That sentence is the invalidation.", "Yar prints one next to every analysis. Without it, the call is just a wish."]
		},
		quiz: [{
			q: {
				fa: "شرط ابطال برای چیست؟",
				en: "What is an invalidation for?"
			},
			choices: [
				{
					fa: "مشخص کردن نقطه‌ای که ایده می‌میرد",
					en: "Marking where the idea dies"
				},
				{
					fa: "تضمین سود",
					en: "Guaranteeing profit"
				},
				{
					fa: "حذف کارمزد",
					en: "Removing fees"
				}
			],
			answer: 0
		}]
	},
	{
		id: "candles",
		minutes: 5,
		title: {
			fa: "خواندن کندل",
			en: "Reading a candle"
		},
		body: {
			fa: ["بدنهٔ کندل فاصلهٔ قیمت باز شدن تا بسته شدن است. سایه جاهایی را نشان می‌دهد که قیمت تا آن‌جا رفته ولی نتوانسته آن‌جا بماند.", "یک کندل سبز به‌تنهایی دلیل خرید نیست. محل کندل نسبت به چند کندل قبلی مهم‌تر از رنگش است."],
			en: ["The body is the open-to-close distance. Wicks show where price traveled and was rejected.", "One green candle is not a reason to buy. Where it sits versus recent candles matters more than the color."]
		},
		quiz: [{
			q: {
				fa: "سایهٔ بالایی بلند یعنی چه؟",
				en: "A long upper wick means…"
			},
			choices: [
				{
					fa: "قیمت بالا رفته و پس زده شده",
					en: "Price went up and was rejected"
				},
				{
					fa: "حتماً فردا رشد می‌کند",
					en: "Tomorrow must rally"
				},
				{
					fa: "حجم صفر است",
					en: "Volume is zero"
				}
			],
			answer: 0
		}]
	},
	{
		id: "indicators",
		minutes: 5,
		title: {
			fa: "میانگین و RSI",
			en: "Averages and RSI"
		},
		body: {
			fa: ["میانگین متحرک فقط قیمت را صاف می‌کند تا جهت اخیر دیده شود. خودش آینده را نمی‌داند.", "RSI شدت حرکت اخیر را بین صفر و صد نشان می‌دهد. عدد بالا یعنی خریداران تند رفته‌اند، نه اینکه حتماً باید فروخت."],
			en: ["A moving average only smooths price so the recent direction is easier to see. It does not know the future.", "RSI scores the speed of the recent move from 0 to 100. A high number means buyers got ahead of themselves, not that you must sell."]
		},
		quiz: [{
			q: {
				fa: "RSI ۷۵ به‌تنهایی یعنی…",
				en: "RSI at 75 by itself means…"
			},
			choices: [
				{
					fa: "حرکت اخیر تند بوده",
					en: "The recent move was fast"
				},
				{
					fa: "سود تضمینی فروش",
					en: "A guaranteed short"
				},
				{
					fa: "قطع شدن اینترنت",
					en: "The feed is down"
				}
			],
			answer: 0
		}]
	},
	{
		id: "leverage",
		minutes: 4,
		title: {
			fa: "اهرم چه کار می‌کند",
			en: "What leverage does"
		},
		body: {
			fa: ["اهرم سود و ضرر را با هم بزرگ می‌کند. اهرم ۱۰ یعنی یک حرکت ۱٪ خلاف تو، حدود ۱۰٪ وجه تضمین را می‌خورد.", "کریپتویار اهرم بالا را تشویق نمی‌کند و سفارشی هم برای تو به صرافی نمی‌فرستد. اگر اهرم را نمی‌فهمی، از اسپات جلوتر نرو."],
			en: ["Leverage scales gains and losses together. At 10x, a 1% move against you takes about 10% of the margin.", "Cryptoyar will not push high leverage, and it never sends an order for you. If you don't understand leverage, stay on spot."]
		},
		quiz: [{
			q: {
				fa: "اهرم ۱۰ با حرکت ۱٪ خلاف پوزیشن…",
				en: "At 10x, a 1% adverse move…"
			},
			choices: [
				{
					fa: "حدود ۱۰٪ مارجین را کم می‌کند",
					en: "Costs about 10% of margin"
				},
				{
					fa: "هیچ اثری ندارد",
					en: "Does nothing"
				},
				{
					fa: "فقط سود را زیاد می‌کند",
					en: "Only increases profit"
				}
			],
			answer: 0
		}]
	},
	{
		id: "mind",
		minutes: 5,
		title: {
			fa: "روان معامله",
			en: "The mind in a trade"
		},
		body: {
			fa: ["بعد از ضرر، مغز دنبال «جبران سریع» می‌رود. این همان ترید انتقامی است و معمولاً ضرر دوم را بزرگ‌تر می‌کند.", "قانون ساده: بعد از دو ضرر پشت‌سرهم، همان روز معامله جدید باز نکن. یار در ژورنال این الگو را بهت نشان می‌دهد."],
			en: ["After a loss the brain wants it back immediately. That revenge trade usually makes the second loss bigger.", "Simple rule: after two losses in a row, don't open a new trade the same day. Yar will flag the pattern in the journal."]
		},
		quiz: [{
			q: {
				fa: "ترید انتقامی کدام است؟",
				en: "Which one is a revenge trade?"
			},
			choices: [
				{
					fa: "ورود فوری برای پس‌گرفتن ضرر",
					en: "Jumping back in to win the loss back"
				},
				{
					fa: "نوشتن دلیل ورود در ژورنال",
					en: "Writing the reason in a journal"
				},
				{
					fa: "کوچک کردن حجم",
					en: "Cutting size"
				}
			],
			answer: 0
		}]
	},
	{
		id: "journal",
		minutes: 4,
		title: {
			fa: "ژورنال به چه درد می‌خورد",
			en: "Why a journal exists"
		},
		body: {
			fa: ["حافظه معامله‌گر گزینشی است؛ بردها را روشن‌تر از باخت‌ها یادش می‌ماند. ژورنال این خطای دید را کم می‌کند.", "برای هر ورود سه چیز بنویس: دلیل، شرط ابطال، و حس بدنت. حس عجله معمولاً از خود چارت مهم‌تر است."],
			en: ["Traders remember wins more clearly than losses. A journal cuts that bias.", "For each entry write three things: the reason, the invalidation, and how your body felt. Rush is often the louder signal."]
		},
		quiz: [{
			q: {
				fa: "کدام مورد ارزش نوشتن دارد؟",
				en: "Which is worth writing down?"
			},
			choices: [
				{
					fa: "شرط ابطال قبل از ورود",
					en: "The invalidation before entry"
				},
				{
					fa: "پیش‌بینی قطعی فردا",
					en: "A certain forecast for tomorrow"
				},
				{
					fa: "کلید خصوصی",
					en: "Your private key"
				}
			],
			answer: 0
		}]
	},
	{
		id: "scams",
		minutes: 5,
		title: {
			fa: "سیگنال‌فروشی و کلاه",
			en: "Signal sellers and scams"
		},
		body: {
			fa: ["کانالی که وین‌ریت ۱۰۰٪ نشان می‌دهد یا ضررهایش را پاک می‌کند، قابل حسابرسی نیست. کارنامه کریپتویار را برای همین قفل کردیم تا خودمان هم نمره بگیریم.", "لینک کیف‌پول ناشناس، ایردراپ فوری، و «سود روزانه ثابت» سه الگوی تکراری کلاهبرداری فارسی‌اند. سود ثابت در بازار پرنوسان وجود ندارد."],
			en: ["A channel showing a 100% win rate, or deleting losers, cannot be audited. Cryptoyar locks its own calls so we get graded too.", "Random wallet links, instant airdrops, and 'fixed daily profit' are the repeating local scams. Fixed profit does not exist in a wild market."]
		},
		quiz: [{
			q: {
				fa: "کدام ادعا را باید رد کنی؟",
				en: "Which claim should you reject?"
			},
			choices: [
				{
					fa: "سود روزانه ثابت و بدون ریسک",
					en: "Fixed daily profit with no risk"
				},
				{
					fa: "این یک تحلیل است نه توصیه",
					en: "This is analysis, not advice"
				},
				{
					fa: "حد ضرر ممکن است بخورد",
					en: "The stop can be hit"
				}
			],
			answer: 0
		}]
	}
];
var KEY = "cryptoyar.v1";
var DEMO_DUP_HASH = phoneHash("+989120000000");
var START_MICRO = 1e9;
function ensureWelcome(state) {
	if (state.welcomed) return state;
	const led = applyCredit({
		balance: state.credits,
		entries: state.ledger,
		delta: 3,
		reason: "welcome",
		idempotencyKey: "welcome",
		now: 0
	});
	if (!led.ok || !led.applied) return {
		...state,
		welcomed: true
	};
	return {
		...state,
		credits: led.balance,
		ledger: led.entries,
		welcomed: true
	};
}
function freshState(randomCode = true) {
	const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	let code = "CY7K2M";
	if (randomCode) {
		code = "CY";
		for (let i = 0; i < 4; i++) code += alphabet[Math.floor(Math.random() * 32)];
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
		watchlist: [
			"BTC",
			"ETH",
			"SOL",
			"TON"
		],
		alerts: [],
		seenAlerts: [],
		analyses: [],
		chat: [],
		chatDay: "",
		chatFreeUsed: 0,
		chatPaidMsgs: 0,
		analysisDay: "",
		analysisCount: 0,
		paper: {
			cashMicro: START_MICRO,
			startMicro: START_MICRO,
			positions: [],
			trades: []
		},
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
		usedPhoneHashes: [DEMO_DUP_HASH]
	});
}
function sanitize(input) {
	const base = freshState(false);
	return ensureWelcome({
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
		admin: input.admin === true
	});
}
function reducer(state, action) {
	switch (action.type) {
		case "HYDRATE": return sanitize(action.state);
		case "GUEST": return {
			...state,
			guestBrowse: true,
			onboarded: true
		};
		case "CONFIRM_CHANNEL": return {
			...state,
			needsChannel: false
		};
		case "ACCEPT_PHONE": {
			const e164 = normalizePhone(action.raw);
			if (!e164) return state;
			const hash = phoneHash(e164);
			return {
				...state,
				phoneHash: hash,
				phoneLast4: e164.slice(-4),
				duplicatePhone: false,
				usedPhoneHashes: state.usedPhoneHashes.includes(hash) ? state.usedPhoneHashes : [...state.usedPhoneHashes, hash]
			};
		}
		case "SAVE_PROFILE": {
			const fact = `${action.profile.experience}/${action.profile.interest}/${action.profile.risk}/${action.profile.exchange}`;
			return {
				...state,
				onboarded: true,
				profile: action.profile,
				memory: [{
					id: "profile",
					fact,
					at: Date.now()
				}, ...state.memory.filter((m) => m.id !== "profile")]
			};
		}
		case "SKIP_PROFILE": return {
			...state,
			onboarded: true
		};
		case "DISMISS_CELEBRATE": return {
			...state,
			celebrate: false
		};
		case "SET_LOCALE": return {
			...state,
			locale: action.locale
		};
		case "SET_THEME": return {
			...state,
			theme: action.theme
		};
		case "SET_LATIN": return {
			...state,
			latinDigits: action.latin
		};
		case "CHECKIN": {
			if (state.lastCheckin === action.day) return state;
			const streak = state.lastCheckin === action.yesterday ? state.streak + 1 : 1;
			return {
				...state,
				lastCheckin: action.day,
				streak,
				xp: state.xp + 15
			};
		}
		case "APPLY_LEDGER": return {
			...state,
			credits: action.balance,
			ledger: action.entries
		};
		case "ADD_ANALYSIS": return {
			...state,
			analyses: [action.record, ...state.analyses],
			analysisDay: action.day,
			analysisCount: state.analysisDay === action.day ? state.analysisCount + action.countAs : action.countAs,
			xp: state.xp + 10
		};
		case "FEEDBACK": return {
			...state,
			analyses: state.analyses.map((a) => a.id === action.id ? {
				...a,
				feedback: action.vote
			} : a)
		};
		case "CHAT_COMMIT": return {
			...state,
			chatDay: action.day,
			chatFreeUsed: action.freeUsed,
			chatPaidMsgs: action.paidMsgs,
			chat: action.messages.slice(-40)
		};
		case "OPEN_PAPER": {
			const hit = openSpot({
				cashMicro: state.paper.cashMicro,
				spendMicro: action.spendMicro,
				priceMicro: action.priceMicro
			});
			if (!hit.ok) return state;
			return {
				...state,
				xp: state.paper.positions.length === 0 && state.paper.trades.length === 0 ? state.xp + 5 : state.xp,
				paper: {
					...state.paper,
					cashMicro: hit.cashMicro,
					positions: [{
						id: `p_${action.now}`,
						symbol: action.symbol,
						qtyMicro: hit.qtyMicro,
						entryMicro: action.priceMicro,
						costMicro: hit.costMicro,
						openedAt: action.now
					}, ...state.paper.positions]
				}
			};
		}
		case "CLOSE_PAPER": {
			const pos = state.paper.positions.find((p) => p.id === action.id);
			if (!pos) return state;
			const hit = closeSpot({
				cashMicro: state.paper.cashMicro,
				qtyMicro: pos.qtyMicro,
				priceMicro: action.priceMicro,
				costMicro: pos.costMicro
			});
			if (!hit.ok) return state;
			return {
				...state,
				paper: {
					...state.paper,
					cashMicro: hit.cashMicro,
					positions: state.paper.positions.filter((p) => p.id !== action.id),
					trades: [{
						id: `t_${action.now}`,
						symbol: pos.symbol,
						pnlMicro: hit.pnlMicro,
						at: action.now
					}, ...state.paper.trades]
				}
			};
		}
		case "RESET_PAPER": return {
			...state,
			paper: {
				cashMicro: START_MICRO,
				startMicro: START_MICRO,
				positions: [],
				trades: []
			}
		};
		case "TOGGLE_WATCH": {
			const has = state.watchlist.includes(action.symbol);
			return {
				...state,
				watchlist: has ? state.watchlist.filter((s) => s !== action.symbol) : [...state.watchlist, action.symbol]
			};
		}
		case "ADD_ALERT": return {
			...state,
			alerts: [{
				id: `a_${Date.now()}`,
				symbol: action.symbol,
				op: action.op,
				price: action.price
			}, ...state.alerts].slice(0, 30)
		};
		case "REMOVE_ALERT": return {
			...state,
			alerts: state.alerts.filter((a) => a.id !== action.id)
		};
		case "MARK_ALERT": return state.seenAlerts.includes(action.id) ? state : {
			...state,
			seenAlerts: [...state.seenAlerts, action.id],
			alerts: state.alerts.filter((a) => a.id !== action.id)
		};
		case "LESSON": {
			if (state.lessons[action.id]?.done) return state;
			const lessons = {
				...state.lessons,
				[action.id]: {
					done: true,
					score: action.score
				}
			};
			const bonus = Object.values(lessons).filter((l) => l.done).length === LESSONS.length ? 30 : 0;
			return {
				...state,
				lessons,
				xp: state.xp + 40 + bonus
			};
		}
		case "ADD_ORDER": return {
			...state,
			orders: [action.order, ...state.orders]
		};
		case "REVIEW_ORDER": {
			const order = state.orders.find((o) => o.id === action.id);
			if (!order || order.status !== "pending_review") return state;
			const orders = state.orders.map((o) => o.id === action.id ? {
				...o,
				status: action.accept ? "paid" : "rejected"
			} : o);
			if (!action.accept) return {
				...state,
				orders
			};
			let next = {
				...state,
				orders
			};
			if (order.productId === "pro") next.proUntil = action.now + 2592e6;
			if (order.credits > 0) {
				const led = applyCredit({
					balance: next.credits,
					entries: next.ledger,
					delta: order.credits,
					reason: "purchase",
					idempotencyKey: `order:${order.id}`,
					now: action.now
				});
				if (led.ok && led.applied) next = {
					...next,
					credits: led.balance,
					ledger: led.entries
				};
			}
			return next;
		}
		case "REFERRAL": {
			const code = action.code.trim().toUpperCase();
			if (state.referralApplied || code === state.referralCode || code !== "YAR5") return state;
			return {
				...state,
				referralApplied: true
			};
		}
		case "ADD_HOLDING": return {
			...state,
			portfolio: [{
				id: `h_${Date.now()}`,
				symbol: action.symbol,
				qty: action.qty,
				costUsdt: action.costUsdt
			}, ...state.portfolio]
		};
		case "REMOVE_HOLDING": return {
			...state,
			portfolio: state.portfolio.filter((h) => h.id !== action.id)
		};
		case "ADD_JOURNAL": return {
			...state,
			journal: [{
				id: `j_${action.now}`,
				text: action.text,
				at: action.now
			}, ...state.journal].slice(0, 50)
		};
		case "ADD_MEMORY": return {
			...state,
			memory: [{
				id: `m_${action.now}`,
				fact: action.fact,
				at: action.now
			}, ...state.memory].slice(0, 30)
		};
		case "DEL_MEMORY": return {
			...state,
			memory: state.memory.filter((m) => m.id !== action.id)
		};
		case "TOUR": return {
			...state,
			tour: action.step
		};
		case "NEED_CHANNEL": return {
			...state,
			needsChannel: false
		};
		case "SET_PLAN": return {
			...state,
			plan: action.plan,
			planUntil: action.planUntil
		};
		case "SET_ADMIN": return {
			...state,
			admin: action.admin
		};
		case "ADD_XP": return action.amount > 0 ? {
			...state,
			xp: state.xp + Math.min(100, Math.floor(action.amount))
		} : state;
		case "SET_CREDITS": return {
			...state,
			credits: action.credits,
			ledger: action.entry ? [...state.ledger.filter((row) => row.idempotencyKey !== action.entry?.idempotencyKey), action.entry] : state.ledger
		};
		case "RESET": return freshState();
		case "MERGE_REMOTE": return {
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
			paper: action.paper
		};
		default: return state;
	}
}
function isPro(state, now = Date.now()) {
	return state.proUntil != null && state.proUntil > now;
}
function analysisQuote(state, depth, now = Date.now()) {
	const weight = depth === "deep" ? 2 : 1;
	const day = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Tehran",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(new Date(now));
	const todayCount = state.analysisDay === day ? state.analysisCount : 0;
	if (isPro(state, now) && todayCount + weight <= 10) return {
		cost: 0,
		blocked: null
	};
	if (state.credits < weight) return {
		cost: weight,
		blocked: "credits"
	};
	return {
		cost: weight,
		blocked: null
	};
}
var Ctx = (0, import_react.createContext)(null);
function AppStore({ children }) {
	const [state, dispatch] = (0, import_react.useReducer)(reducer, void 0, () => freshState(false));
	const skipWrite = (0, import_react.useRef)(true);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (parsed && parsed.v === 1) dispatch({
					type: "HYDRATE",
					state: parsed
				});
			}
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		if (skipWrite.current) {
			skipWrite.current = false;
			return;
		}
		try {
			localStorage.setItem(KEY, JSON.stringify(state));
		} catch {}
	}, [state]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: {
			state,
			dispatch,
			ready: true
		},
		children
	});
}
function useApp() {
	const ctx = (0, import_react.useContext)(Ctx);
	if (!ctx) throw new Error("store");
	return ctx;
}
var fa = {
	slogan: "کریپتویار — یک مینی‌اپ همه‌کاره برای فعالیت درست در کریپتو 💎",
	retry: "دوباره امتحان کن",
	back: "بازگشت",
	save: "ذخیره",
	cancel: "انصراف",
	loading: "در حال دریافت…",
	offline: "اتصال قطع شد. دوباره امتحان کن.",
	stale: "داده با تأخیر",
	live: "زنده",
	guestCta: "برای تحلیل و لیگ، فقط سه قدم مانده",
	start: "شروع",
	browse: "بازار را بدون ورود ببین",
	buy: "خرید",
	sell: "فروش",
	wait: "صبر",
	confidence: "اعتماد",
	entry: "ورود",
	stop: "حد ضرر",
	targets: "هدف‌ها",
	invalidation: "شرط ابطال",
	credits: "اعتبار",
	notAdvice: "عددها از موتور قیمت می‌آیند، نه از حدس مدل.",
	sources: "منابع",
	you: "تو",
	level: "سطح",
	nav: {
		home: "خانه",
		market: "بازار",
		yar: "یار",
		league: "لیگ",
		me: "من"
	},
	mood: {
		unknown: "شاخص احساس بازار فعلاً در دسترس نیست؛ با خودِ قیمت‌ها جلو برو.",
		extremeFear: "بازار خیلی ترسیده. عجله معمولاً گران تمام می‌شود.",
		fear: "احتیاط امروز از شجاعت بیشتر می‌ارزد.",
		neutral: "بازار کمی شلوغ است؛ با حوصله جلو برو.",
		greed: "هیجان بالاست؛ حجم معامله را کوچک نگه دار.",
		extremeGreed: "طمع زیاد شده؛ امروز بیشتر تماشا کن تا معامله."
	},
	hello: "سلام رفیق",
	helloEnWait: "سلام رفیق",
	watch: "واچ‌لیست امروز",
	watchHint: "بر اساس حرکت ۲۴ ساعت گذشته و قاعدهٔ صبر.",
	track: "کارنامه یار",
	trackHonest: "ما هم مثل تو نمره می‌گیریم.",
	winRate: "درصد برد",
	avgR: "میانگین R",
	dd: "افت",
	closed: "بسته‌شده",
	noneYet: "هنوز چیزی نیست",
	analyze: "تحلیل تازه",
	paperCta: "لیگ کاغذی",
	checkin: "حضور امروز",
	checked: "امروز ثبت شد",
	xp: "تجربه",
	streak: "روز پیاپی",
	guide: "قیمت لحظه‌ای از سرور می‌آید؛ اگر منبع در دسترس نباشد، عدد ساختگی نشان نمی‌دهیم.",
	tour: [
		"از کاشی‌ها به بازار، یار و آموزش برو. بخش قفل‌شده با ارتقای پلن باز می‌شود.",
		"قیمت‌ها از سرور می‌آیند؛ اگر منبع در دسترس نباشد، عدد ساختگی نشان نمی‌دهیم.",
		"یار برایت سناریوی ورود، حد ضرر و هدف می‌سازد.",
		"اعتبار و پلن بعد از تأیید ادمین فعال می‌شوند. ۳ اعتبار اول هدیهٔ شروع است."
	],
	tourNext: "بعدی",
	tourDone: "فهمیدم",
	gate: {
		kicker: "گام",
		channelTitle: "اول عضو کانال شو",
		channelBody: "برای ادامه، عضو کانال ‎@cryptoverse_org شو.",
		openChannel: "باز کردن کانال",
		joined: "عضو شدم",
		channelNote: "در نسخهٔ متصل به ربات، عضویت خودکار بررسی می‌شود. اینجا خودت تأیید کن.",
		phoneTitle: "شماره‌ات را برای پروفایل ثبت کن",
		phoneBody: "تأیید پیامکی لازم نیست؛ پروفایلت روی همین دستگاه ساخته می‌شود.",
		phonePh: "۰۹۱۲…",
		phoneBad: "شماره درست نیست؛ دوباره وارد کن.",
		phoneDup: "این شماره قبلاً هدیه گرفته؛ حساب باز می‌شود ولی اعتبار هدیه دوباره داده نمی‌شود.",
		sendPhone: "ثبت شماره",
		profileTitle: "یار باید بداند با چه کسی حرف می‌زند",
		profileBody: "بعداً هم می‌توانی این‌ها را تغییر دهی؛ اگر خواستی، رد شو.",
		skip: "رد شو",
		exp: "تجربه",
		interest: "علاقه",
		risk: "ریسک",
		exchange: "صرافی اصلی",
		expOpt: {
			new: "تازه‌کار",
			mid: "متوسط",
			pro: "حرفه‌ای"
		},
		intOpt: {
			spot: "اسپات",
			futures: "فیوچرز",
			hold: "هولد"
		},
		riskOpt: {
			low: "کم",
			mid: "متوسط",
			high: "زیاد"
		},
		exchanges: [
			"نوبیتکس",
			"والکس",
			"رمزینکس",
			"بیت‌پین",
			"اکسیر",
			"خارجی"
		],
		celeb: "۳ اعتبار هدیه گرفتی 🎁",
		celebBody: "آن را برای یک تحلیل حسابی نگه دار.",
		enter: "ورود به برنامه"
	},
	market: {
		title: "بازار",
		crypto: "جهانی",
		toman: "تومانی",
		goods: "کالا و ارز",
		search: "جست‌وجوی نماد…",
		premium: "اختلاف قیمت داخلی",
		usdt: "تتر",
		gold: "طلای ۱۸ عیار",
		coin: "سکه امامی",
		oil: "نفت برنت",
		gram: "هر گرم (تقریبی)",
		oilNote: "دلار برای هر بشکه",
		fear: "ترس و طمع",
		xau: "انس طلا",
		irtDelay: "نرخ تومانی از نوبیتکس نرسید؛ عدد ساختگی نشان نمی‌دهیم.",
		empty: "نمادی با این نام پیدا نشد",
		high: "سقف",
		low: "کف",
		vol: "حجم (تتر)",
		movers: "پرتحرک",
		byVol: "حجم",
		byName: "نام",
		range: "بازه امروز",
		more: "نماد دیگر با پلن پلاس باز می‌شود"
	},
	symbol: {
		watch: "افزودن به دیده‌بان",
		unwatch: "حذف از دیده‌بان",
		alert: "هشدار قیمت",
		analyze: "تحلیل این نماد",
		above: "بالاتر از",
		below: "پایین‌تر از"
	},
	yar: {
		title: "یار",
		quick: "سریع (۱ 💎)",
		deep: "عمیق (۲ 💎)",
		run: "ساخت تحلیل",
		proFree: "سهمیهٔ پرو",
		chat: "گفت‌وگو با یار",
		ph: "سؤالت را بپرس…",
		send: "ارسال",
		freeLeft: "پیام رایگان امروز",
		suggestions: [
			"وضعیت بیت‌کوین را ساده بگو",
			"پریمیوم تتر یعنی چه؟",
			"حجم پوزیشن را چطور حساب کنم؟"
		],
		needGate: "اول عضویت کانال و ثبت شماره را کامل کن.",
		needCredit: "اعتبارت کافی نیست.",
		quota: "سهمیهٔ امروزِ پلنت تمام شد.",
		plan: "این بخش مخصوص پلن‌های بالاتر است.",
		channelAgain: "عضویت کانال باید دوباره بررسی شود.",
		failed: "تحلیل ساخته نشد؛ اعتبارت برگشت.",
		locked: "در کارنامه ثبت شد",
		unlocked: "چون داده تأخیر داشت، در کارنامه ثبت نشد",
		rules: "تحلیل قاعده‌محور",
		grok: "توضیح یار",
		up: "مفید بود",
		down: "ضعیف بود"
	},
	league: {
		title: "لیگ کاغذی",
		note: "پول واقعی جابه‌جا نمی‌شود. بقیهٔ جدول نمونه‌اند.",
		cash: "نقد",
		equity: "ارزش حساب",
		pnl: "بازده",
		spotOnly: "فقط خرید اسپات · کارمزد ۰٫۱٪",
		amount: "مبلغ (تتر)",
		open: "خرید کاغذی",
		close: "بستن",
		positions: "پوزیشن‌ها",
		history: "معامله‌های بسته‌شده",
		empty: "هنوز پوزیشنی باز نیست",
		board: "جدول تمرین",
		reset: "صفر کردن حساب",
		bad: "این مبلغ با موجودی یا قیمت جور درنمی‌آید"
	},
	me: {
		title: "من",
		academy: "آموزش",
		journal: "ژورنال",
		alerts: "هشدارها",
		portfolio: "پرتفوی دستی",
		credits: "اعتبار و پرداخت",
		referral: "دعوت دوستان",
		settings: "تنظیمات",
		track: "کارنامه سیگنال‌ها",
		legal: "شرایط و حریم خصوصی",
		admin: "بررسی درخواست‌ها",
		phone: "شماره",
		profile: "پروفایل",
		plans: "پلن‌ها",
		badges: "نشان‌ها"
	},
	plans: {
		title: "پلن‌ها",
		note: "درخواستت بعد از تأیید ادمین فعال می‌شود. پرداخت بانکی در این نسخه واقعی نیست.",
		current: "پلن فعلی",
		choose: "درخواست این پلن",
		sent: "درخواست ثبت شد و منتظر تأیید ادمین است.",
		free: "رایگان",
		plus: "پلاس",
		pro: "پرو",
		freeBody: "۴ نماد، روزی ۱ تحلیل، آموزش پایه.",
		plusBody: "همهٔ نمادها، کالا و ارز، لیگ، ژورنال و هشدار قیمت.",
		proBody: "تحلیل عمیق، پرتفوی و سهمیهٔ بیشتر.",
		locked: "با پلن بالاتر باز می‌شود"
	},
	profilePage: {
		title: "پروفایل",
		missing: "شماره هنوز ثبت نشده",
		saved: "پروفایل ثبت شد",
		hint: "برای پروفایل فقط شماره‌ات را ثبت کن؛ تأیید پیامکی لازم نیست.",
		save: "ثبت پروفایل"
	},
	badges: {
		"first-analysis": "اولین تحلیل",
		"streak-3": "۳ روز پیاپی",
		"first-lesson": "اولین درس",
		scholar: "۵ درس",
		"first-practice": "اولین تمرین",
		graduate: "همهٔ درس‌ها"
	},
	academy: {
		title: "آموزش",
		min: "دقیقه",
		pass: "قبول شدی",
		fail: "یک بار دیگر بخوان",
		submit: "ثبت پاسخ",
		score: "نمره"
	},
	journal: {
		title: "ژورنال و رادار اشتباه‌ها",
		ph: "دلیل ورود، شرط ابطال، حال خودت…",
		add: "ثبت یادداشت",
		empty: "هنوز یادداشتی نیست",
		overtrade: "امروز زیادی معامله کردی؛ تعداد بیشتر یعنی نتیجهٔ بهتر نیست.",
		revenge: "۳ باخت پشت‌سرهم داشتی؛ جبرانِ فوری معمولاً به باخت بعدی می‌رسد.",
		risk: "زیان امروز از حدود ۵٪ حساب گذشته.",
		calm: "الگوی خطرناکی در معامله‌های اخیر نیست."
	},
	alerts: {
		title: "هشدار قیمت",
		empty: "هشداری نداری",
		hit: "هشدار فعال شد"
	},
	trackPage: {
		title: "کارنامه",
		open: "باز",
		wait: "صبر",
		loss: "باخت",
		win: "برد",
		empty: "هنوز تحلیلی در کارنامه ثبت نشده"
	},
	settings: {
		title: "تنظیمات",
		lang: "زبان",
		theme: "تم",
		dark: "تیره",
		light: "روشن",
		latin: "ارقام انگلیسی برای عددهای مالی",
		memory: "حافظه یار",
		memoryPh: "چیزی که یار باید به خاطر بسپارد",
		forget: "حذف",
		export: "دریافت خروجی داده‌ها",
		reset: "پاک کردن داده‌های این دستگاه",
		recheck: "بررسی دوباره کانال",
		about: "کریپتویار سفارش واقعی ثبت نمی‌کند و دسترسی برداشت نمی‌خواهد."
	},
	referral: {
		title: "دعوت دوستان",
		body: "اگر دوستی دعوتت کرده، کدش را این‌جا وارد کن (کد نمونه: YAR5). ۵ اعتبار دعوت بعد از تأیید ادمین به موجودی‌ات اضافه می‌شود.",
		apply: "ثبت کد",
		copy: "کپی کد",
		copied: "کپی شد",
		bad: "این کد قبول نشد",
		ok: "درخواست دعوت ثبت شد و پس از تأیید ادمین فعال می‌شود."
	},
	creditsPage: {
		title: "اعتبار",
		balance: "موجودی",
		stars: "پرداخت با ستاره",
		card: "کارت‌به‌کارت",
		usdt: "تتر TRC20",
		webOnly: "پرداخت کارتی و تتری در این نسخه نمایشی است و پولی برداشت نمی‌شود.",
		preview: "رسید را بفرست؛ اعتبار بعد از تأیید ادمین به موجودی‌ات اضافه می‌شود.",
		cardNo: "شماره کارت نمونه",
		track: "کد پیگیری",
		upload: "ارسال رسید",
		pending: "منتظر بررسی",
		paid: "تأیید شد",
		rejected: "رد شد",
		last4: "چهار رقم آخر کارت",
		tx: "شناسه تراکنش",
		ledger: "دفتر اعتبار",
		reasons: {
			welcome: "هدیه شروع",
			referral: "دعوت",
			purchase: "خرید",
			spend: "مصرف",
			refund: "برگشت",
			admin_adjust: "اصلاح ادمین",
			quest: "آموزش",
			season_prize: "جایزه"
		}
	},
	products: {
		c10: "۱۰ اعتبار",
		c30: "۳۰ اعتبار + ۳ هدیه",
		c100: "۱۰۰ اعتبار + ۱۵ هدیه",
		pro: "پرو، ۳۰ روز"
	},
	portfolio: {
		title: "پرتفوی دستی",
		qty: "تعداد",
		cost: "میانگین خرید تتری",
		add: "افزودن",
		empty: "هنوز دارایی‌ای ثبت نکرده‌ای. این فهرست فقط یادداشت توست و به صرافی وصل نیست.",
		value: "ارزش",
		pnl: "سود/زیان"
	},
	legal: {
		title: "شرایط و حریم خصوصی",
		p2: "هیچ سفارش واقعی‌ای به صرافی فرستاده نمی‌شود. کلید خصوصی، عبارت بازیابی و دسترسی برداشت هرگز از تو خواسته نمی‌شود.",
		p3: "شماره‌ات بدون تأیید پیامکی و فقط به‌صورت رمزنگاری‌شده (هش) ذخیره می‌شود. هر وقت بخواهی می‌توانی از داده‌هایت خروجی بگیری یا همه را پاک کنی.",
		p4: "کارنامه فقط سیگنال‌هایی را نشان می‌دهد که با قیمت زنده ثبت شده‌اند.",
		p5: "درخواست پلن و اعتبار پس از تأیید ادمین روی حساب فعال می‌شود."
	},
	admin: {
		title: "بررسی درخواست‌ها",
		empty: "درخواست معلقی نیست",
		accept: "تأیید",
		reject: "رد",
		unlocked: "بررسی ادمین باز شد",
		need: "این بخش با ۵ ضربهٔ پشت‌سرهم روی لوگو باز می‌شود.",
		hint: "تا تأیید نکنی، پلن و اعتبار کاربر تغییر نمی‌کند."
	},
	emptyChart: "فعلاً داده‌ای برای نمودار نیست"
};
var en = {
	slogan: "Cryptoyar — one mini app for doing crypto properly 💎",
	retry: "Try again",
	back: "Back",
	save: "Save",
	cancel: "Cancel",
	loading: "Fetching…",
	offline: "Connection dropped. Try again.",
	stale: "Delayed data",
	live: "Live",
	guestCta: "Three short steps unlock analysis and the league",
	start: "Start",
	browse: "Browse the market first",
	buy: "Buy",
	sell: "Sell",
	wait: "Wait",
	confidence: "Confidence",
	entry: "Entry",
	stop: "Stop",
	targets: "Targets",
	invalidation: "Invalidation",
	credits: "Credits",
	notAdvice: "Numbers come from the price engine, not from the model guessing.",
	sources: "Sources",
	you: "You",
	level: "Level",
	nav: {
		home: "Home",
		market: "Market",
		yar: "Yar",
		league: "League",
		me: "Me"
	},
	mood: {
		unknown: "The mood feed is quiet. Trade the prices, not a slogan.",
		extremeFear: "The market is scared. Rushing usually costs extra.",
		fear: "Caution is worth more than courage today.",
		neutral: "Hey friend. The market is a bit noisy — go carefully.",
		greed: "Excitement is high. Keep the size small.",
		extremeGreed: "Greed is loud. Watching beats entering today."
	},
	hello: "Hey friend",
	helloEnWait: "Hey friend",
	watch: "Today's watchlist",
	watchHint: "Built from the 24h move and a wait-first rule, not a profit promise.",
	track: "Yar's record",
	trackHonest: "We get graded, same as you.",
	winRate: "Win rate",
	avgR: "Avg R",
	dd: "Drawdown",
	closed: "Closed",
	noneYet: "No samples yet",
	analyze: "New analysis",
	paperCta: "Paper league",
	checkin: "Today's check-in",
	checked: "Checked in",
	xp: "XP",
	streak: "Streak",
	guide: "Menus are tiles. Five taps in a row on the mark open admin review. Membership and credits do not change until an admin approves.",
	tour: [
		"Tiles open each part: market, Yar, academy. A lock means you request a membership — you do not switch the plan yourself.",
		"Prices come from the server. If a source is missing, we do not invent a number.",
		"Yar drafts an entry and a stop. That is not a buy or sell recommendation.",
		"Credits and membership land only after an admin approves. The first three credits are the welcome gift."
	],
	tourNext: "Next",
	tourDone: "Got it",
	gate: {
		kicker: "Step",
		channelTitle: "Join the channel first",
		channelBody: "You need to be in @cryptoverse_org to continue.",
		openChannel: "Open channel",
		joined: "I joined",
		channelNote: "With the bot connected, membership is checked on the server. Here you confirm it yourself.",
		phoneTitle: "Save a number on your profile",
		phoneBody: "No text-message check. Saving the number is the profile on this device.",
		phonePh: "09…",
		phoneBad: "Enter a valid mobile number.",
		phoneDup: "This number already took the gift. The account opens, the credits do not repeat.",
		sendPhone: "Save number",
		profileTitle: "Yar should know who it is talking to",
		profileBody: "You can change these later. Skip if you want.",
		skip: "Skip",
		exp: "Experience",
		interest: "Focus",
		risk: "Risk",
		exchange: "Main exchange",
		expOpt: {
			new: "New",
			mid: "Intermediate",
			pro: "Advanced"
		},
		intOpt: {
			spot: "Spot",
			futures: "Futures",
			hold: "Hold"
		},
		riskOpt: {
			low: "Low",
			mid: "Medium",
			high: "High"
		},
		exchanges: [
			"Nobitex",
			"Wallex",
			"Ramzinex",
			"Bitpin",
			"Exir",
			"Offshore"
		],
		celeb: "You got 3 gift credits",
		celebBody: "Spend them on a real analysis, not on a rush.",
		enter: "Enter"
	},
	market: {
		title: "Market",
		crypto: "Global",
		toman: "Toman",
		goods: "Metals & FX",
		search: "Symbol…",
		premium: "Local gap",
		usdt: "Tether",
		gold: "18k gold",
		coin: "Emami coin",
		oil: "Brent",
		gram: "Per gram, estimated",
		oilNote: "USD per barrel",
		fear: "Fear & greed",
		xau: "Gold ounce",
		irtDelay: "The toman rate did not arrive from Nobitex. We will not invent one.",
		empty: "No symbol with that name",
		high: "High",
		low: "Low",
		vol: "USDT volume",
		movers: "Movers",
		byVol: "Volume",
		byName: "Name",
		range: "Today's range",
		more: "more symbols open on Plus"
	},
	symbol: {
		watch: "Watch",
		unwatch: "Unwatch",
		alert: "Price alert",
		analyze: "Analyze",
		above: "Above",
		below: "Below"
	},
	yar: {
		title: "Yar",
		quick: "Quick · 1💎",
		deep: "Deep · 2💎",
		run: "Build the analysis",
		proFree: "Pro quota",
		chat: "Talk",
		ph: "Ask…",
		send: "Send",
		freeLeft: "Free messages today",
		suggestions: [
			"Explain bitcoin simply",
			"What is the tether premium?",
			"How do I size a position?"
		],
		needGate: "Finish the channel and phone steps first.",
		needCredit: "Not enough credits.",
		quota: "Today's allowance for this membership is used.",
		plan: "This part needs a higher membership.",
		channelAgain: "Channel membership needs a fresh check.",
		failed: "The analysis failed. The credit came back.",
		locked: "Locked into the track record",
		unlocked: "The feed was delayed, so this one was not locked",
		rules: "Rule-based note",
		grok: "Yar's note",
		up: "Useful",
		down: "Weak"
	},
	league: {
		title: "Paper league",
		note: "No real money moves. The other rows are samples so the board is not empty.",
		cash: "Cash",
		equity: "Equity",
		pnl: "Return",
		spotOnly: "Spot buys only. Fee 0.1%.",
		amount: "USDT amount",
		open: "Paper buy",
		close: "Close",
		positions: "Positions",
		history: "Closed trades",
		empty: "No open position",
		board: "Practice board",
		reset: "Reset account",
		bad: "That amount does not fit the balance or the price"
	},
	me: {
		title: "Me",
		academy: "Academy",
		journal: "Journal",
		alerts: "Alerts",
		portfolio: "Manual portfolio",
		credits: "Credits & pay",
		referral: "Invite friends",
		settings: "Settings",
		track: "Signal record",
		legal: "Terms & privacy",
		admin: "Review requests",
		phone: "Phone",
		profile: "Profile",
		plans: "Membership",
		badges: "Badges"
	},
	plans: {
		title: "Membership",
		note: "You do not approve your own level or credits. The request waits for an admin. This is not a real card charge.",
		current: "Current plan",
		choose: "Request",
		sent: "Request saved. It waits for an admin.",
		free: "Free",
		plus: "Plus",
		pro: "Pro",
		freeBody: "Four symbols, one analysis a day, starter lessons.",
		plusBody: "Every symbol, commodities, league, journal, and alerts.",
		proBody: "Deep analysis, portfolio, and a larger daily allowance.",
		locked: "Opens with a higher membership"
	},
	profilePage: {
		title: "Profile",
		missing: "No number saved yet",
		saved: "Profile saved",
		hint: "A profile only needs the number saved. No text-message check.",
		save: "Save profile"
	},
	badges: {
		"first-analysis": "First analysis",
		"streak-3": "Three-day streak",
		"first-lesson": "First lesson",
		scholar: "Five lessons",
		"first-practice": "First practice",
		graduate: "All lessons"
	},
	academy: {
		title: "Academy",
		min: "min",
		pass: "Passed",
		fail: "Read it once more",
		submit: "Submit",
		score: "Score"
	},
	journal: {
		title: "Journal & mistake radar",
		ph: "Why you entered, the invalidation, how you felt…",
		add: "Save note",
		empty: "No notes yet",
		overtrade: "A lot of entries today. Practice volume is not a reward.",
		revenge: "Three losses in a row. Trying to win it back is usually the next loss.",
		risk: "Today's loss is past about five percent of the account.",
		calm: "No dangerous pattern in the recent trades."
	},
	alerts: {
		title: "Price alerts",
		empty: "No alerts",
		hit: "Alert hit"
	},
	trackPage: {
		title: "Track record",
		open: "Open",
		wait: "Wait",
		loss: "Loss",
		win: "Win",
		empty: "No locked analysis yet"
	},
	settings: {
		title: "Settings",
		lang: "Language",
		theme: "Theme",
		dark: "Dark",
		light: "Light",
		latin: "Latin digits for money",
		memory: "Yar's memory",
		memoryPh: "Something Yar should remember",
		forget: "Remove",
		export: "Export data",
		reset: "Erase data on this device",
		recheck: "Recheck the channel",
		about: "Cryptoyar never sends a live order and never asks for a withdrawal key."
	},
	referral: {
		title: "Invite",
		body: "This is your code. The sample code YAR5 only files a five-credit request. It does not land until an admin approves.",
		apply: "Apply code",
		copy: "Copy code",
		copied: "Copied",
		bad: "That code was not accepted",
		ok: "Invite request saved. It waits for an admin."
	},
	creditsPage: {
		title: "Credits",
		balance: "Balance",
		stars: "Pay with Stars",
		card: "Card transfer",
		usdt: "USDT TRC20",
		webOnly: "The card and the USDT address are samples. Nothing here is a real bank charge.",
		preview: "You send a receipt and the request stays pending. Credits are added only after an admin approves.",
		cardNo: "Sample card",
		track: "Tracking code",
		upload: "Send receipt",
		pending: "In review",
		paid: "Paid",
		rejected: "Rejected",
		last4: "Last 4 digits",
		tx: "Transaction id",
		ledger: "Credit ledger",
		reasons: {
			welcome: "Welcome gift",
			referral: "Invite",
			purchase: "Purchase",
			spend: "Spend",
			refund: "Refund",
			admin_adjust: "Adjustment",
			quest: "Lesson",
			season_prize: "Prize"
		}
	},
	products: {
		c10: "10 credits",
		c30: "30 credits + 3 gift",
		c100: "100 credits + 15 gift",
		pro: "Pro, 30 days"
	},
	portfolio: {
		title: "Manual portfolio",
		qty: "Quantity",
		cost: "Average cost, USDT",
		add: "Add",
		empty: "No manual holdings. This list is a note — it is not linked to an exchange.",
		value: "Value",
		pnl: "Versus cost"
	},
	legal: {
		title: "Terms & privacy",
		p2: "No live order is sent to any exchange. Private keys, seed phrases, and withdrawal access are never requested.",
		p3: "The phone is saved without a text-message check, and only as a hash on this device. You can export the data or erase all of it.",
		p4: "The track record shows calls locked against a live price.",
		p5: "Membership and credit requests stay off the account until an admin approves them. A user cannot confirm their own level or credits."
	},
	admin: {
		title: "Review requests",
		empty: "No pending request",
		accept: "Approve",
		reject: "Reject",
		unlocked: "Admin review is open",
		need: "This opens only after five taps in a row on the brand mark.",
		hint: "Until you approve, that user's level and credits do not change."
	},
	emptyChart: "No candles to draw"
};
function useI18n() {
	const { state } = useApp();
	return {
		t: state.locale === "en" ? en : fa,
		locale: state.locale,
		latin: state.latinDigits,
		theme: state.theme
	};
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	const styles = {
		primary: "bg-gold text-ink font-bold shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--gold)_80%,transparent)] hover:bg-gold-2 active:scale-[0.98]",
		ghost: "bg-transparent text-fg ring-1 ring-inset ring-[var(--border-strong)] hover:bg-surface",
		surface: "bg-surface-2 text-fg ring-1 ring-inset ring-[var(--border)] hover:bg-surface-3",
		danger: "bg-sell/12 text-sell ring-1 ring-inset ring-sell/25 hover:bg-sell/20"
	}[variant];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--r-md)] px-5 text-[0.9375rem] font-semibold transition-[transform,background-color] duration-200 disabled:cursor-not-allowed disabled:opacity-45", styles, className),
		...props
	});
}
function Card({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("glass-card p-4 md:p-5", className),
		children
	});
}
function PageHead({ title, extra }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-5 flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "min-w-0 flex-1 text-2xl font-extrabold tracking-tight",
			children: title
		}), extra]
	});
}
function biasText(bias) {
	return bias === "BUY" ? "text-buy" : bias === "SELL" ? "text-sell" : "text-wait";
}
function BiasWord({ bias }) {
	const { t } = useI18n();
	const label = bias === "BUY" ? t.buy : bias === "SELL" ? t.sell : t.wait;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("text-sm font-semibold", biasText(bias)),
		children: label
	});
}
function Ring({ value }) {
	const r = 16;
	const c = 2 * Math.PI * r;
	const off = c * (1 - Math.max(0, Math.min(100, value)) / 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "44",
		height: "44",
		viewBox: "0 0 44 44",
		className: "shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "22",
				cy: "22",
				r,
				stroke: "var(--border)",
				strokeWidth: "4",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "22",
				cy: "22",
				r,
				stroke: "var(--gold)",
				strokeWidth: "4",
				fill: "none",
				strokeDasharray: c,
				strokeDashoffset: off,
				strokeLinecap: "round",
				transform: "rotate(-90 22 22)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "22",
				y: "26",
				textAnchor: "middle",
				fontSize: "11",
				fill: "var(--fg)",
				className: "num",
				children: Math.round(value)
			})
		]
	});
}
function SignalCard({ symbol, bias, confidence, entry, stop, targets, note, invalidation }) {
	const { t, locale, latin } = useI18n();
	const levels = tradeLevels({
		bias,
		entry,
		stop,
		targets
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "glass-card p-4 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "num text-lg font-bold",
							children: symbol
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("rounded-full px-2.5 py-0.5 text-xs font-bold", bias === "BUY" ? "bg-buy/15 text-buy" : bias === "SELL" ? "bg-sell/15 text-sell" : "bg-wait/15 text-wait"),
							children: bias === "BUY" ? t.buy : bias === "SELL" ? t.sell : t.wait
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm leading-relaxed text-muted",
						children: note
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ring, { value: confidence })]
			}),
			bias === "WAIT" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-[var(--r-md)] bg-wait/10 p-3 ring-1 ring-inset ring-wait/25",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-sm font-bold text-wait",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSignalWait, { className: "size-5" }), locale === "en" ? WAIT_NOTE_EN : WAIT_NOTE_FA]
				}), invalidation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1.5 text-sm leading-6 text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: locale === "en" ? "Watch for: " : "چه چیزی را زیر نظر بگیری: "
					}), invalidation]
				}) : null]
			}) : levels ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-3 grid grid-cols-3 gap-2 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: t.entry
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num font-semibold",
						children: formatPx(levels.entry, locale, latin)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: t.stop
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num font-semibold text-sell",
						children: formatPx(levels.stop, locale, latin)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: t.targets
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "num font-semibold text-buy",
						children: levels.targets.map((n) => formatPx(n, locale, latin)).join(" · ")
					})] })
				]
			}) : null,
			invalidation && bias !== "WAIT" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg",
				children: invalidation
			}) : null
		]
	});
}
function CreditPill({ value }) {
	const { latin, locale, t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex min-h-10 items-center gap-1.5 rounded-full bg-surface px-3.5 text-sm font-bold text-fg ring-1 ring-inset ring-[var(--border-strong)] transition-colors hover:bg-surface-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCredits, { className: "size-[18px] text-gold" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "num",
				children: formatNumber(value, locale, latin, 0)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: t.credits
			})
		]
	});
}
function EmptyState({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-card flex flex-col items-center px-6 py-12 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "icon-chip mb-4 size-14",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSparkles, { className: "size-7" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg font-bold",
				children: title
			}),
			body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-xs text-sm text-muted",
				children: body
			}) : null
		]
	});
}
function Skeleton({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("animate-pulse rounded-[var(--r-lg)] bg-surface-2", className) });
}
function ChoiceRow({ value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children: options.map((op) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(op.id),
			"aria-pressed": value === op.id,
			className: cn("min-h-11 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors", value === op.id ? "bg-gold-soft text-fg ring-gold/60" : "text-muted ring-[var(--border)] hover:text-fg"),
			children: op.label
		}, op.id))
	});
}
function ProviderLogo({ id }) {
	const key = id.toLowerCase();
	if (key.includes("google")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "size-5",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285F4",
				d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34A853",
				d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FBBC05",
				d: "M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#EA4335",
				d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 12 1 11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
			})
		]
	});
	if (key === "x" || key.includes("twitter")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "size-[18px]",
		"aria-hidden": "true",
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.18h1.7L7.4 4.73H5.58z" })
	});
	return null;
}
var PERKS = [
	{
		icon: IconAnalysis,
		text: "تحلیل روزانه یار، کوتاه و صادق"
	},
	{
		icon: IconTrophy,
		text: "لیگ معامله کاغذی برای تمرین"
	},
	{
		icon: IconShieldCheck,
		text: "کارنامه شفاف سیگنال‌ها"
	}
];
function AuthPanel() {
	const [mode, setMode] = (0, import_react.useState)("up");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function onSubmit(e) {
		e.preventDefault();
		setBusy(true);
		setError(null);
		const result = mode === "up" ? await authClient.signUp.email({
			email: email.trim(),
			password,
			name: name.trim() || email.split("@")[0] || "Trader",
			callbackURL: "/"
		}) : await authClient.signIn.email({
			email: email.trim(),
			password,
			callbackURL: "/"
		});
		setBusy(false);
		if (result.error) setError(result.error.message || "ورود انجام نشد");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-dvh lg:grid-cols-[1.05fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative hidden overflow-hidden border-e border-[var(--hair)] p-12 lg:flex lg:flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute -top-40 -end-40 size-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--gold)_22%,transparent),transparent_65%)]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/brand/lockup-h.jpg",
					alt: "کریپتویار",
					className: "relative h-10 w-auto self-start rounded-md"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-auto max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-4xl font-extrabold leading-tight",
							children: [
								"یار همیشگی تو",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold",
									children: "در بازار کریپتو"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg leading-8 text-muted",
							children: "یک مینی‌اپ همه‌کاره برای فعالیت درست در کریپتو؛ با آرامش، با عدد، بدون هیجان."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 flex flex-col gap-3",
							children: PERKS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 text-base",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "icon-chip",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "size-5" })
								}), p.text]
							}, p.text))
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto flex w-full max-w-[28rem] flex-col justify-center gap-7 px-6 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-6 grid size-16 place-items-center rounded-[var(--r-lg)] bg-surface ring-1 ring-[var(--border-strong)] lg:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { className: "h-10 w-10" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display",
						children: mode === "up" ? "ساخت حساب کریپتویار" : "ورود به کریپتویار"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-base leading-7 text-muted",
						children: "با گوگل، ایکس یا ایمیل وارد شو. هرچه بسازی روی همین حساب می‌ماند."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col gap-3",
					children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "surface",
						className: "h-13 justify-center gap-3 bg-surface",
						onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProviderLogo, { id: provider.label }),
							"ادامه با ",
							provider.label
						]
					}, provider.providerId))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "divider-text",
					role: "separator",
					children: "یا با ایمیل"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex flex-col gap-4",
					onSubmit: (e) => void onSubmit(e),
					noValidate: false,
					children: [
						mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold",
								children: "نام"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "مثلاً سروش",
								autoComplete: "name",
								className: "field"
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold",
								children: "ایمیل"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								required: true,
								value: email,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "email@domain.com",
								autoComplete: "email",
								dir: "ltr",
								className: "field text-left"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center justify-between text-sm font-semibold",
								children: ["رمز عبور", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-normal text-muted",
									children: "حداقل ۸ حرف"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPw ? "text" : "password",
									required: true,
									minLength: 8,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									autoComplete: mode === "up" ? "new-password" : "current-password",
									dir: "ltr",
									className: "field pe-4 ps-16 text-left"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowPw((v) => !v),
									className: "absolute inset-y-1 start-1 rounded-[10px] px-3 text-xs font-semibold text-muted hover:text-fg",
									"aria-pressed": showPw,
									children: showPw ? "پنهان" : "نمایش"
								})]
							})]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-[var(--r-md)] bg-sell/10 px-4 py-3 text-sm text-sell ring-1 ring-sell/25",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							className: "mt-1 h-13 text-base",
							children: busy ? "…" : mode === "up" ? "ساخت حساب" : "ورود"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-center text-sm text-muted",
					children: [
						mode === "up" ? "قبلاً حساب ساخته‌ای؟" : "حساب نداری؟",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "font-bold text-gold underline-offset-4 hover:underline",
							onClick: () => setMode(mode === "up" ? "in" : "up"),
							children: mode === "up" ? "وارد شو" : "حساب تازه بساز"
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { formatSignedPct as $, IconMarket as A, IconTrophy as B, IconDiamond as C, IconGift as D, IconFileText as E, IconSettings as F, SignalCard as G, IconWallet as H, IconShare as I, cn as J, Skeleton as K, IconShieldCheck as L, IconReferral as M, IconScale as N, IconHome as O, IconSearch as P, formatPx as Q, IconSparkles as R, IconCredits as S, IconExternalLink as T, LESSONS as U, IconUsers as V, PageHead as W, formatIrt as X, formatCompact as Y, formatNumber as Z, IconChevronLeft as _, Button as a, tehranDay as at, IconClose as b, CreditPill as c, IconBell as d, formatUsdt as et, IconCalculator as f, IconCheckCircle as g, IconCheck as h, BrandMark as i, priceToMicro as it, IconProfile as j, IconLock as k, EmptyState as l, IconChartUp as m, AuthPanel as n, isPro as nt, Card as o, useApp as ot, IconChartDown as p, analysisQuote as q, BiasWord as r, previousTehranDay as rt, ChoiceRow as s, useI18n as st, AppStore as t, formatWhen as tt, IconAnalysis as u, IconChevronRight as v, IconEducation as w, IconCopy as x, IconClock as y, IconStar as z };
