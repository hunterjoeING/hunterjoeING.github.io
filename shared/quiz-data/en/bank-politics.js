// English quiz bank for "politics" (75 questions)
(function () {
  const DATA = [
    {
      cat: "baader",
      diff: "easy",
      q: "According to Roland Baader and the classical school, what sustainably creates societal prosperity?",
      a: [
        "Savings, innovation, and productive capital formation in competition",
        "Steadily rising state redistribution and high tax ratios",
        "Unchecked printing of unbacked paper money by central banks",
        "Comprehensive government price controls on essential consumer goods"
      ],
      explanation: "According to Baader, prosperity grows through saving, investing in tools, and creating value in free markets—not through state money creation.",
      exp: "According to Baader, prosperity grows through saving, investing in tools, and creating value in free markets—not through state money creation."
    },
    {
      cat: "baader",
      diff: "easy",
      q: "Which pointed book title did Roland Baader choose for his work on unbacked fiat money and state central banks?",
      a: [
        "Monetary Socialism (Geldsozialismus)",
        "Financial Feudalism",
        "Credit Capitalism",
        "State Collectivism"
      ],
      explanation: "In 'Geldsozialismus', Baader criticized the state monopoly over money as the root cause of inflationary cycles and the erosion of savings.",
      exp: "In 'Geldsozialismus', Baader criticized the state monopoly over money as the root cause of inflationary cycles and the erosion of savings."
    },
    {
      cat: "baader",
      diff: "easy",
      q: "Which world-famous Nobel laureate and Freiburg economist was Roland Baader's academic teacher?",
      a: [
        "Friedrich August von Hayek",
        "John Maynard Keynes of Cambridge",
        "Paul Anthony Samuelson",
        "Milton Charles Friedman"
      ],
      explanation: "Baader studied economics at the University of Freiburg directly under F. A. von Hayek.",
      exp: "Baader studied economics at the University of Freiburg directly under F. A. von Hayek."
    },
    {
      cat: "baader",
      diff: "easy",
      q: "What did Roland Baader mean by the term 'The Welfare Illusion'?",
      a: [
        "The mistaken belief that the state can hand out prosperity out of thin air",
        "The assumption that private insurance can solve every life crisis",
        "The idea that savings accounts can automatically live off interest alone",
        "The notion that machines completely replace human labor"
      ],
      explanation: "The state can only give citizens what it first took from them through taxes, fees, or inflation.",
      exp: "The state can only give citizens what it first took from them through taxes, fees, or inflation."
    },
    {
      cat: "baader",
      diff: "easy",
      q: "Which fundamental right did Roland Baader regard as the indispensable foundation of all civil liberties?",
      a: [
        "The unrestricted right to private property",
        "The right to state-guaranteed minimum prices",
        "The entitlement to subsidized rental housing",
        "The privilege of tuition-free state universities"
      ],
      explanation: "Without protected private property in one's tools and earnings, individuals lose both economic and personal independence.",
      exp: "Without protected private property in one's tools and earnings, individuals lose both economic and personal independence."
    },
    {
      cat: "baader",
      diff: "easy",
      q: "How did Roland Baader characterize the rhetoric of modern redistribution politics in his book 'Chalk for the Wolf'?",
      a: [
        "As disguised expropriation and creeping wealth taxation",
        "As a necessary tool to boost consumer purchasing power",
        "As an effective means for permanent debt repayment",
        "As a fair measure for sharing wealth"
      ],
      explanation: "Borrowing from the fairy tale of the wolf, Baader warned that sweet-sounding promises of justice often strip away citizens' rights.",
      exp: "Borrowing from the fairy tale of the wolf, Baader warned that sweet-sounding promises of justice often strip away citizens' rights."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "Why does permanent paper-money expansion inevitably lead to 'creeping expropriation', according to Baader?",
      a: [
        "Because extra money without more goods erodes the currency's purchasing power",
        "Because commercial banks demand immediate rate cuts via unchecked credit creation",
        "Because foreign investors buy up all government bonds",
        "Because gold reserves automatically flow abroad during money printing"
      ],
      explanation: "Inflation acts like a hidden tax: savers silently lose purchasing power while early recipients of new money benefit.",
      exp: "Inflation acts like a hidden tax: savers silently lose purchasing power while early recipients of new money benefit."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "What did Baader criticize about modern public debt from an ethical, intergenerational perspective?",
      a: [
        "It shifts today's consumption as an interest burden onto future generations",
        "It inevitably triggers an immediate dramatic crash across all stock markets",
        "It constitutionally forces states to fully privatize schools",
        "It bars central banks from buying further short-term government bonds"
      ],
      explanation: "Debt-financed spending is consumed today by people whose future repayments fall on generations not yet born.",
      exp: "Debt-financed spending is consumed today by people whose future repayments fall on generations not yet born."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "What view did Roland Baader hold on centrally mandated minimum wages?",
      a: [
        "He viewed them as a barrier to entry for low-skilled workers",
        "He demanded doubling the minimum wage annually by referendum",
        "He supported minimum wages solely for government employees",
        "He saw minimum wages as the only effective check on multinationals"
      ],
      explanation: "If a mandated minimum wage exceeds an applicant's productivity, the job simply isn't created—leaving the worker unemployed.",
      exp: "If a mandated minimum wage exceeds an applicant's productivity, the job simply isn't created—leaving the worker unemployed."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "In which of his books did Baader deeply examine the philosophical errors of collectivism?",
      a: [
        "Totgedacht – Why the Spirit of Socialism Poisons Thinking",
        "Capital and Crisis – Anatomy of a Modern Currency Reform in Europe",
        "Freedom Without Borders – A Guide to Free Private Cities",
        "The Latest Craze – How the Market Economy Saves Prosperity"
      ],
      explanation: "In 'Totgedacht', Baader analyzes why statist habits of thought persist in people's minds despite the failure of planned economies.",
      exp: "In 'Totgedacht', Baader analyzes why statist habits of thought persist in people's minds despite the failure of planned economies."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "What did Baader mean by the aphorism 'Freedom always dies inch by inch'?",
      a: [
        "That losses of liberty creep in gradually through ever more laws",
        "That democracies always end through violent military coups",
        "That free citizens voluntarily hand their wealth over to the state",
        "That market economies automatically collapse after exactly 100 years"
      ],
      explanation: "Few would accept a sudden dictatorship; yet incremental bans and surveillance laws accustom citizens to unfreedom.",
      exp: "Few would accept a sudden dictatorship; yet incremental bans and surveillance laws accustom citizens to unfreedom."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "What danger did Roland Baader see in the steadily rising government-spending ratio in Western democracies?",
      a: [
        "That the state becomes the dominant player and paralyzes private initiative",
        "That private firms take over every state oversight body",
        "That citizens stop paying taxes and impoverish public administration",
        "That the central bank may no longer lend to commercial banks"
      ],
      explanation: "Once state spending exceeds 50% of GDP, political bureaucracy rather than the market decides how resources are allocated.",
      exp: "Once state spending exceeds 50% of GDP, political bureaucracy rather than the market decides how resources are allocated."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "How did Roland Baader evaluate the concept of a state-run 'Universal Basic Income'?",
      a: [
        "As a fiscal utopia that weakens work incentives and market forces",
        "As the best way to abolish every existing tax completely",
        "As an indispensable transition to a stateless private society",
        "As a guaranteed shield against low-wage foreign trade competition"
      ],
      explanation: "A basic income decouples income from output and turns citizens into petitioners reliant on political goodwill.",
      exp: "A basic income decouples income from output and turns citizens into petitioners reliant on political goodwill."
    },
    {
      cat: "baader",
      diff: "mid",
      q: "Which institution did Roland Baader consider the modern state's most powerful tool for redistribution?",
      a: [
        "Central banks with their monopoly over money creation",
        "Supreme courts with power of judicial review",
        "Parliamentary budget and finance committees",
        "International trade bodies with global tariff treaties"
      ],
      explanation: "Central banks let governments finance spending via the printing press without confronting voters directly with tax hikes.",
      exp: "Central banks let governments finance spending via the printing press without confronting voters directly with tax hikes."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "What did Baader mean by 'Bad Magic' (Fauler Zauber) when critiquing Keynesian stimulus policy?",
      a: [
        "That a good is valued less as its available quantity increases",
        "That prices inevitably soar to infinity whenever demand rises",
        "That state monopolies maximize consumer utility",
        "That firms expand production until reaching complete saturation"
      ],
      explanation: "Government stimulus packages channel capital into unprofitable prestige projects instead of allowing productive investment.",
      exp: "Government stimulus packages channel capital into unprofitable prestige projects instead of allowing productive investment."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "Why did Roland Baader call the fiat paper-money system 'morally corrupting' for society?",
      a: [
        "Because it rewards speculation and borrowing while punishing solid saving",
        "Because paper money uses unecological wood pulp instead of recycled cotton",
        "Because fiat bills completely displaced private mints",
        "Because printing banknotes uses more energy than mining gold"
      ],
      explanation: "In an inflationary world the leveraged gambler wins, while the prudent citizen who saves and builds value grows poorer in real terms.",
      exp: "In an inflationary world the leveraged gambler wins, while the prudent citizen who saves and builds value grows poorer in real terms."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "Which book did Roland Baader dedicate to critiquing state educational and schooling monopolies?",
      a: [
        "Fauler Zauber",
        "The Specter of Communism in the 21st Century",
        "The Limits to Growth in a Finite World",
        "The Myth of the Free Market and Its Dangers"
      ],
      explanation: "Baader criticized state schooling monopolies as instruments for molding compliant, tax-paying subjects.",
      exp: "Baader criticized state schooling monopolies as instruments for molding compliant, tax-paying subjects."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "Which Scottish Enlightenment thinker influenced Baader's view of human nature most strongly alongside Mises?",
      a: [
        "Adam Smith",
        "David Hume",
        "John Locke",
        "Thomas Hobbes"
      ],
      explanation: "Smith's insight that free individual pursuit advances the common good formed the bedrock of Baader's social philosophy.",
      exp: "Smith's insight that free individual pursuit advances the common good formed the bedrock of Baader's social philosophy."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "What did Baader mean by the phrase 'Sleepwalker Democracy'?",
      a: [
        "The gradual transformation of liberty into an all-encompassing welfare state",
        "Lawmakers inadvertently dozing off during lengthy plenary debates",
        "Passing late-night legislative amendments without parliamentary debate",
        "Younger citizens losing interest in established party platforms"
      ],
      explanation: "Citizens lull themselves into false security while bureaucracy and state power narrow their freedom day by day.",
      exp: "Citizens lull themselves into false security while bureaucracy and state power narrow their freedom day by day."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "Why did Baader view the Euro monetary union as flawed by design from day one?",
      a: [
        "Because a single central bank cannot properly steer divergent economies",
        "Because the Euro cannot compete with the U.S. dollar internationally",
        "Because coins and banknotes carry different symbols across countries",
        "Because member states could no longer collect their own taxes"
      ],
      explanation: "Without national exchange rates as a safety valve, a single currency drives permanent transfers from stable to deficit states.",
      exp: "Without national exchange rates as a safety valve, a single currency drives permanent transfers from stable to deficit states."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "What role do free market prices play in coordinating millions of people, according to Baader?",
      a: [
        "Prices are irreplaceable signals of scarcity and consumer needs",
        "Prices serve solely to let the state calculate VAT precisely",
        "Prices prevent cartels and collusion from forming in markets",
        "Prices exactly reflect factory workers' historical labor hours"
      ],
      explanation: "Prices distill the dispersed knowledge of millions of consumers and producers, directing resources where they are needed most.",
      exp: "Prices distill the dispersed knowledge of millions of consumers and producers, directing resources where they are needed most."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "What was Roland Baader's stance on the European bailout umbrellas (ESM, EFSF) during the sovereign debt crisis?",
      a: [
        "He rejected them outright as breaches of law and shared liability",
        "He called for turning them permanently into a central European fund",
        "He backed them solely for troubled big-city commercial banks",
        "He regarded them as a brilliant global interest-rate stabilizer"
      ],
      explanation: "Socializing risk and shielding creditors from losses creates perverse incentives for even more debt and malinvestment.",
      exp: "Socializing risk and shielding creditors from losses creates perverse incentives for even more debt and malinvestment."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "Why did Roland Baader attach such importance to federalism and small competing polities for civic freedom?",
      a: [
        "Small states compete on taxes and law, protecting citizens",
        "Large centralized states guarantee the highest personal prosperity",
        "Federal structures inevitably trigger higher tariffs between regions",
        "Cantons and federal states should be stripped of power by national law"
      ],
      explanation: "When citizens and businesses can easily relocate to a neighboring canton or state, rulers are forced to exercise restraint.",
      exp: "When citizens and businesses can easily relocate to a neighboring canton or state, rulers are forced to exercise restraint."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "What was Baader's core argument against progressive income tax brackets?",
      a: [
        "They penalize hard work and fuel government waste",
        "They lower tax revenue compared to flat taxes",
        "They are far too complex for modern electronic accounting",
        "They violate international World Trade Organization treaties"
      ],
      explanation: "A progressive bracket means the more value a citizen creates, the larger percentage the state takes away.",
      exp: "A progressive bracket means the more value a citizen creates, the larger percentage the state takes away."
    },
    {
      cat: "baader",
      diff: "pro",
      q: "What forecast did Roland Baader make before his death in 2012 about the Western financial system?",
      a: [
        "An inevitable crash of the fiat paper-money system",
        "A global ban on cash within weeks by emergency decree",
        "A peaceful return by all major central banks to the gold standard",
        "Complete dissolution of all European nation-states by 2020"
      ],
      explanation: "Baader regarded global over-indebtedness as mathematically unsolvable and expected monetary destruction via escalating central-bank interventions.",
      exp: "Baader regarded global over-indebtedness as mathematically unsolvable and expected monetary destruction via escalating central-bank interventions."
    },
    {
      cat: "austrian",
      diff: "easy",
      q: "Who is credited with founding the Austrian School via 'Principles of Economics' in 1871?",
      a: [
        "Carl Menger (1871)",
        "Ludwig von Mises (with 'Human Action' in 1949)",
        "Friedrich August von Hayek (with 'The Road to Serfdom' in 1944)",
        "Eugen von Böhm-Bawerk (with 'Capital and Interest' in 1884)"
      ],
      explanation: "Carl Menger founded the school in 1871 with marginal utility and subjective value theory.",
      exp: "Carl Menger founded the school in 1871 with marginal utility and subjective value theory."
    },
    {
      cat: "austrian",
      diff: "easy",
      q: "What does the Austrian School's 'subjective theory of value' state about what makes a good valuable?",
      a: [
        "Value arises in the consumer's judgment of a good's usefulness",
        "Value equals the exact labor hours invested in making it",
        "Value is set objectively by government price offices",
        "Value stems purely from weight and raw-material costs"
      ],
      explanation: "A glass of water in a desert is priceless, yet near a flooding river nearly worthless—value exists solely in the mind of the evaluator.",
      exp: "A glass of water in a desert is priceless, yet near a flooding river nearly worthless—value exists solely in the mind of the evaluator."
    },
    {
      cat: "austrian",
      diff: "easy",
      q: "Which groundbreaking 1949 work by Ludwig von Mises is considered the magnum opus of praxeology?",
      a: [
        "Human Action",
        "Das Kapital (Critique of Political Economy)",
        "General Theory of Employment",
        "The Limits of the State"
      ],
      explanation: "In 'Human Action', Mises derives economics logically from the axiom that humans act purposefully to remove felt uneasiness.",
      exp: "In 'Human Action', Mises derives economics logically from the axiom that humans act purposefully to remove felt uneasiness."
    },
    {
      cat: "austrian",
      diff: "easy",
      q: "Which economist of the Austrian School received the 1974 Nobel Memorial Prize in Economics?",
      a: [
        "Friedrich August von Hayek (shared with Gunnar Myrdal, 1974)",
        "Ludwig von Mises (for praxeology and business cycles)",
        "Milton Friedman (for monetarist theory, 1976)",
        "Joseph Schumpeter (for creative destruction)"
      ],
      explanation: "Hayek was honored in 1974 for pioneering work in money, business cycles, and the interdependence of economic and social institutions.",
      exp: "Hayek was honored in 1974 for pioneering work in money, business cycles, and the interdependence of economic and social institutions."
    },
    {
      cat: "austrian",
      diff: "easy",
      q: "Which famous 1944 book did F. A. von Hayek write as a warning against totalitarian drift in Western democracies?",
      a: [
        "The Road to Serfdom",
        "The Constitution of Liberty",
        "Law, Legislation and Liberty",
        "The Pretence of Knowledge"
      ],
      explanation: "Hayek argued that even democratic socialism gradually slides toward tyranny because central planning requires coercion.",
      exp: "Hayek argued that even democratic socialism gradually slides toward tyranny because central planning requires coercion."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What did Ludwig von Mises demonstrate in his 1920 essay on 'Economic Calculation in the Socialist Commonwealth'?",
      a: [
        "The economy is too complex for central planning (pretence of knowledge)",
        "Mathematics can flawlessly compute every economic transaction",
        "Politicians make the best decisions for society",
        "Markets inevitably collapse into chaos without state control"
      ],
      explanation: "Without market prices, a planner cannot know whether concrete or wood is the most economical solution—the system flies blind.",
      exp: "Without market prices, a planner cannot know whether concrete or wood is the most economical solution—the system flies blind."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What did F. A. von Hayek mean by the 'price system as a decentralized communication mechanism'?",
      a: [
        "Prices rapidly summarize dispersed local knowledge about scarcity",
        "Central computers compute real-time prices for every firm",
        "Prices eliminate human need for media of exchange",
        "Prices stop supply and demand from arising in markets"
      ],
      explanation: "If the price of tin rises, millions cut back consumption without needing to know why (e.g., a mine collapse in Bolivia).",
      exp: "If the price of tin rises, millions cut back consumption without needing to know why (e.g., a mine collapse in Bolivia)."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "How does Austrian Business Cycle Theory explain the emergence of boom-and-bust economic crises?",
      a: [
        "Artificially low central-bank interest rates spark malinvestments",
        "Greedy speculators arbitrarily push commodity prices upward",
        "Unexpected natural disasters cyclically destroy key factories",
        "High union wages force companies into waves of layoffs"
      ],
      explanation: "Artificially cheap credit fuels unsustainable malinvestments. Once interest rates rise again, the bubble bursts painfully.",
      exp: "Artificially cheap credit fuels unsustainable malinvestments. Once interest rates rise again, the bubble bursts painfully."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What does Böhm-Bawerk's 'time preference theory' state about interest?",
      a: [
        "People value present goods more highly than identical future goods",
        "Labor time determines the fair interest rate on loaned capital",
        "Interest is exploitation of savers by greedy commercial banks",
        "Future goods inherently carry the same value as cash today"
      ],
      explanation: "Everyone prefers an apple today over an apple ten years from now. Deferring consumption commands a premium: interest.",
      exp: "Everyone prefers an apple today over an apple ten years from now. Deferring consumption commands a premium: interest."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "According to Carl Menger's 1892 study 'On the Origin of Money', how did money arise?",
      a: [
        "Spontaneously and evolutionarily from barter via the most marketable goods",
        "By decree of an ancient ruler to collect head taxes",
        "In an international treaty between Phoenician sailors and Egypt",
        "As a religious ritual offering dried grain"
      ],
      explanation: "Nobody invented money by law: merchants traded hard-to-sell goods for durable, divisible, widely desired metals.",
      exp: "Nobody invented money by law: merchants traded hard-to-sell goods for durable, divisible, widely desired metals."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What did F. A. von Hayek mean by 'The Pretence of Knowledge'?",
      a: [
        "Planners' fatal belief that they can steer complex economic processes",
        "Arrogance of big corporations toward family craft businesses",
        "Universities' refusal to teach free-market economic theory",
        "Unions' efforts to co-determine entrepreneurial decisions"
      ],
      explanation: "Societal knowledge is dispersed across millions of minds; planners claiming to steer prices or output suffer from hubris.",
      exp: "Societal knowledge is dispersed across millions of minds; planners claiming to steer prices or output suffer from hubris."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What radical monetary proposal did Hayek put forward in his 1976 book 'Denationalisation of Money'?",
      a: [
        "Removing money from state control through private currency competition",
        "Creating a single global currency overseen by the UN",
        "Requiring banks by law to issue pure paper currency",
        "Strictly banning credit and interest-bearing instruments"
      ],
      explanation: "When citizens can freely choose which money to use, the soundest currencies win—and states lose the power to debase money.",
      exp: "When citizens can freely choose which money to use, the soundest currencies win—and states lose the power to debase money."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What does the term 'praxeology' refer to in Ludwig von Mises' work?",
      a: [
        "Logical deduction of universal laws of human action",
        "Empirical tracking of stock prices via math models",
        "Psychological analysis of unconscious consumer motives",
        "Statistical probability forecasting of recessions"
      ],
      explanation: "Mises emphasized that humans act purposefully choosing means toward ends—from which universal economic laws follow logically.",
      exp: "Mises emphasized that humans act purposefully choosing means toward ends—from which universal economic laws follow logically."
    },
    {
      cat: "austrian",
      diff: "mid",
      q: "What does the Austrian School mean by the 'opportunity cost' principle?",
      a: [
        "The foregone benefit of the next-best alternative not chosen",
        "Mere postage fees when buying goods on foreign exchanges",
        "VAT levied by the state on economic opportunities",
        "Interest banks charge for short-term overdrafts"
      ],
      explanation: "Going to a two-hour movie costs not only the ticket price, but also the value of the work or rest you gave up.",
      exp: "Going to a two-hour movie costs not only the ticket price, but also the value of the work or rest you gave up."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What was the famous 'Methodenstreit' (battle of methods) in the 1880s between Carl Menger and Gustav von Schmoller?",
      a: [
        "Theoretical-deductive economics versus historical-empirical method",
        "Debate over introducing state paper currencies",
        "Dispute over import tariffs on British grain",
        "Clash between capitalism and Marxism"
      ],
      explanation: "Menger defended exact economic laws against Schmoller's historicism, which claimed only shifting historical facts existed.",
      exp: "Menger defended exact economic laws against Schmoller's historicism, which claimed only shifting historical facts existed."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What does Menger's concept of 'orders of goods' state about first-order versus higher-order goods?",
      a: [
        "First-order goods serve consumption; higher-order goods serve production",
        "First-order goods are luxuries; higher-order goods are staples",
        "First-order goods are state-made; higher-order goods are private",
        "First-order goods are priceless; higher-order goods are free"
      ],
      explanation: "Machines and raw materials have value only because consumers want the finished bread at the end—imputation theory.",
      exp: "Machines and raw materials have value only because consumers want the finished bread at the end—imputation theory."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What distinguishes American economist Murray Rothbard within the Austrian School tradition?",
      a: [
        "He extended the school into radical stateless anarcho-capitalism",
        "He advocated social-democratic redistribution via high estate taxes",
        "He demanded nationalizing all major U.S. banks and mines",
        "He rejected John Locke's property theory in favor of common ownership"
      ],
      explanation: "In works like 'For a New Liberty', Rothbard argued that even courts, policing, and roads could be organized privately by contract.",
      exp: "In works like 'For a New Liberty', Rothbard argued that even courts, policing, and roads could be organized privately by contract."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "Why do Austrian economists mostly reject mathematical general-equilibrium models (such as DSGE)?",
      a: [
        "The economy is a dynamic process of constant change",
        "Computing power is lacking to solve complex matrices",
        "Unions oppose mathematical economic models",
        "Statistical offices supply incomplete datasets"
      ],
      explanation: "True equilibrium would mean nobody acts anymore because every desire is met. Real markets thrive on change and entrepreneurship.",
      exp: "True equilibrium would mean nobody acts anymore because every desire is met. Real markets thrive on change and entrepreneurship."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What decisive role does the 'entrepreneur' play in Israel Kirzner's theory?",
      a: [
        "Alertness to undiscovered profit opportunities coordinating supply and demand",
        "Meticulously enforcing every government rule inside daily operations",
        "Collecting overdue debts for big banks and private creditors",
        "Supervising every employee's daily output seamlessly"
      ],
      explanation: "The entrepreneur spots price gaps or unmet customer needs before others and boldly steps in to bridge them.",
      exp: "The entrepreneur spots price gaps or unmet customer needs before others and boldly steps in to bridge them."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What did Ludwig von Mises mean by the 'interventionist spiral'?",
      a: [
        "Every state intervention creates problems that invite still more interventions",
        "The state swiftly steps back after solving a crisis",
        "Regulations lower bureaucratic costs across private business",
        "Subsidies stimulate competition in domestic markets"
      ],
      explanation: "Impose rent control and housing supply shrinks; instead of removing the cap, the state calls to expropriate landlords—a cascade of coercion.",
      exp: "Impose rent control and housing supply shrinks; instead of removing the cap, the state calls to expropriate landlords—a cascade of coercion."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What distinguishes 'genuine savings' from artificial 'credit expansion out of thin air' (fiduciary media)?",
      a: [
        "Real savings stem from deferred consumption; credit expansion adds purchasing power without goods",
        "Real savings are held only in gold bars; credit only in foreign currencies",
        "Pure money creation is always tied to the available workforce",
        "Savings suffer inflation while bank credit stays stable in value"
      ],
      explanation: "Only when someone foregoes consumption are bricks, steel, and labor freed for new factories. Credit out of thin air distorts that reality.",
      exp: "Only when someone foregoes consumption are bricks, steel, and labor freed for new factories. Credit out of thin air distorts that reality."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "Alongside scholarship, what real-world political role did Eugen von Böhm-Bawerk play in Austria-Hungary?",
      a: [
        "Finance minister and architect of the gold-backed krone standard",
        "Central bank president who banned private gold ownership",
        "Foreign minister negotiating free-trade treaties",
        "Justice minister reforming Austrian corporate law"
      ],
      explanation: "As finance minister, Böhm-Bawerk defended the public budget with iron discipline against waste and secured the gold currency.",
      exp: "As finance minister, Böhm-Bawerk defended the public budget with iron discipline against waste and secured the gold currency."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "Which associate of Mises and Hayek founded the renowned Foundation for Economic Education (FEE) in the U.S.?",
      a: [
        "Leonard Read",
        "Henry Hazlitt",
        "Frank Chodorov",
        "Garet Garrett"
      ],
      explanation: "In 'I, Pencil', Read brilliantly showed that no single person on Earth knows how to make even an ordinary pencil alone.",
      exp: "In 'I, Pencil', Read brilliantly showed that no single person on Earth knows how to make even an ordinary pencil alone."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "What do Austrians mean by 'regressive expectations' during an oncoming hyperinflation?",
      a: [
        "Panic-driven flight out of the crumbling currency into real tangible goods",
        "A sudden bank run on deposits during early recessions",
        "Rapid buying of gold certificates via online brokers",
        "Emigration of skilled workers to low-tax countries"
      ],
      explanation: "Once citizens realize the printing press will never stop, they frantically buy any goods—causing paper money to collapse abruptly.",
      exp: "Once citizens realize the printing press will never stop, they frantically buy any goods—causing paper money to collapse abruptly."
    },
    {
      cat: "austrian",
      diff: "pro",
      q: "Why do Austrian economists view Gross Domestic Product (GDP) as a misleading gauge of prosperity?",
      a: [
        "It counts government spending as wealth and omits intermediate production stages",
        "Major banks deliberately use it to manipulate stock prices",
        "It measures only agricultural output and mining",
        "It ignores cross-border exports of manufactured goods"
      ],
      explanation: "If a storm wrecks a thousand roofs, repairs push GDP upward—yet people's real wealth actually fell.",
      exp: "If a storm wrecks a thousand roofs, repairs push GDP upward—yet people's real wealth actually fell."
    },
    {
      cat: "debatte",
      diff: "easy",
      q: "What does the famous 'Cantillon effect' describe when new money is created?",
      a: [
        "New money benefits early recipients at the expense of later ones",
        "Money creation raises all prices evenly for every citizen instantly",
        "Interest rates fall permanently to zero percent as money grows",
        "Small savers benefit more from inflation than major investors"
      ],
      explanation: "Richard Cantillon noticed that early recipients (state, big banks) buy at old prices, while the public sees the money only after prices have risen.",
      exp: "Richard Cantillon noticed that early recipients (state, big banks) buy at old prices, while the public sees the money only after prices have risen."
    },
    {
      cat: "debatte",
      diff: "easy",
      q: "What lesson does Frédéric Bastiat's famous parable of the 'broken window' illustrate?",
      a: [
        "Destruction creates no wealth because funds are diverted from other uses",
        "Repairs permanently stimulate the economy and grow total wealth",
        "Glaziers are the main drivers of economic booms",
        "Natural disasters are always a net gain for national economies"
      ],
      explanation: "We see the glazier earning money ('what is seen'), but miss the tailor from whom the baker would otherwise have bought a suit ('what is not seen').",
      exp: "We see the glazier earning money ('what is seen'), but miss the tailor from whom the baker would otherwise have bought a suit ('what is not seen')."
    },
    {
      cat: "debatte",
      diff: "easy",
      q: "Which phrase did Joseph Schumpeter coin for continual economic renewal through entrepreneurial innovation?",
      a: [
        "Creative destruction",
        "Permanent disruption",
        "Dynamic evolution",
        "Dialectical progress"
      ],
      explanation: "Old industries (like horse carriages or typewriters) give way so capital and labor can flow into superior innovations.",
      exp: "Old industries (like horse carriages or typewriters) give way so capital and labor can flow into superior innovations."
    },
    {
      cat: "debatte",
      diff: "easy",
      q: "What is Nobel laureate Milton Friedman's famous quote about the cause of inflation?",
      a: [
        "'Inflation is always and everywhere a monetary phenomenon'",
        "'Inflation is the inevitable side effect of economic growth'",
        "'Inflation is caused by greedy grocers and speculators'",
        "'Inflation can be permanently defeated with price controls'"
      ],
      explanation: "Prices can only climb broadly and persistently when the money supply expands faster than the supply of goods.",
      exp: "Prices can only climb broadly and persistently when the money supply expands faster than the supply of goods."
    },
    {
      cat: "debatte",
      diff: "easy",
      q: "What is meant by the 'tragedy of the commons' in environmental economics?",
      a: [
        "Freely accessible shared resources without property rights get overused",
        "Freely accessible goods without ownership are recklessly depleted",
        "Farming communities never agree on how to share pastureland",
        "Forests should fundamentally never become private property"
      ],
      explanation: "What belongs to everyone belongs to no one and gets overexploited (e.g., overfishing oceans); clear ownership incentivizes stewardship.",
      exp: "What belongs to everyone belongs to no one and gets overexploited (e.g., overfishing oceans); clear ownership incentivizes stewardship."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What does the famous Coase Theorem (after Ronald Coase) say about externalities and disputes?",
      a: [
        "With clear property rights, parties efficiently bargain over externalities themselves",
        "The state must regulate every neighborly dispute by statute",
        "Environmental harm can only be prevented with steep punitive taxes",
        "Large corporations always win lawsuits against citizens"
      ],
      explanation: "Fisherman or factory owner: if both know who holds the legal right, they can negotiate compensation toward the most efficient outcome.",
      exp: "Fisherman or factory owner: if both know who holds the legal right, they can negotiate compensation toward the most efficient outcome."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What core insight did James M. Buchanan's Public Choice Theory establish?",
      a: [
        "Politicians and bureaucrats act out of self-interest, not pure altruism",
        "Bureaucrats always optimize the welfare of the weakest citizens",
        "Civil servants voluntarily shrink their own budgets",
        "Laws always mirror the objective will of the majority"
      ],
      explanation: "Public Choice stripped away the myth of the benevolent state: politicians trade fiscal favors for votes.",
      exp: "Public Choice stripped away the myth of the benevolent state: politicians trade fiscal favors for votes."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What did Thomas Sowell mean by his famous remark about 'solutions' in economics?",
      a: [
        "'There are no solutions; there are only trade-offs'",
        "'The state can solve every social problem through legislation'",
        "'Equality of outcome matters more than equality before the law'",
        "'Growth depends mainly on state education programs'"
      ],
      explanation: "Every policy imposes costs and downsides elsewhere. Promising perfection ignores the reality of scarcity.",
      exp: "Every policy imposes costs and downsides elsewhere. Promising perfection ignores the reality of scarcity."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What does the Laffer Curve illustrate in tax policy?",
      a: [
        "Overly high tax rates cut revenue because earners pull back or avoid them",
        "Tax cuts always cause permanent state bankruptcy",
        "A zero-percent tax rate maximizes government revenue",
        "Corporations always pay the exact same amount regardless of rate"
      ],
      explanation: "At 0% tax the state collects nothing; at 100% nobody works legally. Between them lies a peak beyond which higher rates backfire.",
      exp: "At 0% tax the state collects nothing; at 100% nobody works legally. Between them lies a peak beyond which higher rates backfire."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What is meant by 'moral hazard' in financial economics?",
      a: [
        "Taking reckless risks because third parties absorb any losses",
        "Insurers refusing to cover damages caused by negligence",
        "Wealthy citizens feeling a moral duty toward charity",
        "Default risk triggered by extremely high base rates"
      ],
      explanation: "When big banks know they are 'too big to fail' and will be bailed out, they gamble recklessly—private profits, socialized losses.",
      exp: "When big banks know they are 'too big to fail' and will be bailed out, they gamble recklessly—private profits, socialized losses."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What did Nobel laureate Elinor Ostrom demonstrate in her studies of common-pool resources?",
      a: [
        "Local communities often govern commons sustainably through self-made rules",
        "Only central state agencies can effectively stop environmental collapse",
        "Common ownership always destroys ecosystems without exception",
        "Water rights must be privatized and sold to corporations worldwide"
      ],
      explanation: "Ostrom documented Swiss Alpine farmers and Spanish irrigation guilds cooperating successfully for centuries without state takeover.",
      exp: "Ostrom documented Swiss Alpine farmers and Spanish irrigation guilds cooperating successfully for centuries without state takeover."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What does 'rent-seeking' describe in political science and economics?",
      a: [
        "Interest groups lobbying for state privileges or subsidies rather than creating value",
        "For-profit leasing of urban apartments at inflated rents",
        "Long-term investing in safe fixed-rate government bonds",
        "Speculating on soaring land prices in booming cities"
      ],
      explanation: "Instead of building better products, firms spend millions on lobbyists to block rivals through regulation.",
      exp: "Instead of building better products, firms spend millions on lobbyists to block rivals through regulation."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "Why do rent controls lead to housing shortages according to broad economic consensus?",
      a: [
        "They make new construction unprofitable, shrink supply, and lock in existing leases",
        "They sharply lower construction costs for new apartments",
        "They create dramatic vacancies of affordable housing",
        "They favor wealthy tenants searching for luxury villas"
      ],
      explanation: "Swedish economist Assar Lindbeck famously quipped that rent control is the best way to destroy a city next to bombing.",
      exp: "Swedish economist Assar Lindbeck famously quipped that rent control is the best way to destroy a city next to bombing."
    },
    {
      cat: "debatte",
      diff: "mid",
      q: "What did Adam Smith mean by the metaphor of the market's 'invisible hand'?",
      a: [
        "That self-interest in markets unintentionally promotes society's welfare",
        "That the state should secretly steer and regulate markets",
        "That monopolies voluntarily cut prices for customers' benefit",
        "That speculators covertly manipulate stock-exchange prices"
      ],
      explanation: "To earn money, an entrepreneur must offer useful goods to customers—channeling self-interest into the common good.",
      exp: "To earn money, an entrepreneur must offer useful goods to customers—channeling self-interest into the common good."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What does Gresham's Law state about good money versus bad money?",
      a: [
        "Bad money drives out good money when exchange rates are legally fixed",
        "Bad money displaces good money under legally fixed exchange rates",
        "Citizens prefer spending good money in everyday transactions",
        "Paper currencies keep their value permanently against precious metals"
      ],
      explanation: "If the law forces worn coins to trade at par with full-weight gold coins, citizens hoard the gold and spend the worse coins.",
      exp: "If the law forces worn coins to trade at par with full-weight gold coins, citizens hoard the gold and spend the worse coins."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "How does Freiburg School 'ordoliberalism' (Walter Eucken) differ from pure laissez-faire capitalism?",
      a: [
        "The state sets strict framework rules against cartels without steering the market",
        "The state takes over key industries like rail and energy completely",
        "There are no laws or courts governing economic matters at all",
        "Prices and wages are dictated annually by a government commission"
      ],
      explanation: "Eucken advocated 'rule-based order rather than interventionism': the state lays the roads and rules without playing the game itself.",
      exp: "Eucken advocated 'rule-based order rather than interventionism': the state lays the roads and rules without playing the game itself."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What does Eugene Fama's Efficient Market Hypothesis (EMH) claim?",
      a: [
        "Stock prices always reflect all publicly available information",
        "Chart analysis guarantees above-average long-term profits",
        "Markets are irrational and completely detached from company values",
        "Insider trading is technically impossible on modern exchanges"
      ],
      explanation: "Because millions of traders react instantly to news, new information is priced in right away—consistently beating the market is tough.",
      exp: "Because millions of traders react instantly to news, new information is priced in right away—consistently beating the market is tough."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What is the core argument of Mancur Olson's 'Logic of Collective Action' on minority influence?",
      a: [
        "Small, well-organized groups win special privileges over dispersed majorities",
        "Large mass movements always dominate legislation",
        "Minorities are always disadvantaged in parliamentary democracies",
        "Lobby groups represent solely the public interest"
      ],
      explanation: "Each taxpayer loses only a few euros to a farm subsidy so few protest, whereas the handful of beneficiaries lobby fiercely to keep it.",
      exp: "Each taxpayer loses only a few euros to a farm subsidy so few protest, whereas the handful of beneficiaries lobby fiercely to keep it."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What does Nobel laureate Robert Lucas's 'Lucas critique' argue about macro-policy models?",
      a: [
        "People rationally adapt their behavior to changed government policies",
        "Economic forecasts are 100% reliable thanks to computer models",
        "Monetary policy has zero effect on real economic output",
        "Consumers react completely unpredictably to tax changes"
      ],
      explanation: "If a central bank tries creating jobs via inflation, workers catch on and demand higher wages immediately—wiping out the illusion.",
      exp: "If a central bank tries creating jobs via inflation, workers catch on and demand higher wages immediately—wiping out the illusion."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What did philosopher Robert Nozick argue with his famous 'Wilt Chamberlain' thought experiment?",
      a: [
        "Voluntary exchanges disrupt any preset state-enforced equal distribution",
        "Athletes should earn at most the minimum wage for games",
        "Basketball teams must be nationalized to keep tickets cheap",
        "Unequal ticket prices impoverish sports fans"
      ],
      explanation: "If millions voluntarily pay 25 cents to watch Chamberlain play, he grows rich—restoring equality would require banning liberty.",
      exp: "If millions voluntarily pay 25 cents to watch Chamberlain play, he grows rich—restoring equality would require banning liberty."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What defines 'zombie firms' during a prolonged low-interest-rate era?",
      a: [
        "Unprofitable companies kept artificially alive by ultra-cheap credit",
        "Companies running automated software only at night",
        "Corporations relaunched under a new name after bankruptcy",
        "Firms more than fifty percent owned by the state"
      ],
      explanation: "Ultra-low rates stall healthy market clearing, trapping capital and workers inside weak firms instead of productive ones.",
      exp: "Ultra-low rates stall healthy market clearing, trapping capital and workers inside weak firms instead of productive ones."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What is meant by 'regulatory capture'?",
      a: [
        "Big corporations dominating regulators to keep smaller rivals out",
        "Police taking over management of insolvent major banks",
        "Ministries seizing company archives for tax audits",
        "Companies being taken over by hostile unions"
      ],
      explanation: "Heavy compliance hits startups far harder than incumbents—allowing giants to wield red tape as a moat against challengers.",
      exp: "Heavy compliance hits startups far harder than incumbents—allowing giants to wield red tape as a moat against challengers."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What does the 'tragedy of the commons' describe in digital open-source debates?",
      a: [
        "Corporations relying on open-source libraries without contributing back",
        "Servers crashing from too many simultaneous downloads",
        "Rival developers stealing proprietary source code",
        "Governments outlawing free open-source software"
      ],
      explanation: "When thousands of firms depend on unpaid open-source maintainers without supporting them, critical security gaps loom.",
      exp: "When thousands of firms depend on unpaid open-source maintainers without supporting them, critical security gaps loom."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What critique did Friedrich von Wieser raise regarding marginal utility, even though he coined the term?",
      a: [
        "Prices reflect ability to pay, not existential need",
        "Marginal utility can be computed to ten decimal places",
        "Luxury goods deliver identical marginal utility to everyone",
        "Water is more valuable than diamonds and should cost more"
      ],
      explanation: "A wealthy buyer pays lavishly for a delicacy while a poor buyer struggles for bread—markets measure exchange value, not ethical urgency.",
      exp: "A wealthy buyer pays lavishly for a delicacy while a poor buyer struggles for bread—markets measure exchange value, not ethical urgency."
    },
    {
      cat: "debatte",
      diff: "pro",
      q: "What is the point of Frédéric Bastiat's 1845 'Candlemakers' Petition' satire on protectionism and free trade?",
      a: [
        "Candlemakers demand blocking out the sun to stop free-light competition",
        "Miners demand banning electric lighting in factories",
        "Artisans seek state subsidies for expensive beeswax",
        "Merchants protest cheap overseas whale-oil imports"
      ],
      explanation: "Bastiat's satire showed that tariffs against cheap imports are as absurd as nailing shut windows to block the sun.",
      exp: "Bastiat's satire showed that tariffs against cheap imports are as absurd as nailing shut windows to block the sun."
    }
  ];

  if (window.ArcadeQuizEngine && typeof window.ArcadeQuizEngine.registerBankEn === "function") {
    window.ArcadeQuizEngine.registerBankEn("politics", DATA);
  } else {
    window.ARCADE_QUIZ_BANKS_EN = window.ARCADE_QUIZ_BANKS_EN || {};
    window.ARCADE_QUIZ_BANKS_EN["politics"] = DATA;
  }
})();
