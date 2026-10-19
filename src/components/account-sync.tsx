import { useEffect, useRef } from "react";
import { archiveAccount, loadAccount, type RemoteAccount } from "@/lib/account.functions";
import { loadHunt } from "@/lib/hunt.functions";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { useApp, type AnalysisRecord, type PayOrder, type Profile } from "@/lib/store";

function profileFrom(remote: RemoteAccount): Profile | null {
  if (!remote.experience || !remote.interest || !remote.risk || !remote.exchange) return null;
  if (remote.experience !== "new" && remote.experience !== "mid" && remote.experience !== "pro") return null;
  if (remote.interest !== "spot" && remote.interest !== "futures" && remote.interest !== "hold") return null;
  if (remote.risk !== "low" && remote.risk !== "mid" && remote.risk !== "high") return null;
  return {
    experience: remote.experience,
    interest: remote.interest,
    risk: remote.risk,
    exchange: remote.exchange,
  };
}

function analysesFrom(remote: RemoteAccount): AnalysisRecord[] {
  const rows: AnalysisRecord[] = [];
  for (const row of remote.analyses) {
    try {
      const parsed = JSON.parse(row.payload) as AnalysisRecord;
      if (parsed && parsed.id && parsed.symbol) rows.push(parsed);
    } catch {
      /* skip a bad archive row */
    }
  }
  return rows;
}

export function AccountSync() {
  const user = useCurrentUser();
  const { state, dispatch } = useApp();
  const userId = user?.id ?? null;
  const ready = useRef(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    if (!userId) return;
    let cancel = false;
    ready.current = false;
    void loadAccount()
      .then((remote) => {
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
            const order: PayOrder = {
              id: row.id,
              productId: row.productId,
              method: row.method as PayOrder["method"],
              status: row.status,
              credits: row.credits,
              tracking: row.tracking,
              note: row.note,
              at: row.at,
            };
            return [order];
          }),
          paper: {
            cashMicro: remote.paperCash,
            startMicro: remote.paperStart,
            positions: remote.positions,
            trades: remote.trades,
          },
        });
        ready.current = true;
        void loadHunt()
          .then((hunt) => {
            if (!cancel) dispatch({ type: "SET_HUNT", hunt });
          })
          .catch(() => undefined);
      })
      .catch(() => {
        ready.current = true;
        void loadHunt()
          .then((hunt) => {
            if (!cancel) dispatch({ type: "SET_HUNT", hunt });
          })
          .catch(() => undefined);
      });
    return () => {
      cancel = true;
    };
  }, [dispatch, userId]);

  useEffect(() => {
    if (!userId || !ready.current) return;
    const snapshot = stateRef.current;
    const timer = window.setTimeout(() => {
      const current = stateRef.current;
      if (current !== snapshot && current.credits === snapshot.credits) {
        /* a newer change will schedule itself */
      }
      void archiveAccount({
        data: {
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
            payload: JSON.stringify(row).slice(0, 4000),
          })),
          journal: current.journal.slice(0, 50),
          alerts: current.alerts,
          chat: current.chat.slice(-40),
          positions: current.paper.positions,
          trades: current.paper.trades.slice(0, 40),
          lessons: current.lessons,
          holdings: current.portfolio,
        },
      }).catch(() => undefined);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [state, userId]);

  return null;
}
