# Decisions

- Brand colors follow the attached gold monogram on navy, not the purple gradient in the written spec. Flat gold reads closer to the logo.
- The app is independent of any Telegram channel or bot. It opens straight into the super-app. A phone number is saved on the profile with no SMS check.
- Preview identity is on-device. Card and USDT receipts stay in review. Stars only add practice credits and are not a Telegram charge.
- Prices, stops, and targets are computed in code. The model may only explain them, and a reply that invents a price is dropped.
- A signal is locked into the track record only when the candle source is live. Delayed synthetic candles stay visible but are not graded.
- Card and TRC20 checkout stay hidden when Telegram initData is present.
- Market calls go through the app server, with a delayed seed if Binance or Nobitex is unreachable.
- Nobitex often times out from this host, so the toman rate stays blank instead of a made-up number. Spot gold comes from gold-api, with COMEX futures as backup.
