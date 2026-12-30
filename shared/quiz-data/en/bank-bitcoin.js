(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;
  window.ArcadeQuizEngine.registerBankEn('bitcoin', [
    {
      q: "What does Bitcoin's UTXO (Unspent Transaction Output) model mean in everyday terms?",
      a: [
        "Balances consist of discrete spendable coin chunks that produce change outputs",
        "Balances are tracked like an Excel spreadsheet of running account totals",
        "Every user holds a fixed bank-style account with a daily spending cap",
        "Bitcoins exist as sequential serial numbers stored on floppy disks"
      ],
      exp: "If you own 1 BTC, you actually control a 1 BTC UTXO. Spending 0.2 BTC consumes the entire 1 BTC output and sends a 0.8 BTC change UTXO back to you."
    },
    {
      q: "Which cryptographic hash function sits at the heart of Bitcoin's Proof-of-Work and block chaining?",
      a: [
        "Double SHA-256",
        "MD5 with a 128-bit hash",
        "RSA-4096 using large prime numbers",
        "Scrypt with memory-hard hashing"
      ],
      exp: "Bitcoin applies SHA-256 twice in a row (SHA-256(SHA-256(data))) to guard against length-extension attacks."
    },
    {
      q: "How many satoshis make up a single whole Bitcoin?",
      a: [
        "100,000,000 satoshis",
        "1,000,000 satoshis",
        "1,000,000,000 satoshis",
        "10,000 satoshis"
      ],
      exp: "Each Bitcoin is divisible to 8 decimal places—the smallest base unit on the blockchain is one satoshi (0.00000001 BTC)."
    },
    {
      q: "What is the \"mempool\" inside a Bitcoin Full Node?",
      a: [
        "The in-memory waiting room for unconfirmed transactions",
        "A secure vault storing deleted wallet passwords",
        "The registry of all miners active over the past 24 hours",
        "A permanent archive of every spam payment ever rejected"
      ],
      exp: "Miners prioritize transactions from the mempool that pay the highest fee rate per vByte to include in the next block."
    },
    {
      q: "What technical change did the 2017 Segregated Witness (SegWit) upgrade introduce to Bitcoin blocks?",
      a: [
        "Signature data was separated out, effectively increasing block capacity",
        "The maximum block size was raised to a fixed 32 megabytes",
        "Transactions without an attached ID number were banned",
        "Proof-of-Work was replaced by Proof-of-Stake"
      ],
      exp: "SegWit moved signature data into a witness structure, introduced block weight (4 million weight units), and laid the foundation for the Lightning Network."
    },
    {
      q: "Which signature scheme did the 2021 Taproot upgrade introduce so complex multisig transactions look just like simple payments?",
      a: [
        "Schnorr signatures and MAST for better privacy and efficiency",
        "Raising Bitcoin's maximum supply cap to 42 million coins",
        "Mandatory linking of every Bitcoin address to an email account",
        "A ban on decentralized mining using home computers"
      ],
      exp: "Schnorr signatures enable MuSig2: multiple parties cooperatively produce a single standard-looking signature, saving block space and boosting privacy."
    },
    {
      q: "What does the \"RBF\" (Replace-by-Fee) feature allow for a Bitcoin transaction stuck in the mempool?",
      a: [
        "Replacing an unconfirmed transaction with a higher-fee version to speed it up",
        "Canceling an accidentally sent payment within 24 hours",
        "Miners automatically deleting faulty transactions while keeping the fee",
        "Automatically doubling and rebating the transaction fee when prices rise"
      ],
      exp: "By offering a higher fee using the same inputs, full nodes replace the old transaction in the mempool so miners confirm it faster."
    },
    {
      q: "Why is Bitcoin's scripting language \"Bitcoin Script\" intentionally not Turing-complete (no arbitrary loops)?",
      a: [
        "To prevent infinite loops and denial-of-service attacks on validating nodes",
        "Because Satoshi Nakamoto ran out of time to implement loops in C++",
        "Because quantum computers could crack Turing-complete scripts in seconds",
        "To legally prohibit mathematical division on the blockchain"
      ],
      exp: "If Bitcoin allowed unconstrained loops (like Ethereum's Solidity), an attacker could broadcast an infinite loop that stalls validating nodes worldwide."
    },
    {
      q: "What is the purpose of the \"Merkle Tree\" (hash tree) in a Bitcoin block header?",
      a: [
        "It summarizes thousands of transactions into a single compact 32-byte root hash",
        "It stores the IP addresses of all global mining pools in an encrypted list",
        "It estimates miners' electricity costs for the upcoming difficulty period",
        "It distributes the block reward automatically across all connected Lightning nodes"
      ],
      exp: "Thanks to the Merkle root, a lightweight smartphone (SPV client) can mathematically verify that a transaction is included in a block using just a handful of hashes."
    },
    {
      q: "Which prefix identifies a modern native SegWit (Bech32) Bitcoin address?",
      a: [
        "bc1q...",
        "1BvBM...",
        "3J98t...",
        "bc1p..."
      ],
      exp: "bc1q addresses are all lowercase, include built-in error detection (BCH checksum), and save significantly on fees compared to legacy addresses starting with 1."
    },
    {
      q: "What is the \"CPFP\" (Child Pays for Parent) technique for unconfirmed transactions?",
      a: [
        "Spending an unconfirmed output with a high fee so miners confirm the stuck parent too",
        "Splitting a stuck payment into two smaller transactions sent to separate mining pools",
        "Requesting a refund from full nodes after an unconfirmed transaction times out",
        "Borrowing extra fee credits from a hardware wallet's backup passphrase"
      ],
      exp: "Miners want to collect the lucrative fee on the follow-up transaction (child)—which they can only claim by mining the stuck parent transaction alongside it."
    },
    {
      q: "Which elliptic curve does Bitcoin use to derive public keys from private keys?",
      a: [
        "secp256k1 (Koblitz curve)",
        "ed25519 (Edwards curve)",
        "RSA-4096 (prime factorization)",
        "NIST P-256 (NSA standard curve)"
      ],
      exp: "Satoshi chose the Koblitz curve secp256k1—many cryptographers suspect because, unlike NIST curves, it contains no suspicious unexplained constants chosen by the NSA."
    },
    {
      q: "What was \"Transaction Malleability,\" which SegWit finally fixed?",
      a: [
        "Signatures could be subtly altered before confirmation, changing the transaction ID (TXID)",
        "Hackers could retroactively double the amount of an unconfirmed transaction",
        "Oversized blocks could split the blockchain permanently into two separate chains",
        "Miners could redirect transactions to different addresses without the sender knowing"
      ],
      exp: "Malleability made chains of unconfirmed transactions unreliable—fixing it was what finally made the Lightning Network safe to build."
    },
    {
      q: "Exactly how many bytes long is a Bitcoin block header?",
      a: [
        "Exactly 80 bytes (version, hashes, timestamp, target, and nonce)",
        "Exactly 1 megabyte, matching the original block-size limit",
        "Roughly 4 kilobytes, matching the Apollo 11 lunar module's RAM",
        "Exactly 256 bits, matching a single SHA-256 hash"
      ],
      exp: "Version (4B) + Previous Block Hash (32B) + Merkle Root (32B) + Timestamp (4B) + Bits/Difficulty (4B) + Nonce (4B) = exactly 80 bytes."
    },
    {
      q: "What happens if you accidentally send Bitcoin to a valid address whose private key nobody in the world possesses?",
      a: [
        "Those bitcoins are permanently lost forever and can never be moved by anyone",
        "They automatically bounce back to the sender's wallet after 100 blocks",
        "Miners split the stranded bitcoins among themselves as an extra fee",
        "Creator Satoshi Nakamoto holds a master key to recover lost coins"
      ],
      exp: "There is no customer support on the blockchain: without the matching private key, nobody can produce a valid cryptographic signature."
    },
    {
      q: "Which prefix identifies the newest Taproot addresses on the Bitcoin blockchain?",
      a: [
        "bc1p... (BIP341)",
        "bc1q... (BIP173)",
        "1A1zP... (Legacy)",
        "342ft... (P2SH)"
      ],
      exp: "bc1p stands for SegWit version 1 (Taproot)—these addresses use 32-byte Schnorr outputs for state-of-the-art privacy and scalability."
    },
    {
      q: "What does the Bitcoin Script opcode \"OP_CHECKLOCKTIMEVERIFY\" (CLTV, BIP65) enable?",
      a: [
        "Locking an output so it cannot be spent until a specific block height or timestamp",
        "Wiping a hardware wallet's private key after three wrong PIN attempts",
        "Automatically adjusting the transaction fee to match Bitcoin's market price",
        "Releasing a payment only when three out of five parties sign simultaneously"
      ],
      exp: "CLTV allows funds to be cryptographically time-locked—a vital building block for timelocks, escrow contracts, and payment channels."
    },
    {
      q: "What is the fundamental difference between a \"Full Node\" and a \"Miner\"?",
      a: [
        "Full nodes verify and enforce every consensus rule; miners assemble and hash candidate blocks",
        "Miners hold users' wallet balances; full nodes calculate the network's hashrate",
        "Full nodes collect the block reward; miners volunteer compute for free",
        "Miners vote to approve software updates; full nodes passively obey them"
      ],
      exp: "Miners do not dictate Bitcoin's rules—tens of thousands of independent full nodes worldwide enforce them and immediately reject any invalid block."
    },
    {
      q: "Why is Bitcoin's average target block interval set to 10 minutes?",
      a: [
        "To give nodes around the globe enough time to propagate new blocks reliably",
        "Because traditional bank wire transfers also take ten minutes on average",
        "Because ASIC mining hardware needs to cool down every ten minutes",
        "Because Satoshi Nakamoto picked the number randomly by rolling dice"
      ],
      exp: "If blocks arrived every 5 seconds, competing blocks would constantly collide—giving huge mining farms an unfair latency advantage."
    },
    {
      q: "What is the mathematically enforced maximum number of Bitcoins that will ever exist?",
      a: [
        "Just under 21 million bitcoins (precisely 20,999,999.9769 BTC)",
        "An unlimited supply with a fixed annual inflation rate of two percent",
        "Exactly 100 million bitcoins, matching the 100 million satoshis per coin",
        "Exactly 18.5 million bitcoins, all of which have already been mined"
      ],
      exp: "Because the block subsidy halves every 210,000 blocks, the geometric series converges strictly at 21 million BTC."
    },
    {
      q: "At what interval does the legendary Bitcoin halving occur?",
      a: [
        "Every 210,000 blocks (roughly every four years on average)",
        "Promptly at midnight on the first day of every leap year",
        "Whenever global mining computing power doubles",
        "Every 100,000 blocks following a vote by core developers"
      ],
      exp: "Halvings follow block height rather than a calendar: at blocks 210,000, 420,000, 630,000, 840,000, and so on, the subsidy is cut in half."
    },
    {
      q: "What exactly is a Bitcoin miner searching for during Proof-of-Work?",
      a: [
        "A nonce that makes the block header's SHA-256 hash fall below the target value",
        "A mathematical prime-number pattern longer than one thousand decimal digits",
        "The exact GPS coordinates of the nearest mainframe connected to the network",
        "An unsolved chess puzzle pulled from a global historical database"
      ],
      exp: "Mining works like a giant global lottery: trying trillions of values per second until someone finds a hash with enough leading zeros."
    },
    {
      q: "How often does the Bitcoin network automatically recalibrate its mining difficulty (Difficulty Adjustment)?",
      a: [
        "Every 2,016 blocks (roughly every two weeks)",
        "In real time after every single block is found",
        "Once per calendar year on the anniversary of the Genesis Block",
        "Only during extreme price swings exceeding thirty percent"
      ],
      exp: "If the previous 2,016 blocks took less than two weeks, difficulty rises; if they took longer, it drops—keeping the pace near ~10 minutes."
    },
    {
      q: "What happens to Bitcoin's operation if 80% of all miners worldwide suddenly lose power at once?",
      a: [
        "Blocks arrive more slowly until difficulty adjusts after at most 2,016 blocks",
        "The entire network collapses and all wallet balances are permanently erased",
        "Transaction fees immediately fall to zero because competition disappears",
        "The remaining nodes must manually launch a brand-new blockchain via hard fork"
      ],
      exp: "Exactly this happened during China's May 2021 mining ban: over 50% of hashrate vanished overnight, yet Bitcoin kept ticking without interruption."
    },
    {
      q: "Why is a \"51% attack\" often misunderstood, and what can an attacker with 51% of hashrate NOT do?",
      a: [
        "They cannot steal others' coins, crack private keys, or change consensus rules",
        "They can create unlimited new bitcoins out of thin air and send them to themselves",
        "They can reset and freeze every user's account balance worldwide to zero",
        "They can raise the 21-million coin supply cap to any number they like"
      ],
      exp: "Every full node independently enforces signatures and consensus rules. A 51% miner can only reorganize recent blocks (double-spend their own coins) or censor transactions."
    },
    {
      q: "What makes up a miner's total revenue for each valid block found?",
      a: [
        "The fixed block subsidy plus all transaction fees inside the block",
        "Exclusively voluntary tips donated by users",
        "A fixed monthly stipend paid by the Bitcoin Foundation",
        "Interest earned by staking previously mined bitcoins"
      ],
      exp: "As the block subsidy eventually approaches zero, transaction fees alone will fund the mining security of the Bitcoin network."
    },
    {
      q: "What is an \"ASIC\" in modern Bitcoin mining?",
      a: [
        "A specialized microchip engineered exclusively for SHA-256 calculations",
        "A high-end graphics card designed for demanding 3D video games",
        "A quantum processor built to decrypt digital signatures",
        "An optical sensor used to monitor server-room temperatures"
      ],
      exp: "ASIC stands for Application-Specific Integrated Circuit—ordinary CPUs and GPUs have stood no chance in Bitcoin mining since 2013."
    },
    {
      q: "What does \"methane flaring\" mitigation refer to in modern sustainable Bitcoin mining?",
      a: [
        "Using otherwise flared oilfield waste gas to generate electricity on-site",
        "Burning scrap tires in power plants located next to large mining farms",
        "Using biogas digesters to refrigerate underground server rooms",
        "Harvesting electricity from geothermal deep-ocean currents"
      ],
      exp: "Associated gas that would otherwise be flared or vented into the atmosphere powers mobile mining containers while cutting greenhouse gas emissions."
    },
    {
      q: "How large was the initial block subsidy (reward) when Bitcoin launched in 2009?",
      a: [
        "50 BTC per block",
        "25 BTC per block",
        "100 BTC per block",
        "12.5 BTC per block"
      ],
      exp: "From 2009 to 2012 the reward was 50 BTC per block, then 25, then 12.5, then 6.25—and since April 2024 it stands at 3.125 BTC."
    },
    {
      q: "What is the special first transaction in every Bitcoin block that mints new coins?",
      a: [
        "Coinbase transaction",
        "Genesis block transaction",
        "Root transaction",
        "Mining transaction"
      ],
      exp: "The coinbase transaction has no prior inputs—it is where the block's finder awards themselves the block subsidy plus all transaction fees."
    },
    {
      q: "What major decentralization benefit does the \"Stratum V2\" mining pool protocol introduce?",
      a: [
        "Individual miners can build their own block templates instead of relying on the pool operator",
        "Mining electricity costs are cut in half through software compression",
        "Blocks achieve worldwide confirmation in under five seconds",
        "Transactions can be settled without paying any network fees"
      ],
      exp: "Traditionally pool operators decide which transactions go into a block—Stratum V2 hands transaction selection back to thousands of individual miners."
    },
    {
      q: "Around what year is the very last satoshi expected to be mined?",
      a: [
        "Around the year 2140",
        "As early as 2032",
        "In the year 2050",
        "Not until 2250"
      ],
      exp: "Across 32 halvings, the final fraction of a Bitcoin will be issued around 2140—afterward, miner revenue will come 100% from transaction fees."
    },
    {
      q: "What does the term \"hashrate\" measure on the Bitcoin network?",
      a: [
        "The estimated number of SHA-256 hash computations performed by all miners per second",
        "The average internet bandwidth of nodes connected to the network",
        "The number of newly generated Bitcoin addresses created each hour",
        "The combined hard-drive capacity of all connected full nodes worldwide"
      ],
      exp: "Bitcoin's hashrate now exceeds 600 exahashes per second—that is 600 quintillion calculations performed globally every single second."
    },
    {
      q: "Why does cutting total hashrate in half NOT permanently cut Bitcoin's issuance rate in half?",
      a: [
        "The difficulty adjustment automatically lowers the hashing threshold",
        "Central banks spin up backup mining computers to stabilize the network",
        "The block size automatically doubles to make up for lost time",
        "The network freezes all transactions until the market price recovers"
      ],
      exp: "Bitcoin's issuance schedule is self-regulating: no matter how much or how little mining power participates, new BTC supply stays strictly on schedule."
    },
    {
      q: "What is an \"orphan block\" (stale block) on the Bitcoin blockchain?",
      a: [
        "A valid block that ultimately lost out to a competing longer chain",
        "A block mined completely empty with zero user transactions",
        "A block containing a corrupted checksum in its block header",
        "A block whose miner never showed up to claim the reward"
      ],
      exp: "When two miners find valid blocks almost simultaneously, the chain briefly forks—whichever branch gets the next block wins, and the other is discarded."
    },
    {
      q: "Why is Bitcoin mining often described as a \"buyer of last resort\" for renewable energy?",
      a: [
        "Miners can locate anywhere and buy surplus power that would otherwise go wasted",
        "Miners receive direct government subsidies for building hydroelectric dams",
        "Miners buy up old coal-fired plants specifically to shut them down",
        "Miners sign binding contracts to consume expensive peak-hour electricity"
      ],
      exp: "Remote wind and hydro plants often generate power that grids cannot transport—Bitcoin miners convert that stranded energy directly into economic value."
    },
    {
      q: "What happens if a rogue miner tries to pay themselves 10 BTC instead of 3.125 BTC in the coinbase transaction?",
      a: [
        "Independent full nodes immediately reject the block as invalid",
        "The miner receives an official warning from the Bitcoin developer team",
        "The miner's existing wallet balance is permanently confiscated by the network",
        "Other miners automatically patch the faulty block and keep mining"
      ],
      exp: "Consensus rules are uncompromising: even if 99% of miners backed an invalid block, every full node would toss it straight into the trash."
    },
    {
      q: "Why does Bitcoin mining physically require significant amounts of electricity in the first place?",
      a: [
        "Thermodynamic work anchors digital security firmly in physical reality",
        "The high power draw is designed to heat municipal data centers",
        "The network cools its servers through a controlled flow of electricity",
        "High energy use prevents software bugs from appearing in the codebase"
      ],
      exp: "Proof-of-Work ties information to thermodynamics: rewriting history would require expending more real-world energy than the entire honest network combined."
    },
    {
      q: "What is the Lightning Network in relation to Bitcoin's main blockchain?",
      a: [
        "A decentralized Layer-2 network for near-instant, low-fee off-chain payments",
        "A separate rival blockchain with its own speculative utility token",
        "A centralized payment processor similar to PayPal for Bitcoin",
        "A cloud backup service for storing hardware wallet keys"
      ],
      exp: "The Lightning Network can handle millions of payments per second off-chain, using Bitcoin's base layer only to open and close channels."
    },
    {
      q: "What do the famous 12 or 24 words of a seed phrase (BIP-39) represent?",
      a: [
        "A human-readable encoding of the master secret that derives all wallet keys and addresses",
        "Random filler text used to encrypt outgoing email notifications",
        "A list of login passwords for various cryptocurrency exchanges",
        "A directory of your most frequently used contacts' wallet addresses"
      ],
      exp: "From those 12 or 24 words chosen from the standardized 2,048-word BIP-39 list, an endless hierarchy of keys and addresses can be mathematically derived."
    },
    {
      q: "What is the core cryptographic construct that makes multi-hop payments across the Lightning Network trustless?",
      a: [
        "HTLC (Hash Time Locked Contract)",
        "ECDSA (Elliptic Curve Digital Signature)",
        "MAST (Merkelized Alternative Script Trees)",
        "SPV (Simplified Payment Verification)"
      ],
      exp: "An HTLC guarantees an atomic outcome: either the secret preimage is revealed in time and funds move, or both parties automatically get their money back."
    },
    {
      q: "What does the optional \"passphrase\" (often called the 25th word) do on a BIP-39 wallet backup?",
      a: [
        "It derives an entirely separate hidden wallet, adding plausible deniability against coercion",
        "It noticeably speeds up transaction confirmation times on the network",
        "It exempts your transactions from standard miner network fees",
        "It automatically doubles the value of held bitcoins during bull runs"
      ],
      exp: "Every different passphrase unlocks a completely distinct set of addresses—an attacker has no way to tell whether another hidden wallet even exists."
    },
    {
      q: "What is the job of a \"watchtower\" in the Lightning Network?",
      a: [
        "Monitoring the blockchain for outdated channel states and punishing cheat attempts",
        "Connecting Lightning nodes to cellular towers during power blackouts",
        "Forecasting future on-chain transaction fee spikes",
        "Holding users' private keys on hardened third-party security servers"
      ],
      exp: "If a channel partner tries to broadcast an old state while you're offline, the watchtower submits a penalty revocation transaction and protects your funds."
    },
    {
      q: "What does the famous Bitcoin community motto \"Not your keys, not your coins\" mean?",
      a: [
        "Without controlling your own private keys, you only hold an IOU promise from a custodian",
        "Coins must physically be stored on dedicated USB flash drives at all times",
        "Private keys may only be written in ink on archival paper",
        "Without government-issued ID you lose legal ownership of your bitcoins"
      ],
      exp: "Collapses like Mt. Gox and FTX proved the lesson harshly: only self-custody (non-custodial wallets) shields you from fraud and exchange bankruptcies."
    },
    {
      q: "What is a \"multisig wallet\" (such as 2-of-3), and what security advantage does it provide?",
      a: [
        "At least 2 of 3 independent keys must sign before funds can be spent",
        "Two different people must verbally confirm the transfer amount simultaneously",
        "Every transaction requires three separate approvals from a commercial bank",
        "Private keys are automatically regenerated from scratch every two months"
      ],
      exp: "Even if one key is lost or stolen, your funds stay safe and accessible—multisig is the gold standard for corporate treasuries and large holdings."
    },
    {
      q: "What advantage does \"PSBT\" (Partially Signed Bitcoin Transactions, BIP174) offer?",
      a: [
        "Transactions can be signed completely offline on air-gapped signing devices",
        "Transactions become 100% untraceable and leave no blockchain footprint",
        "Transfers are executed with zero transaction fees",
        "Sent payments can be reversed at any time within 24 hours"
      ],
      exp: "PSBT cleanly separates building, coordinating, and signing—so an air-gapped hardware wallet never touches the internet, signing via QR code or SD card."
    },
    {
      q: "What sets a true \"hardware wallet\" (like BitBox02, Trezor, or Coldcard) apart from a mobile phone app?",
      a: [
        "The private key never leaves the dedicated hardware security device",
        "It requires a constant Wi-Fi connection to stay synchronized",
        "It operates completely without any PIN protection",
        "It is milled from fireproof titanium weighing over one kilogram"
      ],
      exp: "Even if the computer it plugs into is riddled with malware and keyloggers, an attacker cannot extract the private key from the device."
    },
    {
      q: "What does the newer Lightning specification \"BOLT-12\" (Offers) enable?",
      a: [
        "Reusable static payment requests and recurring subscriptions",
        "Doubling channel capacity without any on-chain transaction",
        "Sending Lightning payments without any internet connection at all",
        "Encrypting the physical IP addresses of every routing node"
      ],
      exp: "Classic BOLT-11 invoices were single-use—BOLT-12 allows permanent donation QR codes and seamless automated invoicing."
    },
    {
      q: "What is the \"inbound liquidity\" challenge when running a brand-new Lightning routing node?",
      a: [
        "You cannot receive payments until capacity sits on the remote side of your channels",
        "The wallet refuses to sync until you pay an activation fee",
        "Your smartphone must remain in airplane mode while receiving funds",
        "Incoming Lightning payments expire unless confirmed within one hour"
      ],
      exp: "To receive sats through a Lightning channel, someone has to push balance to your side—without liquidity on the remote end, payments cannot route to you."
    },
    {
      q: "What does \"cold storage\" mean when securing crypto assets?",
      a: [
        "Keeping private keys on offline media completely isolated from the internet",
        "Storing hard drives inside climate-controlled refrigerated vaults",
        "Freezing wallet balances automatically during severe market crashes",
        "Depositing bitcoins into traditional Swiss private bank accounts"
      ],
      exp: "Hardware wallets, paper backups, and stamped steel plates kept strictly offline are completely immune to remote online hacking."
    },
    {
      q: "Why do experienced Bitcoiners often stamp their 12 or 24 seed words into stainless steel or titanium plates?",
      a: [
        "To protect the backup against fire, flood, corrosion, and physical destruction",
        "Because steel plates glow in the dark and are easier to read than paper",
        "So airport metal detectors can help locate lost backups",
        "Because ink on paper automatically fades into illegibility after ten years"
      ],
      exp: "Paper burns around 230 °C and disintegrates in water, whereas stainless steel effortlessly survives house-fire temperatures exceeding 1,400 °C."
    },
    {
      q: "What is the difference between a \"federated sidechain\" (like Liquid) and the Lightning Network?",
      a: [
        "Liquid relies on a federation of functionaries, while Lightning moves native Bitcoin UTXOs",
        "Liquid works only with US dollars, whereas Lightning settles in euros",
        "Lightning stores every payment in a single centralized database",
        "Liquid requires zero transaction fees for all transfers"
      ],
      exp: "Sidechains lock bitcoins in a federated peg-in and issue proxy tokens—Lightning moves real native Bitcoin inside cryptographically enforced payment channels."
    },
    {
      q: "Roughly how many transactions per second (TPS) can Bitcoin's base layer (Layer 1) process?",
      a: [
        "Around 7 to 10 transactions per second",
        "Over 50,000 transactions per second",
        "Exactly one transaction per second",
        "Nearly 2,000 transactions per second"
      ],
      exp: "With ~1–2 MB blocks every 10 minutes, Layer 1 is deliberately engineered as an immutable global settlement layer rather than a retail coffee ledger."
    },
    {
      q: "What happens when a Lightning payment channel is \"closed\"?",
      a: [
        "The final balance split is settled in a single on-chain Bitcoin transaction",
        "All remaining funds in the channel are forfeited to miners as fees",
        "The channel counterparty is permanently banned from the Lightning Network",
        "The wallet automatically wipes all private keys for safety"
      ],
      exp: "Thousands of payments can fly back and forth off-chain—only opening and closing the channel each leave a single compact footprint on Bitcoin's blockchain."
    },
    {
      q: "What is the principle behind \"onion routing\" in Lightning payments?",
      a: [
        "Each routing hop only knows its immediate predecessor and next hop",
        "Transaction metadata literally encodes garlic and onion hashes in code",
        "Every payment is always wrapped in exactly seven layers of encryption",
        "Node operators must pay routing fees in physical cash"
      ],
      exp: "Just like Tor, the payment packet is wrapped in layered encryption: each node peels off only its own layer and forwards the rest, maximizing privacy."
    },
    {
      q: "What happens if you lose your hardware wallet or drop it into water?",
      a: [
        "You simply buy a new device and restore the wallet using your 12- or 24-word seed phrase",
        "All your bitcoins are irreversibly destroyed forever",
        "You file a police report to freeze your blockchain account",
        "The hardware manufacturer mails you a master recovery key"
      ],
      exp: "Bitcoins never live inside the hardware wallet—they live on the global blockchain. The device merely holds the keys that authorize spending."
    },
    {
      q: "What is meant by the \"dust limit\" in the Bitcoin protocol?",
      a: [
        "A minimum output threshold below which spending the coins costs more in fees than they are worth",
        "The maximum layer of dust permitted on ASIC mining fan blades",
        "A spam filter blocking transactions with too many recipient addresses",
        "The upper cap on voluntary tips paid to full-node operators"
      ],
      exp: "To stop the global UTXO set from getting bloated with uneconomical clutter, nodes reject standard outputs below the dust limit (~546 satoshis)."
    },
    {
      q: "Which historic headline did Satoshi Nakamoto embed in Bitcoin's Genesis Block on January 3, 2009?",
      a: [
        "\"The Times 03/Jan/2009 Chancellor on brink of second bailout for banks\"",
        "\"Wall Street Journal: Lehman Brothers files for bankruptcy\"",
        "\"Financial Times: Gold price reaches new all-time high\"",
        "\"New York Times: Global economy slides into deep recession\""
      ],
      exp: "Satoshi not only proved the block could not have been pre-mined earlier, but also immortalized a protest against endless money printing and bank bailouts."
    },
    {
      q: "What did programmer Laszlo Hanyecz buy for 10,000 bitcoins on May 22, 2010 (now celebrated as Bitcoin Pizza Day)?",
      a: [
        "Two Papa John's pizzas ordered via a forum member",
        "A used laptop for software development",
        "A T-shirt printed with the Bitcoin logo",
        "Ten kilograms of Colombian coffee beans"
      ],
      exp: "It was the first documented real-world commercial purchase with Bitcoin—at the time, those 10,000 BTC were worth roughly $41."
    },
    {
      q: "How are gains from selling privately held Bitcoin taxed in Germany under Section 23 of the Income Tax Act (§ 23 EStG)?",
      a: [
        "100% tax-free after a holding period of more than one year",
        "Always subject to Germany's flat capital gains withholding tax",
        "Crypto capital gains are unconditionally tax-free in Germany regardless of holding time",
        "Half of all realized profits must be surrendered to the tax office"
      ],
      exp: "In Germany, Bitcoin is treated as a private asset (like physical gold or fine art)—anyone who holds for more than 365 days owes zero tax on gains."
    },
    {
      q: "Which renowned cryptography pioneer received the very first peer-to-peer Bitcoin transaction (10 BTC) from Satoshi Nakamoto in January 2009?",
      a: [
        "Hal Finney",
        "Nick Szabo",
        "Wei Dai",
        "Gavin Andresen"
      ],
      exp: "Hal Finney famously tweeted \"Running bitcoin\" on January 11, 2009, and helped Satoshi test and debug the very first release."
    },
    {
      q: "What was the core dispute in the intense \"Blocksize War\" that rocked the Bitcoin community from 2015 to 2017?",
      a: [
        "Large blocks favoring corporate throughput versus small blocks preserving node decentralization",
        "Miners demanding the removal of the 21-million coin supply cap",
        "Exchange operators trying to outlaw self-custodial wallets altogether",
        "Developers fighting over which programming language Bitcoin should use"
      ],
      exp: "If blocks grew huge, only massive data centers could afford to run full nodes—and Bitcoin would have lost its censorship-resistant decentralization."
    },
    {
      q: "What does the economic \"Cantillon Effect\" describe, and why does Bitcoin address it?",
      a: [
        "Early recipients of newly created money benefit at the expense of later recipients",
        "Consumer goods prices always rise faster than real estate values",
        "Bank savings accounts automatically grow through compound interest",
        "Central banks distribute newly printed money evenly to every citizen"
      ],
      exp: "Richard Cantillon observed in 1755 that fiat expansion enriches insiders closest to the money printer. In Bitcoin, nobody can conjure privileged new coins out of thin air."
    },
    {
      q: "Which country became the first sovereign nation in the world to adopt Bitcoin as official legal tender in September 2021?",
      a: [
        "El Salvador",
        "Switzerland",
        "Singapore",
        "Argentina"
      ],
      exp: "President Nayib Bukele enacted the Bitcoin Law and rolled out the Chivo wallet preloaded with a $30 starter bonus for citizens."
    },
    {
      q: "Which pioneering 1997 invention by Adam Back did Satoshi Nakamoto adopt directly as Bitcoin's Proof-of-Work?",
      a: [
        "Hashcash, originally created to combat email spam",
        "b-money, designed for decentralized online contracts",
        "Bit Gold, a precursor to digital collectible currency",
        "DigiCash, built for anonymous web payments"
      ],
      exp: "Hashcash required email senders to attach a small proof of computational work—Satoshi cited Back's paper directly in the Bitcoin whitepaper."
    },
    {
      q: "What historic financial milestone took place on US stock exchanges in January 2024?",
      a: [
        "The US SEC approved eleven spot Bitcoin ETFs simultaneously",
        "The United Nations designated Bitcoin as the global reserve currency",
        "The US dollar was phased out of international commodity trade",
        "The European Union declared Bitcoin its official common currency"
      ],
      exp: "BlackRock's iShares Bitcoin Trust (IBIT) went on to become the fastest-growing ETF launch in Wall Street history."
    },
    {
      q: "When did Satoshi Nakamoto post their last known message on the Bitcointalk forum before vanishing?",
      a: [
        "December 2010",
        "January 2009",
        "August 2014",
        "May 2017"
      ],
      exp: "On December 12, 2010, Satoshi posted about DoS-protection upgrades. In April 2011, they emailed Mike Hearn: \"I've moved on to other things.\""
    },
    {
      q: "Which notorious darknet marketplace shut down by the FBI in 2013 first brought Bitcoin into mainstream headlines?",
      a: [
        "Silk Road",
        "AlphaBay",
        "Hansa Market",
        "DarkMarket"
      ],
      exp: "While Silk Road proved censorship-resistant digital cash worked, it also fueled the persistent misconception that Bitcoin was only for criminals."
    },
    {
      q: "What caused the dramatic collapse of the Tokyo-based Bitcoin exchange Mt. Gox in February 2014?",
      a: [
        "Years of undetected theft draining roughly 850,000 bitcoins",
        "A catastrophic fire that destroyed its primary server room in Tokyo",
        "A blanket asset seizure ordered by Japanese prosecutors",
        "A sudden rounding bug inside its order-matching engine"
      ],
      exp: "Mt. Gox handled over 70% of global Bitcoin trading at its peak—its bankruptcy triggered a brutal multi-year bear market."
    },
    {
      q: "What does the \"Stock-to-Flow ratio\" measure for a scarce asset like gold or Bitcoin?",
      a: [
        "The ratio of existing supply (stock) to annual new production (flow)",
        "Daily trading volume compared to total circulating market volume",
        "The share of all network transactions initiated by miners",
        "The ratio between market capitalization and total mining hashrate"
      ],
      exp: "The higher the Stock-to-Flow ratio, the harder the money—since the April 2024 halving, Bitcoin's Stock-to-Flow ratio has surpassed that of gold."
    },
    {
      q: "Which 1990s movement of programmers championed strong cryptography to defend privacy (\"Cypherpunks write code\")?",
      a: [
        "The Cypherpunks",
        "The Silicon Valley Pioneers",
        "The Open Source Alliance",
        "The Free Software Foundation"
      ],
      exp: "The Bitcoin whitepaper emerged in 2008 from the cryptography mailing list frequented by Hal Finney, Nick Szabo, and Adam Back."
    },
    {
      q: "What happened during the famous \"Bitcoin Cash\" (BCH) hard fork on August 1, 2017?",
      a: [
        "The chain split, giving every Bitcoin holder an equal balance of Bitcoin Cash",
        "All existing Bitcoin balances were reset to zero",
        "Network transaction fees instantly multiplied tenfold",
        "Global Bitcoin mining was suspended for four weeks"
      ],
      exp: "Because Bitcoin Cash copied Bitcoin's ledger history, every holder suddenly owned both coins—yet the market decisively favored original Bitcoin (BTC)."
    },
    {
      q: "Under what pseudonym did Bitcoin's unknown creator publish the whitepaper on October 31, 2008?",
      a: [
        "Satoshi Nakamoto",
        "Dorian Prentice Nakamoto",
        "Craig Wright",
        "Nick Szabo"
      ],
      exp: "To this day, Satoshi Nakamoto's true identity remains one of the greatest and most fascinating mysteries of the modern era."
    },
    {
      q: "Which US software company led by Michael Saylor began aggressively accumulating Bitcoin as its primary treasury reserve in 2020?",
      a: [
        "MicroStrategy",
        "Tesla Motors",
        "Block Inc.",
        "Coinbase Global"
      ],
      exp: "MicroStrategy converted its cash reserves into Bitcoin, issued convertible debt to buy more, and accumulated well over 1% of all bitcoins in existence."
    },
    {
      q: "What is the annual exemption threshold (Freigrenze) for short-term private sales under Germany's § 23 EStG (starting with tax year 2024)?",
      a: [
        "€1,000 threshold per calendar year",
        "€801 saver's allowance per person",
        "€10,000 tax-free allowance for speculative trades",
        "Crypto profits are unlimitedly tax-free in Germany"
      ],
      exp: "Watch out: it is an all-or-nothing threshold (Freigrenze), not a deduction! €999 in short-term profit owes €0 tax, but €1,001 makes the entire €1,001 taxable."
    }
  ]);
})();
