import { createContext, useContext, type ReactNode } from "react";

export type TabName = "home" | "market" | "yar" | "league" | "me";

export type View =
  | { name: TabName }
  | { name: "symbol"; symbol: string }
  | { name: "academy" }
  | { name: "lesson"; id: string }
  | { name: "credits" }
  | { name: "alerts" }
  | { name: "journal" }
  | { name: "track" }
  | { name: "settings" }
  | { name: "referral" }
  | { name: "portfolio" }
  | { name: "plans" }
  | { name: "profile" }
  | { name: "legal" }
  | { name: "admin" }
  | { name: "hunt" }
  | { name: "whatif" }
  | { name: "wheel" };

type NavValue = {
  view: View;
  canPop: boolean;
  push: (view: View) => void;
  pop: () => void;
  tab: (name: TabName) => void;
  openGates: () => void;
};

const NavCtx = createContext<NavValue | null>(null);

export function NavProvider({ value, children }: { value: NavValue; children: ReactNode }) {
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>;
}

export function useNav() {
  const ctx = useContext(NavCtx);
  if (!ctx) throw new Error("nav");
  return ctx;
}
