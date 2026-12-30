// English quiz bank for "etfs" (75 questions)
(function () {
  const DATA = [
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "What happens to your ETF shares if the fund provider (like BlackRock/iShares or Vanguard) or your brokerage bank goes bankrupt?",
      a: [
        "They are legally protected as segregated fund assets and remain your property",
        "They fall completely into the ordinary bankruptcy estate of the failed bank",
        "They are only protected up to the statutory €100,000 deposit guarantee",
        "They are automatically converted into government bonds by the insolvency administrator"
      ],
      explanation: "Segregated assets (Sondervermögen) stay strictly separate by law: even if BlackRock or your brokerage fails, creditors have zero claim on your ETF holdings.",
      exp: "Segregated assets (Sondervermögen) stay strictly separate by law: even if BlackRock or your brokerage fails, creditors have zero claim on your ETF holdings."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "Who founded the first index fund for individual investors in 1975 and is considered the father of passive investing?",
      a: [
        "John 'Jack' Bogle (founder of Vanguard)",
        "Warren Buffett (CEO of Berkshire Hathaway)",
        "Benjamin Graham (author of The Intelligent Investor)",
        "Peter Lynch (former manager of the Magellan Fund)"
      ],
      explanation: "Wall Street rivals mocked Bogle's first index fund in 1975 as 'un-American' and 'Bogle's Folly'—today passive ETFs save investors hundreds of billions.",
      exp: "Wall Street rivals mocked Bogle's first index fund in 1975 as 'un-American' and 'Bogle's Folly'—today passive ETFs save investors hundreds of billions."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "Why is 'Tracking Difference' (TD) often more important to ETF investors than the headline Total Expense Ratio (TER)?",
      a: [
        "It shows the real-world gap between ETF return and index return after all costs",
        "It states only the value-added tax charged by the custodian bank",
        "It measures the fund's daily trading volume on major stock exchanges",
        "It captures the theoretical maximum loss over the past three years"
      ],
      explanation: "Surprising reality: through securities lending and tax optimization, some ETFs actually beat their benchmark index—giving them a negative TD and effectively zero cost!",
      exp: "Surprising reality: through securities lending and tax optimization, some ETFs actually beat their benchmark index—giving them a negative TD and effectively zero cost!"
    },
    {
      cat: "etf_grundlagen",
      diff: "mid",
      q: "What distinguishes a 'physically replicating' ETF from a 'synthetic' (swap-based) ETF?",
      a: [
        "Physical ETFs buy the actual stocks, while synthetic ETFs use swap contracts",
        "Physical ETFs trade commodities, while synthetic ETFs trade only currencies",
        "Synthetic ETFs invest exclusively in state-issued crypto assets",
        "Physical funds store printed paper share certificates in their own vault"
      ],
      explanation: "Swap ETFs use exchange agreements with banks: for U.S. stocks, they often enjoy a tax edge in Europe because swaps avoid U.S. dividend withholding tax.",
      exp: "Swap ETFs use exchange agreements with banks: for U.S. stocks, they often enjoy a tax edge in Europe because swaps avoid U.S. dividend withholding tax."
    },
    {
      cat: "etf_grundlagen",
      diff: "mid",
      q: "How does the 'creation/redemption' process keep an ETF's market price aligned with the true value of its underlying stocks?",
      a: [
        "Market makers swap baskets of securities for ETF shares and use arbitrage",
        "Central banks prop up fund prices daily through targeted emergency purchases",
        "Fund managers manually adjust the share price in software after each trading day",
        "Shareholders vote on the fair market price at annual general meetings"
      ],
      explanation: "If an ETF trades above the value of its holdings, arbitrageurs create new shares and sell them—pushing the price straight back to fair net asset value.",
      exp: "If an ETF trades above the value of its holdings, arbitrageurs create new shares and sell them—pushing the price straight back to fair net asset value."
    },
    {
      cat: "etf_grundlagen",
      diff: "pro",
      q: "What strict cap does the European UCITS directive place on counterparty default risk in swap-based ETFs?",
      a: [
        "Maximum 10 percent of total fund assets",
        "Maximum 25 percent of total fund assets",
        "Maximum 50 percent of total fund assets",
        "There is no legal limit for this risk"
      ],
      explanation: "In practice, investors are often more than 100% collateralized: partner banks pledge high-quality government bonds inside the segregated fund.",
      exp: "In practice, investors are often more than 100% collateralized: partner banks pledge high-quality government bonds inside the segregated fund."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "What time of day should individual investors in Europe buy ETFs to pay the tightest spread (trading cost)?",
      a: [
        "In the afternoon between 3:30 and 5:30 PM CET while U.S. markets are open",
        "Early morning starting at 7:30 AM CET right before regular market open",
        "Late evening after 9:00 PM CET on smaller off-exchange venues",
        "On weekends through specialized over-the-counter intermediaries"
      ],
      explanation: "Timing is real money: once Wall Street opens at 3:30 PM CET, liquidity surges and the gap between buy and sell prices shrinks to a minimum.",
      exp: "Timing is real money: once Wall Street opens at 3:30 PM CET, liquidity surges and the gap between buy and sell prices shrinks to a minimum."
    },
    {
      cat: "etf_grundlagen",
      diff: "mid",
      q: "What is the difference between an 'accumulating' (Acc) and a 'distributing' (Dist) ETF?",
      a: [
        "Accumulating ETFs automatically reinvest dividends; distributing ones pay them out",
        "Accumulating ETFs buy only tech stocks; distributing ones focus on defensive utilities",
        "Accumulating ETFs charge double fees; distributing ones are permanently free",
        "Accumulating ETFs avoid U.S. markets; distributing ones cover every region"
      ],
      explanation: "Accumulating ETFs are compounding machines: dividends are instantly reinvested with zero extra order fees—ideal for long-term automated wealth building.",
      exp: "Accumulating ETFs are compounding machines: dividends are instantly reinvested with zero extra order fees—ideal for long-term automated wealth building."
    },
    {
      cat: "etf_grundlagen",
      diff: "pro",
      q: "Why should investors always place a 'limit' order when buying ETFs on an exchange instead of an unpriced market order?",
      a: [
        "A limit sets a maximum price cap and protects against unpleasant price surprises",
        "A limit guarantees instant execution on every single trading day",
        "A limit completely exempts the trade from statutory capital gains tax",
        "A limit automatically guarantees a minimum return in the first six months"
      ],
      explanation: "An unlimited market order accepts whatever price is quoted—during sudden turbulence, you risk buying far above the true value of the underlying shares.",
      exp: "An unlimited market order accepts whatever price is quoted—during sudden turbulence, you risk buying far above the true value of the underlying shares."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "What does the European quality seal 'UCITS' stand for in the name of many popular retail ETFs?",
      a: [
        "Undertakings for Collective Investment in Transferable Securities",
        "Universal Currency Investment and Trading System for Securities",
        "United Capital Index Trade Standard for European Investors",
        "Unilateral Collective Investment Tax Statute in Europe"
      ],
      explanation: "The UCITS label is Europe's gold standard for investor protection: it guarantees strict diversification, daily liquidity, and segregated assets.",
      exp: "The UCITS label is Europe's gold standard for investor protection: it guarantees strict diversification, daily liquidity, and segregated assets."
    },
    {
      cat: "etf_grundlagen",
      diff: "mid",
      q: "What does 'optimized sampling' mean when replicating huge global indices like the MSCI ACWI IMI?",
      a: [
        "The ETF buys only a representative selection of the most important and liquid stocks",
        "The fund manager buys exactly one share of every single listed corporation",
        "Stocks in the portfolio are randomly re-drawn every month",
        "The ETF tracks the index exclusively via gold and commodity futures"
      ],
      explanation: "Instead of expensively trading thousands of tiny micro-caps, the ETF buys around 2,000–3,000 core stocks—cutting transaction costs while matching returns almost identically.",
      exp: "Instead of expensively trading thousands of tiny micro-caps, the ETF buys around 2,000–3,000 core stocks—cutting transaction costs while matching returns almost identically."
    },
    {
      cat: "etf_grundlagen",
      diff: "pro",
      q: "What does the 'iNAV' (indicative Net Asset Value) show investors during live exchange trading hours?",
      a: [
        "The fair calculated value of one ETF share updated second by second",
        "The official closing price of all underlying stocks on the previous trading day",
        "The legally required minimum deposit for institutional investors",
        "The sum of all order fees the broker charged over the past year"
      ],
      explanation: "Checking iNAV before clicking 'Buy' quickly reveals whether the quoted exchange price is fair or if a market maker is charging a steep markup.",
      exp: "Checking iNAV before clicking 'Buy' quickly reveals whether the quoted exchange price is fair or if a market maker is charging a steep markup."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "What is the 'spread' when buying securities on an exchange?",
      a: [
        "The gap between the buy price (ask) and the sell price (bid)",
        "The annual percentage management fee of the fund provider",
        "The percentage gain of an index over a twelve-month horizon",
        "The discount direct banks give new customers on their first savings plan"
      ],
      explanation: "The spread is the unavoidable dealer margin: buying an ETF and immediately selling it loses exactly that gap—the more liquid the market, the tinier it is.",
      exp: "The spread is the unavoidable dealer margin: buying an ETF and immediately selling it loses exactly that gap—the more liquid the market, the tinier it is."
    },
    {
      cat: "etf_grundlagen",
      diff: "mid",
      q: "Why have European retail investors mostly been unable to buy popular U.S.-domiciled ETFs (like VOO or SPY) directly since 2018?",
      a: [
        "U.S. providers do not supply the EU-mandated PRIIPs Key Information Document (KID)",
        "The U.S. SEC bans Europeans from owning shares of American companies",
        "Buying securities directly in U.S. dollars is illegal for EU citizens",
        "U.S. funds are barred from holding tech stocks under EU environmental rules"
      ],
      explanation: "Pure EU bureaucracy: because U.S. fund issuers declined to publish a two-page EU fact sheet, European investors simply buy the UCITS twins domiciled in Ireland.",
      exp: "Pure EU bureaucracy: because U.S. fund issuers declined to publish a two-page EU fact sheet, European investors simply buy the UCITS twins domiciled in Ireland."
    },
    {
      cat: "etf_grundlagen",
      diff: "pro",
      q: "How can some physical ETFs generate extra income for investors through 'securities lending'?",
      a: [
        "They lend stocks to third parties for a fee plus collateral and share the revenue",
        "They secretly pledge client holdings at commercial banks for currency speculation",
        "They sell shareholder voting rights to interested government agencies",
        "They issue framed decorative certificates to museums for steep rental fees"
      ],
      explanation: "ETFs lend shares (e.g., to short sellers) in return for interest and high-grade government bonds as collateral—often pushing effective investor costs below zero.",
      exp: "ETFs lend shares (e.g., to short sellers) in return for interest and high-grade government bonds as collateral—often pushing effective investor costs below zero."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "What does the famous acronym 'ETF' actually stand for?",
      a: [
        "Exchange Traded Fund",
        "Electronic Transfer Facility",
        "European Trade Foundation",
        "Equity Trust Future"
      ],
      explanation: "People used to buy funds with hefty front-end loads at bank counters—ETFs made investing effortless because they trade on exchanges in seconds like ordinary stocks.",
      exp: "People used to buy funds with hefty front-end loads at bank counters—ETFs made investing effortless because they trade on exchanges in seconds like ordinary stocks."
    },
    {
      cat: "etf_grundlagen",
      diff: "mid",
      q: "What classic risk lurks in trendy sector and thematic ETFs (such as hydrogen, metaverse, or AI hypes)?",
      a: [
        "Often high fees, short-lived hype cycles, and historically weaker long-term returns",
        "A legal requirement to liquidate all shares after exactly 24 months",
        "Complete withholding of all dividend payments by the fund provider",
        "Unlimited margin-call liability for retail investors during crashes"
      ],
      explanation: "Trend chasers usually buy in once valuations are already peaking—broadly diversified global portfolios outperform hype themes over time almost without exception.",
      exp: "Trend chasers usually buy in once valuations are already peaking—broadly diversified global portfolios outperform hype themes over time almost without exception."
    },
    {
      cat: "etf_grundlagen",
      diff: "pro",
      q: "What does 'full replication' mean for an equity ETF?",
      a: [
        "The fund literally buys every index stock in its exact specified weighting",
        "The portfolio is mirrored daily across two separate servers",
        "Every investor buy order is automatically doubled in the market",
        "The index is replicated entirely using futures and swap contracts"
      ],
      explanation: "For indices like the DAX 40 or S&P 500, the ETF buys every single underlying stock—while giant global indices with thousands of stocks use sampling.",
      exp: "For indices like the DAX 40 or S&P 500, the ETF buys every single underlying stock—while giant global indices with thousands of stocks use sampling."
    },
    {
      cat: "etf_grundlagen",
      diff: "easy",
      q: "What is the biggest psychological advantage of a monthly ETF savings plan at a direct broker?",
      a: [
        "It automates wealth building steadily and shields you from emotional mistakes",
        "It guarantees a government-subsidized fixed minimum interest rate",
        "It lets you borrow shares interest-free for short-term speculation",
        "It automatically doubles statutory deposit insurance on the cash account"
      ],
      explanation: "A savings plan is the ultimate discipline tool: you invest on autopilot every month, whether markets are soaring or crash headlines dominate the news.",
      exp: "A savings plan is the ultimate discipline tool: you invest on autopilot every month, whether markets are soaring or crash headlines dominate the news."
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "Which surprising misconception do many beginners hold about the term 'MSCI World'?",
      a: [
        "It invests only in developed nations—emerging markets like China are completely missing",
        "It contains exclusively U.S. technology companies",
        "It includes every publicly traded corporation on Earth",
        "It consists half of stocks and half of physical gold bars"
      ],
      explanation: "The name misleads: the MSCI World covers only 23 developed countries. Rising economic giants like China, India, and Brazil are completely absent!",
      exp: "The name misleads: the MSCI World covers only 23 developed countries. Rising economic giants like China, India, and Brazil are completely absent!"
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "What is the decisive difference between the classic 'MSCI World' and the 'MSCI ACWI'?",
      a: [
        "The ACWI also includes emerging markets like India, Brazil, and China",
        "The ACWI invests exclusively in European family-owned businesses",
        "The MSCI World holds twice as many individual stocks as the ACWI",
        "The ACWI is legally reserved for institutional pension funds"
      ],
      explanation: "ACWI stands for 'All Country World Index': it combines developed and emerging markets, covering about 85% of global free-float market capitalization.",
      exp: "ACWI stands for 'All Country World Index': it combines developed and emerging markets, covering about 85% of global free-float market capitalization."
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "Which global ETF tracking the 'FTSE All-World' is affectionately nicknamed the 'Holy Grail' in German finance forums?",
      a: [
        "The Vanguard FTSE All-World (famous under WKN A1JX52 / A2PKXG)",
        "The DWS Top Dividende fund with its hefty front-end load",
        "A leveraged 3x Nasdaq ETN for extreme risk-seeking day traders",
        "Norway's official sovereign wealth fund as a direct exchange listing"
      ],
      explanation: "In forums like r/Finanzen, the Vanguard FTSE All-World is hailed as the 'Holy Grail': one low-cost ETF bundling over 3,600 developed and emerging stocks.",
      exp: "In forums like r/Finanzen, the Vanguard FTSE All-World is hailed as the 'Holy Grail': one low-cost ETF bundling over 3,600 developed and emerging stocks."
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "Why do U.S. companies currently account for roughly 70 percent of global stock indices like the MSCI World?",
      a: [
        "Because weighting strictly follows actual stock market capitalization",
        "Because index providers are required by U.S. law to favor American stocks",
        "Because weighting is based on the total land area of developed nations",
        "Because European companies are capped at a maximum of ten percent by statute"
      ],
      explanation: "Giants like Apple, Microsoft, Nvidia, and Alphabet are astronomically valuable—their sheer market cap objectively determines their huge weight in the index.",
      exp: "Giants like Apple, Microsoft, Nvidia, and Alphabet are astronomically valuable—their sheer market cap objectively determines their huge weight in the index."
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "What was the core idea behind the long-popular '70/30 strategy' (70% MSCI World / 30% Emerging Markets)?",
      a: [
        "To align regional weights more closely with actual gross domestic product (GDP)",
        "To fully hedge the portfolio against U.S. dollar currency swings",
        "To maximize cash dividends for covering everyday living expenses",
        "To meet a statutory tax requirement of Germany's Foreign Trade Act"
      ],
      explanation: "By market cap, emerging markets represent only ~10%—yet by real economic output (GDP), they produce over 35% of the world's goods and services.",
      exp: "By market cap, emerging markets represent only ~10%—yet by real economic output (GDP), they produce over 35% of the world's goods and services."
    },
    {
      cat: "indizes_strategie",
      diff: "nerd",
      q: "What lies behind the ETF ticker DBX0AN, widely praised as a 'savings account alternative'?",
      a: [
        "It uses swaps to track the European Central Bank's short-term deposit rate (€STR)",
        "It speculates with 3x leverage on the daily gold price in London",
        "It finances exclusively commercial wind farms and solar plants in Northern Europe",
        "It guarantees a fixed 8% interest rate through luxury real estate stakes"
      ],
      explanation: "DBX0AN tracks the official ECB deposit rate (€STR): whenever the ECB raises rates, 100% flows into the ETF from day one—no teaser-rate bank hopping required.",
      exp: "DBX0AN tracks the official ECB deposit rate (€STR): whenever the ECB raises rates, 100% flows into the ETF from day one—no teaser-rate bank hopping required."
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "What does the 'factor investing' approach (such as Value, Momentum, or Quality) aim to achieve over plain market indices?",
      a: [
        "Higher return potential by overweighting scientifically documented stock traits",
        "Guaranteed protection against every bear market on stock exchanges",
        "Complete and permanent exemption from all capital gains taxes",
        "Automatic doubling of all dividend payouts by the state at year-end"
      ],
      explanation: "Nobel laureate Eugene Fama showed that cheap stocks (Value) or small firms (Size) historically delivered excess returns—though they require patience and strong nerves.",
      exp: "Nobel laureate Eugene Fama showed that cheap stocks (Value) or small firms (Size) historically delivered excess returns—though they require patience and strong nerves."
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "How many companies does the legendary U.S. benchmark index S&P 500 typically contain?",
      a: [
        "500 leading U.S. companies (often spread across 503 share classes)",
        "Exactly 1,000 listed corporations across every U.S. state",
        "Exactly 100 selected high-tech companies on the Nasdaq exchange",
        "Every corporation listed on the New York Stock Exchange"
      ],
      explanation: "Fun fact: the S&P 500 covers 500 companies, yet often lists 503 shares—because firms like Google/Alphabet include two different share classes!",
      exp: "Fun fact: the S&P 500 covers 500 companies, yet often lists 503 shares—because firms like Google/Alphabet include two different share classes!"
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "What typically happens to the prices of existing bond ETFs when a central bank sharply raises interest rates?",
      a: [
        "Their prices fall because older bonds with lower coupons become less attractive",
        "Their prices jump sharply as higher rates flow straight into old holdings",
        "Prices stay completely flat because bonds never fluctuate in value",
        "The fund provider must forcibly liquidate the bond portfolio within 48 hours"
      ],
      explanation: "Rates and bond prices act like a seesaw: when market rates rise, older bonds drop—so bond ETFs suffered historic losses during the 2022 rate-hike cycle.",
      exp: "Rates and bond prices act like a seesaw: when market rates rise, older bonds drop—so bond ETFs suffered historic losses during the 2022 rate-hike cycle."
    },
    {
      cat: "indizes_strategie",
      diff: "nerd",
      q: "What does the metric 'duration' tell you at a glance about a bond ETF?",
      a: [
        "How sensitive the ETF's price is to interest-rate changes by the central bank",
        "How many years on average the fund manager has worked at the firm",
        "The exact historical default rate of all issuers in the portfolio",
        "The statutory minimum holding period to achieve full tax exemption"
      ],
      explanation: "Easy rule of thumb: if a bond ETF has a duration of 7 years, a 1 percentage-point rate hike causes its price to drop by roughly 7%!",
      exp: "Easy rule of thumb: if a bond ETF has a duration of 7 years, a 1 percentage-point rate hike causes its price to drop by roughly 7%!"
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "How many companies does Germany's benchmark DAX index include since its major 2021 reform?",
      a: [
        "Exactly 40 corporations (up from 30 for over 33 years)",
        "Exactly 50 corporations from Germany's highest-revenue industries",
        "Exactly 100 companies from Germany's first and second market tiers",
        "Exactly 25 legacy firms with at least 50 years on the exchange"
      ],
      explanation: "The DAX launched in 1988 at 1,000 points with 30 stocks. Following the Wirecard scandal, Deutsche Börse reformed the rules and expanded to 40 in 2021.",
      exp: "The DAX launched in 1988 at 1,000 points with 30 stocks. Following the Wirecard scandal, Deutsche Börse reformed the rules and expanded to 40 in 2021."
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "What defines an 'equal-weight' ETF compared to a standard index fund?",
      a: [
        "Every constituent stock receives the exact same percentage weight in the portfolio",
        "Stocks and government bonds are held in equal halves inside a balanced fund",
        "Gains and losses are split fifty-fifty daily with the broker",
        "Men and women hold equal seats on the supervisory boards of all included firms"
      ],
      explanation: "In the standard S&P 500, mega-caps dominate—in an equal-weight ETF, every stock gets the exact same slice (e.g., 0.2%), curbing single-giant concentration risk.",
      exp: "In the standard S&P 500, mega-caps dominate—in an equal-weight ETF, every stock gets the exact same slice (e.g., 0.2%), curbing single-giant concentration risk."
    },
    {
      cat: "indizes_strategie",
      diff: "pro",
      q: "Which quirky mismatch happens when mixing MSCI and FTSE ETFs regarding South Korea?",
      a: [
        "FTSE classifies South Korea as developed, while MSCI classifies it as emerging",
        "FTSE excludes South Korean tech giants like Samsung entirely",
        "MSCI calculates Asian indices only in won, FTSE exclusively in British pounds",
        "FTSE assigns South Korea to Europe while MSCI places it in South America"
      ],
      explanation: "Classic portfolio gotcha: mixing MSCI World with FTSE EM leaves South Korea (and Samsung) completely out—while FTSE Developed plus MSCI EM holds it twice!",
      exp: "Classic portfolio gotcha: mixing MSCI World with FTSE EM leaves South Korea (and Samsung) completely out—while FTSE Developed plus MSCI EM holds it twice!"
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "Which well-known sector is explicitly excluded by definition from the popular Nasdaq-100 index?",
      a: [
        "Financial companies and major banks (financial sector)",
        "Pharmaceutical and biotech companies (healthcare sector)",
        "Aerospace and defense companies (transport sector)",
        "Consumer goods and e-commerce retailers (retail sector)"
      ],
      explanation: "The Nasdaq-100 strictly excludes banks and financial firms by rule—leaving tech giants like Apple, Microsoft, Nvidia, Amazon, Meta, and Alphabet dominant.",
      exp: "The Nasdaq-100 strictly excludes banks and financial firms by rule—leaving tech giants like Apple, Microsoft, Nvidia, Amazon, Meta, and Alphabet dominant."
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "Why is a gold product like Xetra-Gold legally classified as an ETC rather than a true ETF in Germany?",
      a: [
        "The EU UCITS directive mandates diversification and prohibits single-commodity ETFs",
        "German law bans citizens from owning physical gold funds outright",
        "Commodities may never be traded on European securities exchanges",
        "Exchange Traded Commodities are treated legally like tax-free government bonds"
      ],
      explanation: "A true fund must be diversified—so single-commodity securities are called 'ETCs' (Exchange Traded Commodities). Reputable gold ETCs back them with real bars in vaults.",
      exp: "A true fund must be diversified—so single-commodity securities are called 'ETCs' (Exchange Traded Commodities). Reputable gold ETCs back them with real bars in vaults."
    },
    {
      cat: "indizes_strategie",
      diff: "pro",
      q: "What huge tax advantage do German investors enjoy on physically backed gold ETCs like Xetra-Gold?",
      a: [
        "Capital gains are completely tax-free after a holding period of exactly one year",
        "The state pays annual bonus interest on capital invested in gold",
        "Gains may be offset directly against mandatory pension contributions",
        "Custody in a bank account is permanently exempt from account fees by law"
      ],
      explanation: "Because you can request physical delivery of the gold, Germany's Federal Fiscal Court classifies Xetra-Gold like real gold bars: 100% tax-free after one full year!",
      exp: "Because you can request physical delivery of the gold, Germany's Federal Fiscal Court classifies Xetra-Gold like real gold bars: 100% tax-free after one full year!"
    },
    {
      cat: "indizes_strategie",
      diff: "easy",
      q: "What do the three letters 'ESG' stand for in sustainable funds and ETFs?",
      a: [
        "Environmental, Social, and Governance",
        "European Security Guarantee",
        "Equity Spread Growth",
        "Ethical Stock Guidelines"
      ],
      explanation: "Curious reality: some ESG indices temporarily kicked Tesla out over controversies while keeping traditional oil majors with polished sustainability reports.",
      exp: "Curious reality: some ESG indices temporarily kicked Tesla out over controversies while keeping traditional oil majors with polished sustainability reports."
    },
    {
      cat: "indizes_strategie",
      diff: "mid",
      q: "What does the global 'MSCI ACWI IMI' index add on top of the standard ACWI?",
      a: [
        "Around 6,000 small-cap stocks, reaching roughly 99 percent market coverage",
        "Exclusively high-yield government bonds from investment-grade emerging markets",
        "Physical stockpiles of precious metals, crude oil, and agricultural goods",
        "Unlisted venture capital investments and private startup shares"
      ],
      explanation: "IMI stands for 'Investable Market Index': it bundles large, mid, and small caps across developed and emerging markets—an astonishing ~9,000 companies worldwide!",
      exp: "IMI stands for 'Investable Market Index': it bundles large, mid, and small caps across developed and emerging markets—an astonishing ~9,000 companies worldwide!"
    },
    {
      cat: "indizes_strategie",
      diff: "pro",
      q: "What does the well-known 'small-cap premium' describe in capital-market research?",
      a: [
        "That smaller companies historically often delivered higher returns than giant corporations",
        "That small companies are legally exempt from all corporate income tax",
        "That large corporations are barred by antitrust law from paying dividends",
        "That small-cap stocks are inherently immune to economic recessions"
      ],
      explanation: "Over many decades, small-cap stocks beat the broad market—but at the cost of much sharper price swings and sometimes years-long dry spells.",
      exp: "Over many decades, small-cap stocks beat the broad market—but at the cost of much sharper price swings and sometimes years-long dry spells."
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "How does the handy 'Rule of 72' work for quick mental math in finance?",
      a: [
        "72 divided by the annual return rate gives the years needed to double your money",
        "At age 72 you should put your entire stock portfolio in cash under the mattress",
        "At most 72 percent of monthly net income may go toward housing and consumption",
        "After exactly 72 months, a savings plan achieves its historical minimum return"
      ],
      explanation: "Simple mental math: at 7.2% per year, your money doubles every 10 years—€10,000 grows into €80,000 after 30 years without adding a single extra cent!",
      exp: "Simple mental math: at 7.2% per year, your money doubles every 10 years—€10,000 grows into €80,000 after 30 years without adding a single extra cent!"
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "What have the renowned S&P SPIVA studies relentlessly shown for over two decades?",
      a: [
        "Over 85 to 90 percent of active fund managers underperform their benchmark index",
        "Active fund managers beat their benchmark in nearly every calendar year",
        "Passive index funds fall twice as hard during crises as actively managed funds",
        "Traditional bank savings plans effortlessly beat global equities long-term"
      ],
      explanation: "Despite armies of analysts and expensive software, high fees steadily eat away at active fund returns—over 15 years, the vast majority lose to the index.",
      exp: "Despite armies of analysts and expensive software, high fees steadily eat away at active fund returns—over 15 years, the vast majority lose to the index."
    },
    {
      cat: "vermoegensaufbau",
      diff: "mid",
      q: "What does historical market research show in the showdown of 'lump-sum investing vs. dollar-cost averaging (DCA)'?",
      a: [
        "In roughly two-thirds of cases, investing a lump sum immediately beats phasing in",
        "Spreading entry over several years historically always produces higher profits",
        "Both strategies end up with the exact same portfolio value to the cent after ten years",
        "Lump-sum investing virtually guarantees losses during the first six months"
      ],
      explanation: "Because markets rise more often than they fall, lump-sum beats DCA about 70% of the time—though DCA psychologically protects investors from crash regret.",
      exp: "Because markets rise more often than they fall, lump-sum beats DCA about 70% of the time—though DCA psychologically protects investors from crash regret."
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "What does the dreaded psychological investing mistake called 'home bias' describe?",
      a: [
        "Overweighting domestic companies instead of investing globally",
        "Only executing stock trades from a home computer for security reasons",
        "Young adults avoiding buying a home before retirement",
        "Older savers hesitating to open accounts with smartphone neobrokers"
      ],
      explanation: "German investors often park 30–50% of their money in domestic DAX stocks—even though Germany represents only a tiny ~2% crumb of global stock markets!",
      exp: "German investors often park 30–50% of their money in domestic DAX stocks—even though Germany represents only a tiny ~2% crumb of global stock markets!"
    },
    {
      cat: "vermoegensaufbau",
      diff: "mid",
      q: "What does the famous '4 percent rule' (Trinity Study) state for financial independence?",
      a: [
        "Withdrawing 4% of your initial portfolio yearly (adjusted for inflation) lasts 30 years",
        "You may invest at most 4% of monthly net income in the stock market",
        "Corporations are legally required to pay 4% of profits as dividends",
        "Global stock indices reliably correct by at least 40% every four years"
      ],
      explanation: "That spawned the FIRE movement's rule of thumb: save 25 times your desired annual expenses in a global portfolio, and you can theoretically live off it!",
      exp: "That spawned the FIRE movement's rule of thumb: save 25 times your desired annual expenses in a global portfolio, and you can theoretically live off it!"
    },
    {
      cat: "vermoegensaufbau",
      diff: "pro",
      q: "What is the dangerous 'sequence-of-returns risk' at the start of retirement?",
      a: [
        "Severe market drops right as retirement begins can permanently deplete a portfolio",
        "Dividends being delayed several months by intermediary custodian banks",
        "Unexpected rate hikes on remaining variable-rate mortgages",
        "Age-based increases in brokerage fees starting at age 65"
      ],
      explanation: "Crashes early hurt far more than late crashes because forced sales at the bottom erode your base—a 2–3 year cash buffer helps protect against it.",
      exp: "Crashes early hurt far more than late crashes because forced sales at the bottom erode your base—a 2–3 year cash buffer helps protect against it."
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "What is the goal of periodic 'rebalancing' in a mixed portfolio (e.g., 80% stocks / 20% cash)?",
      a: [
        "Restoring the original target risk split between asset classes",
        "Speculating on short-term spikes in volatile single tech stocks",
        "Donating excess returns to registered charities as mandated by law",
        "Changing brokerage passwords monthly for digital account security"
      ],
      explanation: "Rebalancing forces contrarian discipline: you automatically trim winning stocks at highs and buy lagging asset classes at lower prices.",
      exp: "Rebalancing forces contrarian discipline: you automatically trim winning stocks at highs and buy lagging asset classes at lower prices."
    },
    {
      cat: "vermoegensaufbau",
      diff: "mid",
      q: "Roughly what annual nominal return (before inflation) did the global stock market (MSCI World) deliver over long 20-year periods?",
      a: [
        "Around 7 to 8 percent nominal per year before inflation",
        "Exactly 2 to 3 percent like traditional savings passbooks",
        "Over 20 percent per year with broad global blue-chip diversification",
        "Zero percent in real terms because bank fees erase all gains"
      ],
      explanation: "Since 1970, no rolling 15-year window in the MSCI World has ever ended in a loss—even investors who bought right before the worst crash finished positive!",
      exp: "Since 1970, no rolling 15-year window in the MSCI World has ever ended in a loss—even investors who bought right before the worst crash finished positive!"
    },
    {
      cat: "vermoegensaufbau",
      diff: "pro",
      q: "According to a famous anecdote, what did U.S. broker Fidelity reportedly discover about its best-performing accounts?",
      a: [
        "Inactive accounts or deceased clients often earned the highest returns",
        "Clients who owned expensive sports cars traded most profitably",
        "Daily portfolio turnover delivered superior long-term performance",
        "Subscribers to printed stock newsletters doubled their portfolios fastest"
      ],
      explanation: "Investing wisdom in a nutshell: frequent trading empties pockets. Leaving your portfolio alone lets compounding work its magic uninterrupted.",
      exp: "Investing wisdom in a nutshell: frequent trading empties pockets. Leaving your portfolio alone lets compounding work its magic uninterrupted."
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "What is an 'emergency fund' and where does it belong before buying your first ETF?",
      a: [
        "A liquid reserve of 3 to 6 months of expenses in a safe high-yield savings account",
        "A speculative trading account with leveraged certificates for fast profits",
        "A pile of cash in a home safe to hedge against hyperinflation",
        "A 10-year fixed-term deposit with no early withdrawal option"
      ],
      explanation: "An emergency fund isn't a drag on returns—it's a lifesaver: if your car breaks down, you won't be forced to sell ETF shares at the bottom of a crash.",
      exp: "An emergency fund isn't a drag on returns—it's a lifesaver: if your car breaks down, you won't be forced to sell ETF shares at the bottom of a crash."
    },
    {
      cat: "vermoegensaufbau",
      diff: "mid",
      q: "What does Nobel laureates Kahneman and Tversky's 'Prospect Theory' say about investor emotions?",
      a: [
        "Losses hurt roughly twice as much emotionally as equal-sized gains feel good",
        "Gains and losses are felt with identical psychological intensity",
        "Stock market losses are forgotten by the human brain within a few days",
        "Negative market moves bother investors far less on Fridays than Mondays"
      ],
      explanation: "Pure loss aversion: losing €1,000 stings twice as hard as winning €1,000 delights—which is exactly why investors panic-sell during crashes.",
      exp: "Pure loss aversion: losing €1,000 stings twice as hard as winning €1,000 delights—which is exactly why investors panic-sell during crashes."
    },
    {
      cat: "vermoegensaufbau",
      diff: "pro",
      q: "What does the notorious 'disposition effect' describe among retail investors?",
      a: [
        "Selling winning stocks far too early while holding losing stocks indefinitely",
        "Arbitrarily pausing savings plans whenever market prices rise",
        "Preferring to invest in index funds during certain moon phases or seasons",
        "Prematurely gifting brokerage accounts to underage family members"
      ],
      explanation: "Behavioral finance in action: investors lock in tiny gains too soon and cling to losers—Peter Lynch called it 'cutting the flowers and watering the weeds'.",
      exp: "Behavioral finance in action: investors lock in tiny gains too soon and cling to losers—Peter Lynch called it 'cutting the flowers and watering the weeds'."
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "What happens to the purchasing power of €10,000 sitting at 0% interest with 3% annual inflation after 24 years?",
      a: [
        "Its real purchasing power is cut roughly in half (about 50% lost)",
        "Its purchasing power stays identical because the statement balance never changes",
        "It loses only about 10 percent of its real purchasing power",
        "Statutory deposit insurance automatically offsets the inflation loss"
      ],
      explanation: "Money illusion: the bank statement still reads €10,000 after 24 years—yet at the checkout counter, inflation means it buys only half as much!",
      exp: "Money illusion: the bank statement still reads €10,000 after 24 years—yet at the checkout counter, inflation means it buys only half as much!"
    },
    {
      cat: "vermoegensaufbau",
      diff: "mid",
      q: "What does the feared metric 'max drawdown' measure when analyzing an ETF or portfolio?",
      a: [
        "The largest percentage plunge from a historical peak to the subsequent trough",
        "The average months needed to recover old highs after a crash",
        "The legal maximum a retail investor can withdraw per month via the exchange",
        "The maximum five-year fee burden charged by custodian banks and brokers"
      ],
      explanation: "In the 2020 COVID crash, the MSCI World dropped 34%; in 2008 it plunged over 50%—equity ETF investors must be able to stomach such max drawdowns.",
      exp: "In the 2020 COVID crash, the MSCI World dropped 34%; in 2008 it plunged over 50%—equity ETF investors must be able to stomach such max drawdowns."
    },
    {
      cat: "vermoegensaufbau",
      diff: "pro",
      q: "Which groundbreaking insight won economist Harry Markowitz the 1990 Nobel Prize in Economics?",
      a: [
        "Combining imperfectly correlated assets lowers total risk without sacrificing return",
        "Stock prices can be predicted by analyzing historical sunspot cycles",
        "Retail investors should put all savings strictly into physical gold coins",
        "Active daily stock traders effortlessly beat the market almost every time"
      ],
      explanation: "Markowitz proved mathematically that diversification is the 'only free lunch' in finance—lower risk for the same expected return!",
      exp: "Markowitz proved mathematically that diversification is the 'only free lunch' in finance—lower risk for the same expected return!"
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "Why does trying to 'time the market' (buying at the exact bottom, selling at the top) almost always fail?",
      a: [
        "Because the best trading days often come right after the worst crash days and get missed",
        "Because brokers charge fivefold order fees when selling at market highs",
        "Because regulators automatically freeze accounts with too many winning trades",
        "Because major corporations publish earnings only on public holidays"
      ],
      explanation: "Missing just the 10 best trading days over 20 years can cut total returns in half—steady 'buy and hold' beats frantic jumping in and out almost every time.",
      exp: "Missing just the 10 best trading days over 20 years can cut total returns in half—steady 'buy and hold' beats frantic jumping in and out almost every time."
    },
    {
      cat: "vermoegensaufbau",
      diff: "mid",
      q: "How does the 'cost-average effect' (dollar-cost averaging) work in a fixed monthly ETF savings plan?",
      a: [
        "Your fixed monthly amount automatically buys more shares when prices are low and fewer when high",
        "The custodian bank refunds half of all order commissions at year-end",
        "The investor pays the exact same guaranteed share price every month",
        "The fund provider guarantees a minimum 3% return on all savings contributions"
      ],
      explanation: "Savings-plan fans welcome dips: investing a fixed sum buys extra shares on sale during crashes—lowering your average purchase price per share.",
      exp: "Savings-plan fans welcome dips: investing a fixed sum buys extra shares on sale during crashes—lowering your average purchase price per share."
    },
    {
      cat: "vermoegensaufbau",
      diff: "pro",
      q: "What does the famous 'Sharpe ratio' measure when evaluating an ETF portfolio?",
      a: [
        "The excess return earned relative to the risk (volatility) taken",
        "The ratio of annual fund fees to monthly invested capital",
        "The months required for a savings plan to break even on initial trading fees",
        "The average holding period of securities inside the fund before sale"
      ],
      explanation: "Created by Nobel laureate William Sharpe, it shows whether strong returns reflect genuine skill or merely wild rollercoaster risk-taking.",
      exp: "Created by Nobel laureate William Sharpe, it shows whether strong returns reflect genuine skill or merely wild rollercoaster risk-taking."
    },
    {
      cat: "vermoegensaufbau",
      diff: "easy",
      q: "According to sound financial advice, how much money should you put into volatile equity ETFs?",
      a: [
        "Only savings you are certain you will not need for at least 10 to 15 years",
        "Your entire monthly net income plus a maxed-out overdraft line",
        "Your apartment security deposit and money set aside for next year's taxes",
        "Exclusively windfalls from lotteries or unexpected inheritances"
      ],
      explanation: "Time horizon is the key: anyone with 15 years has historically ridden out every global crisis comfortably and finished firmly in the green.",
      exp: "Time horizon is the key: anyone with 15 years has historically ridden out every global crisis comfortably and finished firmly in the green."
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "What automatic tax discount ('Teilfreistellung' / partial exemption) do private investors in Germany get on pure equity ETFs?",
      a: [
        "30 percent of all gains and distributions remain completely tax-free",
        "50 percent of all investment income is ignored for tax purposes",
        "15 percent of income must be submitted as a flat allowance to your employer",
        "Pure equity ETFs are permanently exempt from German tax by law"
      ],
      explanation: "Not a handout: the 30% partial exemption roughly compensates for foreign withholding taxes already deducted on corporate profits at the fund level.",
      exp: "Not a handout: the 30% partial exemption roughly compensates for foreign withholding taxes already deducted on corporate profits at the fund level."
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "How high has Germany's annual tax-free saver's allowance (Sparerpauschbetrag) been for single filers since 2023?",
      a: [
        "€1,000 per person (or €2,000 for jointly filing married couples)",
        "€801 per person (or €1,602 for jointly filing married couples)",
        "€1,500 per person (or €3,000 for jointly filing married couples)",
        "€500 per person (or €1,000 for jointly filing married couples)"
      ],
      explanation: "Smart combo: thanks to the 30% partial exemption, a single filer can realize up to €1,428 in equity-ETF gains each year before paying a cent of tax!",
      exp: "Smart combo: thanks to the 30% partial exemption, a single filer can realize up to €1,428 in equity-ETF gains each year before paying a cent of tax!"
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "When do German brokers deduct the so-called 'Vorabpauschale' (advance lump-sum tax) on accumulating ETFs?",
      a: [
        "Right at the start of the year (in January) for the preceding calendar year",
        "On the last trading day of December right before midnight",
        "Only upon the final complete sale of all fund shares held",
        "Only once every four years alongside the Summer Olympics"
      ],
      explanation: "The Vorabpauschale stops accumulating-ETF holders from deferring taxes forever—all advance tax paid is credited in full when you eventually sell.",
      exp: "The Vorabpauschale stops accumulating-ETF holders from deferring taxes forever—all advance tax paid is credited in full when you eventually sell."
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "What happens to the German Vorabpauschale for your ETF if the calendar year ended in the red?",
      a: [
        "No Vorabpauschale is owed at all for that calendar year",
        "The tax office refunds a quarter of the paper loss in cash",
        "The Vorabpauschale doubles automatically as a regulatory surcharge",
        "The loss is offset against property tax on your own home"
      ],
      explanation: "Fair tax rule: if the ETF lost value during that calendar year, the Vorabpauschale is exactly €0—nobody pays tax on losses.",
      exp: "Fair tax rule: if the ETF lost value during that calendar year, the Vorabpauschale is exactly €0—nobody pays tax on losses."
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "What is Germany's flat capital gains tax rate (Abgeltungsteuer) before solidarity surcharge and church tax?",
      a: [
        "Exactly 25.0 percent (26.375 percent including the solidarity surcharge)",
        "A flat 15.0 percent (16.5 percent including the solidarity surcharge)",
        "Sliding between 10 and 42 percent depending on monthly gross salary",
        "A fixed 30.0 percent plus local municipal trade tax"
      ],
      explanation: "With the solidarity surcharge it's 26.375%—church members pay an extra 8% or 9% church tax depending on the state, totaling nearly 28%.",
      exp: "With the solidarity surcharge it's 26.375%—church members pay an extra 8% or 9% church tax depending on the state, totaling nearly 28%."
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "Under which tax accounting principle are securities matched when making a partial sale in Germany?",
      a: [
        "FIFO (First In – First Out): the oldest shares bought are deemed sold first",
        "LIFO (Last In – First Out): the most recently bought shares are sold first",
        "HIFO (Highest In – First Out): the costliest shares are booked first for tax",
        "Investor's choice: you can freely pick individual lots in online banking"
      ],
      explanation: "Because older shares usually carry the biggest gains, FIFO often triggers the highest tax bill—investors legally optimize this using a second brokerage account!",
      exp: "Because older shares usually carry the biggest gains, FIFO often triggers the highest tax bill—investors legally optimize this using a second brokerage account!"
    },
    {
      cat: "steuern_recht_de",
      diff: "pro",
      q: "Why do ETFs domiciled in Ireland (IE) have a major tax advantage over Luxembourg (LU) when holding U.S. stocks?",
      a: [
        "A special U.S. tax treaty cuts U.S. dividend withholding tax from 30% to 15%",
        "Ireland charges zero value-added tax on commercial banking services",
        "Irish investment firms are exempt from all EU financial market directives",
        "Fund managers in Dublin are legally paid much less than in Luxembourg"
      ],
      explanation: "Because U.S. stocks weigh nearly 70% in the MSCI World, Ireland's double-taxation treaty saves investors roughly 0.20–0.30% in real return every single year!",
      exp: "Because U.S. stocks weigh nearly 70% in the MSCI World, Ireland's double-taxation treaty saves investors roughly 0.20–0.30% in real return every single year!"
    },
    {
      cat: "steuern_recht_de",
      diff: "pro",
      q: "How can ETF investors legally work around the FIFO rule during a partial sale using a second brokerage account?",
      a: [
        "Transfer old shares to the second account and sell newer shares with smaller gains",
        "Open the second account in a pet's name and sell shares tax-free",
        "Book gains into the second account and declare them as tax-free family gifts",
        "Hold the second account at a Swiss bank and withdraw profits in cash"
      ],
      explanation: "Since FIFO also applies to depot transfers, the oldest shares move to the second account—leaving the newest shares with the smallest tax bill in your main account.",
      exp: "Since FIFO also applies to depot transfers, the oldest shares move to the second account—leaving the newest shares with the smallest tax bill in your main account."
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "What does a timely exemption order (Freistellungsauftrag) do at your German brokerage bank?",
      a: [
        "Investment income up to the allowance is credited without automatic tax withholding",
        "The bank waives all order and custody fees for the entire calendar year",
        "The broker automatically files your income tax return with the tax office",
        "Investment losses are doubled and credited back by the broker"
      ],
      explanation: "Without an exemption order, the bank withholds 26.375% from the very first euro of gain—forcing you to reclaim it via your tax return (Anlage KAP).",
      exp: "Without an exemption order, the bank withholds 26.375% from the very first euro of gain—forcing you to reclaim it via your tax return (Anlage KAP)."
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "What is the purpose of the 'Günstigerprüfung' (most-favorable tax check) on Germany's tax return (Anlage KAP)?",
      a: [
        "Taxing gains at your personal income tax rate if it is below the 25% flat tax",
        "An official comparison identifying the cheapest online broker for next year",
        "Approving interest-free government loans for long-term wealth building",
        "Granting an automatic church-tax discount for long-term members"
      ],
      explanation: "Pure gold for students, trainees, and retirees: if your personal income tax rate is only 14%, you pay 14% on ETF gains instead of 25%!",
      exp: "Pure gold for students, trainees, and retirees: if your personal income tax rate is only 14%, you pay 14% on ETF gains instead of 25%!"
    },
    {
      cat: "steuern_recht_de",
      diff: "pro",
      q: "How large is the partial tax exemption (Teilfreistellung) in Germany for a mixed-fund ETF holding at least 25% equities?",
      a: [
        "Exactly 15 percent partial exemption",
        "Exactly 30 percent partial exemption",
        "No partial exemption at all (0 percent)",
        "A flat 50 percent partial exemption"
      ],
      explanation: "The statutory tier is logical: equity funds (51%+ stocks) get 30%, mixed funds (25%+ stocks) get 15%, and pure bond funds get 0%.",
      exp: "The statutory tier is logical: equity funds (51%+ stocks) get 30%, mixed funds (25%+ stocks) get 15%, and pure bond funds get 0%."
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "What happens in Germany when you sell an ETF at a loss?",
      a: [
        "The loss goes into a loss-offsetting pot and automatically lowers future taxable gains",
        "The loss expires permanently on New Year's Eve of the same calendar year",
        "The tax office wires half of the loss back to your account in cash",
        "The loss can be deducted directly from your regular monthly gross salary"
      ],
      explanation: "ETF losses never expire: they carry forward indefinitely until offset against future ETF gains, dividends, or interest income.",
      exp: "ETF losses never expire: they carry forward indefinitely until offset against future ETF gains, dividends, or interest income."
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "How can children or students without regular income realize thousands of euros in ETF gains completely tax-free in Germany?",
      a: [
        "With a non-assessment certificate (NV-Bescheinigung) from the tax office",
        "By opening an anonymous savings account at a domestic direct bank",
        "By buying special funds that trade exclusively on weekends",
        "By storing the shares on a foreign cryptocurrency exchange"
      ],
      explanation: "Children get the full basic tax allowance of over €11,000: with an NV certificate, the bank pays even four-figure ETF gains without deducting a cent!",
      exp: "Children get the full basic tax allowance of over €11,000: with an NV certificate, the bank pays even four-figure ETF gains without deducting a cent!"
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "What surprise did many German ETF savers see on their cash accounts for the first time in January 2024?",
      a: [
        "Brokers debited a Vorabpauschale again after years of zero interest rates",
        "The Bundesbank paid every ETF holder an automatic inflation bonus",
        "All ETF savings plans were paused for one month under new EU rules",
        "The tax office demanded a surcharge for owning foreign company shares"
      ],
      explanation: "For years the base interest rate was zero or negative—once rates jumped, the Vorabpauschale hit millions of German accounts again in early 2024!",
      exp: "For years the base interest rate was zero or negative—once rates jumped, the Vorabpauschale hit millions of German accounts again in early 2024!"
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "Does a German investor using a domestic broker (like Scalable, Trade Republic, or ING) have to calculate and pay ETF taxes manually?",
      a: [
        "No, domestic brokers automatically remit all taxes directly to the tax office",
        "Yes, every trade must be handwritten into the Anlage KAP form",
        "No, index-fund capital gains are generally tax-free and unreported in Germany",
        "Yes, but only if you executed more than 50 buy orders in the calendar year"
      ],
      explanation: "German brokers are 'tax-simple': they handle allowances and loss pots automatically. Only with foreign brokers like Interactive Brokers must you declare everything yourself.",
      exp: "German brokers are 'tax-simple': they handle allowances and loss pots automatically. Only with foreign brokers like Interactive Brokers must you declare everything yourself."
    },
    {
      cat: "steuern_recht_de",
      diff: "mid",
      q: "What happens to previously paid Vorabpauschale taxes when you eventually sell your ETF for a profit years later?",
      a: [
        "The advance taxes already paid are deducted from the final taxable capital gain",
        "They are forfeited and the entire gain is taxed all over again",
        "The tax office keeps them as a processing fee for accounting work",
        "They are transferred as a credit to whoever buys your shares on the exchange"
      ],
      explanation: "No double taxation: the bank automatically subtracts all Vorabpauschale amounts paid over the years from your sale gain—you never pay a cent twice.",
      exp: "No double taxation: the bank automatically subtracts all Vorabpauschale amounts paid over the years from your sale gain—you never pay a cent twice."
    },
    {
      cat: "steuern_recht_de",
      diff: "pro",
      q: "What legendary tax perk do ETF shares bought before January 1, 2009 (when Abgeltungsteuer began) enjoy in Germany?",
      a: [
        "Gains through 2017 were tax-free, and gains from 2018 onward get a €100,000 allowance",
        "All capital gains remain 100% tax-free without any cap for life",
        "The state pays an annual 5% loyalty bonus on these legacy shares",
        "The shares had to be forcibly sold by the end of 2020 under the law"
      ],
      explanation: "Pre-2009 legacy shares are gold dust: to this day, the generous €100,000 allowance under § 56 InvStG shields long-term appreciation from flat capital gains tax.",
      exp: "Pre-2009 legacy shares are gold dust: to this day, the generous €100,000 allowance under § 56 InvStG shields long-term appreciation from flat capital gains tax."
    },
    {
      cat: "steuern_recht_de",
      diff: "easy",
      q: "Which free document does every German brokerage bank issue each spring for your tax return?",
      a: [
        "The annual tax certificate (Jahressteuerbescheinigung) mapped to Anlage KAP lines",
        "A notarized authenticity certificate for every stock held in the account",
        "An official police clearance certificate for exchange-based trading",
        "A clearance letter from Germany's financial regulator BaFin"
      ],
      explanation: "It lists all withheld taxes, used allowances, and remaining loss pots neatly matched to Anlage KAP line numbers—easy to copy over.",
      exp: "It lists all withheld taxes, used allowances, and remaining loss pots neatly matched to Anlage KAP line numbers—easy to copy over."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBankEn === "function") {
    window.ArcadeQuizEngine.registerBankEn("etfs", DATA);
  } else {
    window.ARCADE_QUIZ_BANKS_EN = window.ARCADE_QUIZ_BANKS_EN || {};
    window.ARCADE_QUIZ_BANKS_EN["etfs"] = DATA;
  }
})();
