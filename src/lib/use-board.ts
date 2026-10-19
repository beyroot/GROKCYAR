import { useQuery } from "@tanstack/react-query";
import { getCandles, getMarketBoard } from "@/lib/api.functions";

export function useBoard() {
  return useQuery({
    queryKey: ["board"],
    queryFn: () => getMarketBoard(),
    refetchInterval: 20_000,
  });
}

export function useCandles(symbol: string, interval: "15m" | "1h" | "4h" | "1d") {
  return useQuery({
    queryKey: ["candles", symbol, interval],
    queryFn: () => getCandles({ data: { symbol, interval } }),
    enabled: Boolean(symbol),
  });
}
