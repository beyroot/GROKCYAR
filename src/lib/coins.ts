/** Coin marks from CoinCap. Prices still come from the market server. */
const ICON = "https://assets.coincap.io/assets/icons";

export type CoinMeta = {
  symbol: string;
  name: string;
  nameFa: string;
  icon: string;
};

function coin(symbol: string, name: string, nameFa: string): CoinMeta {
  return { symbol, name, nameFa, icon: `${ICON}/${symbol.toLowerCase()}@2x.png` };
}

export const COINS: Record<string, CoinMeta> = {
  BTC: coin("BTC", "Bitcoin", "بیت‌کوین"),
  ETH: coin("ETH", "Ethereum", "اتریوم"),
  SOL: coin("SOL", "Solana", "سولانا"),
  BNB: coin("BNB", "BNB", "بی‌ان‌بی"),
  XRP: coin("XRP", "XRP", "ریپل"),
  TON: coin("TON", "Toncoin", "تون"),
  DOGE: coin("DOGE", "Dogecoin", "دوج"),
  ADA: coin("ADA", "Cardano", "کاردانو"),
  AVAX: coin("AVAX", "Avalanche", "آوالانچ"),
  TRX: coin("TRX", "TRON", "ترون"),
  LTC: coin("LTC", "Litecoin", "لایت‌کوین"),
  LINK: coin("LINK", "Chainlink", "چین‌لینک"),
  DOT: coin("DOT", "Polkadot", "پولکادات"),
  ATOM: coin("ATOM", "Cosmos", "کازماس"),
  UNI: coin("UNI", "Uniswap", "یونی‌سواپ"),
  NEAR: coin("NEAR", "NEAR", "نیر"),
  APT: coin("APT", "Aptos", "آپتوس"),
  SUI: coin("SUI", "Sui", "سوی"),
  ARB: coin("ARB", "Arbitrum", "آربیتروم"),
  OP: coin("OP", "Optimism", "آپتیمیزم"),
  FIL: coin("FIL", "Filecoin", "فایل‌کوین"),
  SHIB: coin("SHIB", "Shiba Inu", "شیبا"),
  POL: coin("POL", "Polygon", "پالیگان"),
};

export function coinOf(symbol: string): CoinMeta {
  return COINS[symbol] ?? { symbol, name: symbol, nameFa: symbol, icon: "" };
}
