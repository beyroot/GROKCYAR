export type Lesson = {
  id: string;
  minutes: number;
  title: { fa: string; en: string };
  body: { fa: string[]; en: string[] };
  quiz: {
    q: { fa: string; en: string };
    choices: { fa: string; en: string }[];
    answer: number;
  }[];
};

export const LESSONS: Lesson[] = [
  {
    id: "what",
    minutes: 4,
    title: { fa: "کریپتو دقیقاً چیست", en: "What crypto actually is" },
    body: {
      fa: [
        "کریپتو یک دفتر حساب مشترک است که بدون بانک مرکزی بین آدم‌ها جابه‌جا می‌شود. قیمتش را عرضه، تقاضا و روایت بازار می‌سازد، نه قول یک شرکت.",
        "خرید یک کوین یعنی مالکیت همان واحد روی شبکه، به شرطی که کلیدش دست خودت یا یک صرافی باشد. اگر کلید را نداری، در واقع به صرافی بدهکاری.",
      ],
      en: [
        "Crypto is a shared ledger that moves value without a central bank. Price comes from supply, demand, and the story the market is telling.",
        "Owning a coin means you control that unit, or a custodian does. If you don't hold the keys, you have a claim on an exchange.",
      ],
    },
    quiz: [
      {
        q: { fa: "قیمت بیت‌کوین را چه چیزی تعیین می‌کند؟", en: "What sets the bitcoin price?" },
        choices: [
          { fa: "قول سود یک کانال", en: "A channel's profit promise" },
          { fa: "عرضه و تقاضای بازار", en: "Market supply and demand" },
          { fa: "یک نرخ رسمی ثابت", en: "A fixed official rate" },
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "exchanges",
    minutes: 5,
    title: { fa: "صرافی و چیزی که هرگز نباید بدهی", en: "Exchanges, and what you never share" },
    body: {
      fa: [
        "نوبیتکس، والکس، بیت‌پین و بقیه فقط ویترین خرید و فروش‌اند. برای شروع، احراز هویت و انتقال از حساب خودت کافی است.",
        "عبارت بازیابی (Seed) و رمز برداشت را هیچ‌کس حق ندارد بخواهد؛ نه پشتیبانی، نه «یار»، نه یک ادمین تلگرام. اگر کسی خواست، کلاهبرداری است.",
      ],
      en: [
        "Local exchanges are just venues. Start with your own verified account and transfers you initiate.",
        "Nobody legitimate asks for your seed phrase or withdrawal password — not support, not Yar, not a Telegram admin.",
      ],
    },
    quiz: [
      {
        q: { fa: "پشتیبانی واقعی چه چیزی نمی‌خواهد؟", en: "What will real support never ask for?" },
        choices: [
          { fa: "عبارت بازیابی کیف پول", en: "Your wallet seed phrase" },
          { fa: "شماره سفارش", en: "An order id" },
          { fa: "اسکرین‌شات واریز از خودت", en: "Your own deposit screenshot" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "spot",
    minutes: 5,
    title: { fa: "اسپات، فیوچرز، هولد", en: "Spot, futures, holding" },
    body: {
      fa: [
        "اسپات یعنی خود دارایی را می‌خری. اگر قیمت نصف شود، هنوز همان کوین را داری و لیکویید نمی‌شوی.",
        "فیوچرز قرض گرفتن برای بزرگ کردن سود و ضرر است. حرکت کوچک خلاف جهت می‌تواند کل وجه تضمین را صفر کند. هولد افق بلند است و به مسیر روزانه کاری ندارد.",
      ],
      en: [
        "Spot means you own the asset. A 50% drop hurts, but you are not liquidated.",
        "Futures borrow size. A small move against you can wipe the margin. Holding ignores the intraday noise on purpose.",
      ],
    },
    quiz: [
      {
        q: { fa: "در اسپات، لیکویید شدن یعنی چه؟", en: "In spot, what is liquidation?" },
        choices: [
          { fa: "در اسپات ساده رخ نمی‌دهد", en: "It doesn't happen in plain spot" },
          { fa: "هر روز ساعت ۱۲", en: "Every day at noon" },
          { fa: "فقط وقتی سود می‌کنی", en: "Only when you are in profit" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "orders",
    minutes: 4,
    title: { fa: "انواع سفارش", en: "Order types" },
    body: {
      fa: [
        "سفارش بازار همان قیمت لحظه را می‌گیرد و برای وقتی است که سرعت از چند دهم درصد مهم‌تر است.",
        "سفارش محدود قیمت تو را حفظ می‌کند ولی شاید پر نشود. حد ضرر از قبل مشخص می‌کند کجا اشتباه را می‌پذیری.",
      ],
      en: [
        "A market order takes the price that is there. Use it when speed matters more than a few tenths of a percent.",
        "A limit keeps your price and may not fill. A stop decides in advance where you admit you were wrong.",
      ],
    },
    quiz: [
      {
        q: { fa: "سفارش محدود چه ویژگی‌ای دارد؟", en: "What is true of a limit order?" },
        choices: [
          { fa: "ممکن است پر نشود", en: "It might not fill" },
          { fa: "همیشه بدتر از بازار پر می‌شود", en: "It always fills worse than market" },
          { fa: "اهرم را بالا می‌برد", en: "It increases leverage" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "risk",
    minutes: 6,
    title: { fa: "اندازه پوزیشن", en: "Position size" },
    body: {
      fa: [
        "قبل از ورود بپرس: اگر حد ضرر بخورد، چند درصد کل حساب از بین می‌رود؟ خیلی‌ها این عدد را زیر یک تا دو درصد نگه می‌دارند.",
        "فرمول ساده: مقدار ورود = (سرمایه × درصد ریسک) ÷ فاصله تا حد ضرر. اگر فاصله جا نمی‌شود، معامله را کوچک کن یا بی‌خیال شو.",
      ],
      en: [
        "Before you enter, ask what percent of the account dies if the stop is hit. Many people cap that near one or two percent.",
        "Size = (capital × risk percent) ÷ distance to the stop. If the distance doesn't fit, trade smaller or skip it.",
      ],
    },
    quiz: [
      {
        q: { fa: "اگر حد ضرر دور باشد چه باید کرد؟", en: "If the stop is far away, you should…" },
        choices: [
          { fa: "حجم را کوچک‌تر کرد", en: "Make the size smaller" },
          { fa: "اهرم را زیاد کرد", en: "Add leverage" },
          { fa: "حد ضرر را پاک کرد", en: "Delete the stop" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "invalidation",
    minutes: 4,
    title: { fa: "شرط ابطال", en: "Invalidation" },
    body: {
      fa: [
        "هر ایده باید یک جمله داشته باشد: «اگر این اتفاق بیفتد، اشتباه کرده‌ام.» این جمله همان شرط ابطال است.",
        "یار هم همین را کنار هر تحلیل می‌گذارد. بدون شرط ابطال، تحلیل فقط یک آرزوست.",
      ],
      en: [
        "Every idea needs one sentence: if this happens, I am wrong. That sentence is the invalidation.",
        "Yar prints one next to every analysis. Without it, the call is just a wish.",
      ],
    },
    quiz: [
      {
        q: { fa: "شرط ابطال برای چیست؟", en: "What is an invalidation for?" },
        choices: [
          { fa: "مشخص کردن نقطه‌ای که ایده می‌میرد", en: "Marking where the idea dies" },
          { fa: "تضمین سود", en: "Guaranteeing profit" },
          { fa: "حذف کارمزد", en: "Removing fees" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "candles",
    minutes: 5,
    title: { fa: "خواندن کندل", en: "Reading a candle" },
    body: {
      fa: [
        "بدنهٔ کندل فاصلهٔ قیمت باز شدن تا بسته شدن است. سایه جاهایی را نشان می‌دهد که قیمت تا آن‌جا رفته ولی نتوانسته آن‌جا بماند.",
        "یک کندل سبز به‌تنهایی دلیل خرید نیست. محل کندل نسبت به چند کندل قبلی مهم‌تر از رنگش است.",
      ],
      en: [
        "The body is the open-to-close distance. Wicks show where price traveled and was rejected.",
        "One green candle is not a reason to buy. Where it sits versus recent candles matters more than the color.",
      ],
    },
    quiz: [
      {
        q: { fa: "سایهٔ بالایی بلند یعنی چه؟", en: "A long upper wick means…" },
        choices: [
          { fa: "قیمت بالا رفته و پس زده شده", en: "Price went up and was rejected" },
          { fa: "حتماً فردا رشد می‌کند", en: "Tomorrow must rally" },
          { fa: "حجم صفر است", en: "Volume is zero" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "indicators",
    minutes: 5,
    title: { fa: "میانگین و RSI", en: "Averages and RSI" },
    body: {
      fa: [
        "میانگین متحرک فقط قیمت را صاف می‌کند تا جهت اخیر دیده شود. خودش آینده را نمی‌داند.",
        "RSI شدت حرکت اخیر را بین صفر و صد نشان می‌دهد. عدد بالا یعنی خریداران تند رفته‌اند، نه اینکه حتماً باید فروخت.",
      ],
      en: [
        "A moving average only smooths price so the recent direction is easier to see. It does not know the future.",
        "RSI scores the speed of the recent move from 0 to 100. A high number means buyers got ahead of themselves, not that you must sell.",
      ],
    },
    quiz: [
      {
        q: { fa: "RSI ۷۵ به‌تنهایی یعنی…", en: "RSI at 75 by itself means…" },
        choices: [
          { fa: "حرکت اخیر تند بوده", en: "The recent move was fast" },
          { fa: "سود تضمینی فروش", en: "A guaranteed short" },
          { fa: "قطع شدن اینترنت", en: "The feed is down" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "leverage",
    minutes: 4,
    title: { fa: "اهرم چه کار می‌کند", en: "What leverage does" },
    body: {
      fa: [
        "اهرم سود و ضرر را با هم بزرگ می‌کند. اهرم ۱۰ یعنی یک حرکت ۱٪ خلاف تو، حدود ۱۰٪ وجه تضمین را می‌خورد.",
        "کریپتویار اهرم بالا را تشویق نمی‌کند و سفارشی هم برای تو به صرافی نمی‌فرستد. اگر اهرم را نمی‌فهمی، از اسپات جلوتر نرو.",
      ],
      en: [
        "Leverage scales gains and losses together. At 10x, a 1% move against you takes about 10% of the margin.",
        "Cryptoyar will not push high leverage, and it never sends an order for you. If you don't understand leverage, stay on spot.",
      ],
    },
    quiz: [
      {
        q: { fa: "اهرم ۱۰ با حرکت ۱٪ خلاف پوزیشن…", en: "At 10x, a 1% adverse move…" },
        choices: [
          { fa: "حدود ۱۰٪ مارجین را کم می‌کند", en: "Costs about 10% of margin" },
          { fa: "هیچ اثری ندارد", en: "Does nothing" },
          { fa: "فقط سود را زیاد می‌کند", en: "Only increases profit" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "mind",
    minutes: 5,
    title: { fa: "روان معامله", en: "The mind in a trade" },
    body: {
      fa: [
        "بعد از ضرر، مغز دنبال «جبران سریع» می‌رود. این همان ترید انتقامی است و معمولاً ضرر دوم را بزرگ‌تر می‌کند.",
        "قانون ساده: بعد از دو ضرر پشت‌سرهم، همان روز معامله جدید باز نکن. یار در ژورنال این الگو را بهت نشان می‌دهد.",
      ],
      en: [
        "After a loss the brain wants it back immediately. That revenge trade usually makes the second loss bigger.",
        "Simple rule: after two losses in a row, don't open a new trade the same day. Yar will flag the pattern in the journal.",
      ],
    },
    quiz: [
      {
        q: { fa: "ترید انتقامی کدام است؟", en: "Which one is a revenge trade?" },
        choices: [
          { fa: "ورود فوری برای پس‌گرفتن ضرر", en: "Jumping back in to win the loss back" },
          { fa: "نوشتن دلیل ورود در ژورنال", en: "Writing the reason in a journal" },
          { fa: "کوچک کردن حجم", en: "Cutting size" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "journal",
    minutes: 4,
    title: { fa: "ژورنال به چه درد می‌خورد", en: "Why a journal exists" },
    body: {
      fa: [
        "حافظه معامله‌گر گزینشی است؛ بردها را روشن‌تر از باخت‌ها یادش می‌ماند. ژورنال این خطای دید را کم می‌کند.",
        "برای هر ورود سه چیز بنویس: دلیل، شرط ابطال، و حس بدنت. حس عجله معمولاً از خود چارت مهم‌تر است.",
      ],
      en: [
        "Traders remember wins more clearly than losses. A journal cuts that bias.",
        "For each entry write three things: the reason, the invalidation, and how your body felt. Rush is often the louder signal.",
      ],
    },
    quiz: [
      {
        q: { fa: "کدام مورد ارزش نوشتن دارد؟", en: "Which is worth writing down?" },
        choices: [
          { fa: "شرط ابطال قبل از ورود", en: "The invalidation before entry" },
          { fa: "پیش‌بینی قطعی فردا", en: "A certain forecast for tomorrow" },
          { fa: "کلید خصوصی", en: "Your private key" },
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "scams",
    minutes: 5,
    title: { fa: "سیگنال‌فروشی و کلاه", en: "Signal sellers and scams" },
    body: {
      fa: [
        "کانالی که وین‌ریت ۱۰۰٪ نشان می‌دهد یا ضررهایش را پاک می‌کند، قابل حسابرسی نیست. کارنامه کریپتویار را برای همین قفل کردیم تا خودمان هم نمره بگیریم.",
        "لینک کیف‌پول ناشناس، ایردراپ فوری، و «سود روزانه ثابت» سه الگوی تکراری کلاهبرداری فارسی‌اند. سود ثابت در بازار پرنوسان وجود ندارد.",
      ],
      en: [
        "A channel showing a 100% win rate, or deleting losers, cannot be audited. Cryptoyar locks its own calls so we get graded too.",
        "Random wallet links, instant airdrops, and 'fixed daily profit' are the repeating local scams. Fixed profit does not exist in a wild market.",
      ],
    },
    quiz: [
      {
        q: { fa: "کدام ادعا را باید رد کنی؟", en: "Which claim should you reject?" },
        choices: [
          { fa: "سود روزانه ثابت و بدون ریسک", en: "Fixed daily profit with no risk" },
          { fa: "این یک تحلیل است نه توصیه", en: "This is analysis, not advice" },
          { fa: "حد ضرر ممکن است بخورد", en: "The stop can be hit" },
        ],
        answer: 0,
      },
    ],
  },
];
