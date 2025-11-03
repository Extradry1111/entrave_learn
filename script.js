/**
 * Entrave Academy Script - Interactive Prediction Markets Education
 * Features: Interactive lessons, quizzes, market simulator, and progress tracking
 */

const LESSONS = [
    { id: 1, title: "Introduction to Entrave: Prediction Markets on BNB Chain" },
    { id: 2, title: "Understanding Market Creation and the Launchpad" },
    { id: 3, title: "Trading YES/NO Shares: Price Discovery and Mechanics" },
    { id: 4, title: "Liquidity Provision and Fee Distribution" },
    { id: 5, title: "The $ENTRV Token and Governance" },
    { id: 6, title: "Advanced Features: Resolution, Points System, and Strategy" }
];

const LESSON_CONTENT = {
    1: `<h4>What is Entrave?</h4><p>Entrave is a next-generation prediction-market platform built on BNB Chain, powered by PancakeSwap Infinity's new hook architecture. It allows anyone to trade real-world outcomes or create their own markets that earn revenue as they grow.</p><h4>The Prediction Markets Revolution</h4><p>Prediction markets aggregate collective intelligence to determine probabilities of future events. Unlike traditional betting, prediction markets reward accuracy and punish inaccuracy through market incentives. Traders profit by making correct predictions; the system becomes more accurate as more capital participates.</p><h4>Why Entrave?</h4><p>Previous prediction-market platforms failed due to two critical problems: insufficient liquidity and lack of creator incentives. Entrave solves both. By enabling market creators to earn permanent revenue from their ideas and using PancakeSwap Infinity's AMM architecture, Entrave ensures deep liquidity and sustainable participation.</p><h4>Core Participants</h4><p><strong>Traders:</strong> Buy YES or NO shares, betting on outcomes. Profit when predictions are correct. Earn 10 points per \$1 traded.</p><p><strong>Market Creators:</strong> Design and publish markets, earn 20% of trading fees forever. Earn 500 points per market created.</p><p><strong>Liquidity Providers (LPs):</strong> Fund markets during Launchpad phase, earn 50% of trading fees + 100 points per \$1 provided.</p><p><strong>Entrave Platform:</strong> Maintains infrastructure, moderates markets, earns 30% of fees to sustain operations.</p><h4>Market Structure</h4><p>Each market has YES and NO outcomes. 1 YES share + 1 NO share = \$1 USDT always. If BTC rises, YES shares appreciate; NO shares depreciate. Market prices reflect real-time probability estimates. All trading settles in USDT on BNB Chain instantly.</p><h4>The Lifecycle</h4><p><strong>1. Creation:</strong> Creator publishes market question. Market begins in Launchpad phase.</p><p><strong>2. Launchpad:</strong> LPs deposit USDT to reach liquidity target (7-day window). If goal reached, market graduates to trading. If not, all funds refunded.</p><p><strong>3. Trading:</strong> Market becomes live. Anyone can buy YES or NO shares. Prices update dynamically based on supply/demand.</p><p><strong>4. Resolution:</strong> Event occurs. Entrave verifies outcome using public sources. Winning shares redeem at \$1; losing shares redeem at \$0.</p><h4>Why BNB Chain?</h4><p>BNB Chain offers low transaction costs, fast finality, and sufficient security for prediction markets. Combined with PancakeSwap Infinity's efficient AMM infrastructure, Entrave achieves institutional-grade performance at scale with minimal fees.</p>`,
    2: `<h4>Market Creation: Turning Ideas Into Income</h4><p>On Entrave, anyone can create a prediction market. The difference from traditional platforms: creators earn permanent revenue from their ideas through fee-sharing.</p><h4>Requirements for Market Creation</h4><p><strong>Token Holding:</strong> Your wallet must hold 300,000 ENTRV tokens (~\$170). This is NOT a fee—nothing is charged or locked. It's a balance check to deter spam and align creators with Entrave's community.</p><p><strong>Market Design:</strong> Define a clear, binary question resolvable by public sources. Examples: "Will BTC reach \$100k by EOY 2025?", "Will US inflation exceed 5% in Q4?", "Will Solana outperform ETH in 2025?"</p><h4>Setting the Launchpad</h4><p>When creating a market, you specify: - <strong>Liquidity Target:</strong> How much USDT liquidity needed to launch? Range: \$500 - \$100,000. Smaller targets launch faster; larger targets signal confidence.</p><p><strong>Launchpad Duration:</strong> Currently fixed at 7 days, but customizable in future versions. During this period, LPs compete to fund your market.</p><h4>The Moderation Process</h4><p>Once your liquidity target is met, Entrave's moderation team performs a 12-hour review to ensure: - Market question is clear and binary - Resolution criteria are verifiable by public sources - Market doesn't violate platform policies</p><p>Once approved, your market graduates to live trading.</p><h4>How Creator Earnings Work</h4><p>Every trade on your market charges a 1% fee. Breakdown: - Creators: 20% of fees - Liquidity Providers: 50% of fees - Platform: 30% of fees</p><p>Example: If your market generates \$1M in volume, that's \$10,000 in fees. You earn \$2,000 forever, as long as that market exists.</p><h4>Market Failure</h4><p>If the liquidity target is NOT reached within 7 days, the Launchpad closes and all funds are automatically refunded. You can re-create the market with a lower target and try again.</p><h4>Points and Airdrops</h4><p>Market creators earn 500 points per market created. These points determine airdrop allocation of \$ENTRV tokens after TGE. More markets = more points = larger airdrop reward.</p>`,
    3: `<h4>Trading YES/NO Shares: The Core Mechanics</h4><p>Entrave markets trade YES and NO shares representing opposite sides of an outcome. Share prices reflect real-time probability estimates, updated by supply and demand through the AMM.</p><h4>Price Discovery</h4><p>When a market opens at Launchpad, initial YES/NO prices are set by the market creator and initial LP. Example: Market creator believes BTC will reach \$100k (60% probability), so initial price: YES = \$0.60, NO = \$0.40.</p><p>As traders buy/sell, prices move. If traders believe BTC more likely (> 60%), YES demand increases, pushing YES price UP and NO price DOWN. This equilibrium reflects collective belief.</p><h4>The Share Price Invariant</h4><p>1 YES share + 1 NO share = \$1 USDT always. This means: - If YES = \$0.65, then NO = \$0.35 - If YES = \$0.75, then NO = \$0.25 - If YES reaches \$0.99, NO reaches \$0.01</p><p>This invariant prevents arbitrage and ensures balanced pricing across the market.</p><h4>How to Trade</h4><p><strong>Buying YES:</strong> You believe outcome will occur. You spend USDT to buy YES shares. Example: Spend \$100 at \$0.60 per share = you own 166.67 YES shares.</p><p><strong>Selling YES:</strong> You previously bought YES. Now you sell at current price. If YES has risen to \$0.70, you profit: 166.67 × (\$0.70 - \$0.60) = \$16.67 profit.</p><p><strong>Shorting (Buying NO):</strong> You believe outcome will NOT occur. You buy NO shares. If outcome fails, NO shares retain value; YES becomes worthless.</p><h4>Earning Points Through Trading</h4><p>Every \$1 traded (buy or sell) earns 10 points. Example: You trade \$5,000 volume across 10 trades = 50,000 points. High-volume traders accumulate massive points for airdrop allocation.</p><h4>Real-Time Price Movements</h4><p>Market prices update continuously. During events (e.g., Fed announcement, election results, earnings reports), prices can swing dramatically as new information hits traders. This is the efficiency of Entrave: collective intelligence pricing information in real-time.</p><h4>Resolution Day</h4><p>When the outcome is determined: - YES outcome occurs: YES shares redeem at \$1, NO at \$0 - NO outcome occurs: NO shares redeem at \$1, YES at \$0</p><p>Holders of winning shares instantly profit. Losers lose their capital. Traders who sold early lock in gains/losses at exit price.</p>`,
    4: `<h4>Liquidity Providers: The Market Backbone</h4><p>Liquidity Providers (LPs) fund prediction markets during the Launchpad phase. In return, they earn 50% of trading fees generated by that market, plus points for early participation.</p><h4>The Launchpad Mechanism</h4><p>Each market has a target (e.g., \$10,000) and a deadline (7 days). LPs compete to deposit USDT into that market's liquidity pool. Example: Market target = \$10,000. LP1 deposits \$3,000, LP2 deposits \$4,000, LP3 deposits \$3,000. Goal reached → market launches.</p><h4>LP Capital Protection</h4><p>Entrave guarantees LP capital protection through: - <strong>Liquidity Pool Insurance:</strong> The AMM structure protects against permanent loss. - <strong>Backstop Fund:</strong> Entrave maintains a reserve to ensure LPs' principal is safe. - <strong>Locked Duration:</strong> LPs cannot withdraw until market resolves, ensuring market stability.</p><p>Note: Coming soon, LPs will be able to withdraw and re-add liquidity on active markets for flexibility.</p><h4>Fee Distribution Model</h4><p>Total 1% fee per trade: - Creators: 20% of fees - LPs: 50% of fees - Entrave: 30% of fees</p><p>Example: Market generates \$1M volume → \$10,000 fees. LPs share \$5,000. If you provided 10% of the liquidity, you earn \$500 from this market's lifetime trading.</p><h4>Earning Points as an LP</h4><p><strong>Base Reward:</strong> 100 points per \$1 provided during Launchpad phase.</p><p><strong>Early Participation Bonus:</strong> 1.5x multiplier for early contributions. Fund in Day 1-2 = 150 points per \$1. Fund near deadline = 100 points per \$1.</p><p>Example: You provide \$1,000 on Day 1 → 150,000 points. You get \$5,000 in lifetime fee rewards from this market's activity.</p><h4>LP Strategy Considerations</h4><p><strong>Popular Markets:</strong> Markets with high predicted volume (elections, sports, major events) generate more fees. LPs should prioritize these.</p><p><strong>Risk Assessment:</strong> Markets with ambiguous resolution criteria are risky. Choose markets with clear, verifiable outcomes.</p><p><strong>Portfolio Diversification:</strong> Spread capital across multiple markets to reduce idiosyncratic risk.</p>`,
    5: `<h4>The \$ENTRV Token: Utility and Governance</h4><p>\$ENTRV is Entrave's utility token, powering the entire ecosystem and aligning incentives across all participants.</p><h4>Token Tokenomics</h4><p><strong>Total Supply:</strong> 1,000,000,000 ENTRV</p><p><strong>Distribution:</strong> - Liquidity: 75% (immediate) - Team: 10% (12-month cliff, then 24-month linear unlock) - Community: 10% (1-month cliff, then 12-month linear unlock) - Marketing: 5% (1-month cliff, then 12-month linear unlock)</p><p>75% allocated to liquidity ensures deep, sustainable trading conditions for the \$ENTRV token itself on secondary markets.</p><h4>Token Utility (Current & Coming)</h4><p><strong>Market Creation Access (Coming Soon):</strong> Hold 300,000 ENTRV to create markets. Currently implemented as balance check.</p><p><strong>Fee Rebates (Coming Soon):</strong> \$ENTRV holders receive trading fee discounts. More tokens = higher rebates. Incentivizes long-term holding.</p><p><strong>Enhanced LP Rewards (Coming Soon):</strong> LPs who hold \$ENTRV earn additional fee bonuses when providing liquidity to Launchpad markets.</p><p><strong>Decentralized Resolution (Coming Soon):</strong> \$ENTRV holders can stake their tokens to participate in market resolution. Earn yield by validating outcomes on-chain. This creates the path to full decentralization.</p><h4>Launch & Trading</h4><p><strong>Public Launch:</strong> October 28, 2025 for all features except market creation.</p><p><strong>Full Feature Access:</strong> November 5, 2025 for all users including market creation.</p><p><strong>Token Trading:</strong> ENTRV went live for trading October 29, 2025 on BNB Chain. Currently trading on multiple DEXs at market prices.</p><h4>Why Hold \$ENTRV?</h4><p><strong>Revenue Sharing:</strong> Eventually, platform fees may be partially distributed to token holders.</p><p><strong>Governance:</strong> Future DAO structure could grant \$ENTRV holders voting rights on fee rates, new features, and platform parameters.</p><p><strong>Utility Expansion:</strong> As new features launch, \$ENTRV utility expands, potentially increasing token value.</p><h4>Airdrop Program</h4><p>Entrave's Points System rewards early participants with \$ENTRV airdrops proportional to activity. - Season 1: October 28 - November 5 - Allocate \$ENTRV based on points earned - Higher-ranked users (more points) = larger allocation - Points unlock after TGE</p>`,
    6: `<h4>Market Resolution: From Prophecy to Reality</h4><p>Resolution is how Entrave determines winners and losers. Currently centralized but moving to full decentralization with \$ENTRV staking.</p><h4>Centralized Resolution (Current)</h4><p>Entrave's team verifies outcomes using: - Public data sources (APIs, news, official announcements) - Cryptographic proof (blockchain data for crypto markets) - Community reporting (for subjective markets)</p><p>Process: 1. Market end date passes 2. Entrave publishes resolution source with evidence 3. 12-hour community review period 4. Resolution finalized on-chain 5. Share holders redeem: winners at \$1, losers at \$0</p><h4>Decentralized Resolution (Coming Soon)</h4><p>\$ENTRV token holders can stake tokens to participate in resolution. System works like: 1. Market approaches end date 2. Potential resolvers submit outcome + stake 3. Community votes on correct outcome using \$ENTRV voting power 4. Stakers on correct side earn yield from market fees 5. Stakers on wrong side lose stake (slashing)</p><p>This decentralizes trust: no single entity controls resolution, eliminating censorship risk.</p><h4>Points System: Earning and Airdrop</h4><p><strong>How to Earn Points:</strong> - Trading: 10 points per \$1 traded (buy or sell) - Launchpad Funding: 100 points per \$1 (1.5x if early) - Market Creation: 500 points per market created - Referrals: 500 points per referral + 5% of their points forever</p><p><strong>Seasonal Structure:</strong> - Beta Season: Early testers earn 2x multiplier - Season 1: October 28 - November 5 - Future Seasons: New missions, bonuses, reward tiers - End-of-Season: Points locked, airdrop allocated - Post-TGE: Points unlock as \$ENTRV tokens</p><h4>Advanced Trading Strategies</h4><p><strong>Hedging:</strong> Own BTC? Buy NO shares on "BTC will reach \$200k" market. If BTC drops, NO profits offset spot losses.</p><p><strong>Arbitrage:</strong> Different markets price same event differently. Buy underpriced outcome in one market, sell overpriced version in another.</p><p><strong>Information Edge:</strong> Traders with alpha (private information) profit by trading before market consensus shifts. Example: Hearing about Fed decision → trade accordingly before public knowledge spreads.</p><p><strong>Grid Trading:</strong> Place multiple buy/sell orders at different probability levels. Let market oscillations fill orders for systematic profit.</p><h4>Risk Management</h4><p>- Never bet more than you can afford to lose - Diversify across many markets - Use small position sizes to build points/experience - Track win rates and PnL - Rebalance positions if conviction weakens</p><p>Prediction markets reward accurate forecasting. The best traders combine research, discipline, and emotional control.</p>`
};

const QUIZZES = {
    1: [
        { q: "What is Entrave's primary competitive advantage?", options: ["Lowest fees", "Creator earnings + deep liquidity via AMM", "Most coins traded", "Easiest user interface"], answer: 1, hint: "Review the core problems solved section" },
        { q: "Which blockchain does Entrave run on?", options: ["Ethereum", "Solana", "BNB Chain", "Polygon"], answer: 2, hint: "Check 'Why BNB Chain?' section" },
        { q: "What is the 1 YES + 1 NO invariant?", options: ["They always multiply to 1", "They always sum to \$1", "They have equal probability", "They reset daily"], answer: 1, hint: "Study the market structure section" },
        { q: "Can anyone create a market on Entrave?", options: ["No, only premium users", "Must hold 300k ENTRV tokens (not a fee)", "Only institutions", "Only after passing KYC"], answer: 1, hint: "Review market creation requirements" },
        { q: "How long is the Launchpad phase?", options: ["24 hours", "3 days", "7 days", "14 days"], answer: 2, hint: "Check the Launchpad mechanism section" }
    ],
    2: [
        { q: "What does a market creator earn?", options: ["Fixed salary", "20% of trading fees forever", "Only if they trade", "Flat fee per market"], answer: 1, hint: "Review fee distribution model" },
        { q: "What happens if Launchpad target isn't reached?", options: ["Market launches anyway", "Platform takes the funds", "All funds refunded to LPs", "Market requires higher leverage"], answer: 2, hint: "Check market failure section" },
        { q: "How many points for creating one market?", options: ["100 points", "300 points", "500 points", "1,000 points"], answer: 2, hint: "Study points earning section" },
        { q: "What does the 300k ENTRV requirement do?", options: ["It's a fee charged", "It's a balance check to prevent spam", "It's locked forever", "It determines trading limits"], answer: 1, hint: "Review token holding requirement" },
        { q: "How long is the moderation period after liquidity target is met?", options: ["Instant", "1 hour", "12 hours", "24 hours"], answer: 2, hint: "Check moderation process section" }
    ],
    3: [
        { q: "How much do you earn for every \$1 traded?", options: ["5 points", "10 points", "20 points", "50 points"], answer: 1, hint: "Review points for trading section" },
        { q: "If YES shares are \$0.65, what are NO shares worth?", options: ["\$0.35", "\$0.65", "\$0.50", "\$1.65"], answer: 0, hint: "Study the share price invariant" },
        { q: "You buy 100 YES at \$0.60, sell at \$0.70. Your profit is:", options: ["\$0", "\$10", "\$70", "\$100"], answer: 1, hint: "Calculate: (0.70-0.60) × 100" },
        { q: "What happens at market resolution?", options: ["Trading continues", "Winning shares redeem at \$1, losing at \$0", "Everyone gets half their money back", "Market stays frozen"], answer: 1, hint: "Check resolution day section" },
        { q: "How do prices update on Entrave?", options: ["Once daily", "Manually by creator", "Continuously via AMM supply/demand", "Never change"], answer: 2, hint: "Review price discovery mechanics" }
    ],
    4: [
        { q: "What % of fees do LPs earn?", options: ["20%", "30%", "50%", "100%"], answer: 2, hint: "Check fee distribution model" },
        { q: "How many points per \$1 LP during Launchpad?", options: ["50 points", "75 points", "100 points", "200 points"], answer: 2, hint: "Review LP points earning" },
        { q: "What is the early participation bonus multiplier?", options: ["1x", "1.25x", "1.5x", "2x"], answer: 2, hint: "Check early participant rewards" },
        { q: "Can LPs withdraw before market resolution?", options: ["Yes anytime", "No, locked until resolution", "Only after 3 days", "Only with platform permission"], answer: 1, hint: "Study LP capital protection section" },
        { q: "How is LP capital protected?", options: ["Insurance only", "Backstop fund + AMM structure", "Validator guarantee", "Collateral requirement"], answer: 1, hint: "Review capital protection mechanisms" }
    ],
    5: [
        { q: "What's the total \$ENTRV supply?", options: ["100M", "500M", "1B", "10B"], answer: 2, hint: "Check tokenomics section" },
        { q: "What % is allocated to liquidity?", options: ["50%", "60%", "75%", "90%"], answer: 2, hint: "Study token distribution" },
        { q: "When did ENTRV launch for trading?", options: ["October 23", "October 28", "October 29", "November 5"], answer: 2, hint: "Check launch dates" },
        { q: "What can you earn by staking ENTRV?", options: ["Trading fee discounts", "Resolution yield", "Market creation rebates", "All of the above (coming soon)"], answer: 3, hint: "Review token utility section" },
        { q: "How long is the team token cliff?", options: ["0 months", "6 months", "12 months", "24 months"], answer: 2, hint: "Check team vesting schedule" }
    ],
    6: [
        { q: "How does resolution currently work?", options: ["Fully decentralized voting", "Creator decides alone", "Entrave team verifies with evidence", "Oracle only"], answer: 2, hint: "Review centralized resolution" },
        { q: "What will decentralized resolution require?", options: ["More fees", "ENTRV staking by community", "Longer wait times", "Validator nodes"], answer: 1, hint: "Study coming soon features" },
        { q: "How many points for referring 1 user?", options: ["100", "300", "500", "1,000"], answer: 2, hint: "Check referral points" },
        { q: "Beta testers earn what multiplier?", options: ["0.5x", "1x", "1.5x", "2x"], answer: 3, hint: "Review season structure" },
        { q: "What's an example of market arbitrage?", options: ["Same market, different exchanges", "Buy underpriced, sell overpriced in different markets", "Trading at open and close", "Leverage trading"], answer: 1, hint: "Study advanced strategies section" }
    ]
};

const FLASHCARDS = [
    { term: "Prediction Market", definition: "A mechanism where traders buy/sell shares representing probabilities of future events. Prices reflect collective forecasts; winners profit when predictions are accurate." },
    { term: "YES Shares", definition: "Shares representing belief that a market outcome will occur. Price reflects probability. If outcome occurs, YES shares redeem at \$1." },
    { term: "NO Shares", definition: "Shares representing belief that a market outcome will NOT occur. If outcome fails, NO shares redeem at \$1; YES shares redeem at \$0." },
    { term: "Launchpad", definition: "Initial funding phase for new markets. LPs compete to deposit liquidity within 7-day window to reach target. If target met, market launches; if not, refunds issued." },
    { term: "Liquidity Provider (LP)", definition: "Participant who funds markets during Launchpad phase. Earns 50% of all trading fees from that market, plus bonus points for early participation." },
    { term: "Market Creator", definition: "Participant who designs and publishes markets. Earns 20% of trading fees forever. Must hold 300k ENTRV to create markets." },
    { term: "AMM (Automated Market Maker)", definition: "PancakeSwap Infinity's algorithm that automatically prices YES/NO shares based on supply and demand. Ensures continuous liquidity and 1 YES + 1 NO = \$1 invariant." },
    { term: "Share Price Invariant", definition: "Core rule: 1 YES share + 1 NO share always equals \$1 USDT. Prevents arbitrage and ensures balanced pricing across outcomes." },
    { term: "Fee Distribution", definition: "1% fee on all trades: 20% to creators, 50% to LPs, 30% to platform. Aligns incentives across all participants." },
    { term: "Unrealized PnL", definition: "Current profit/loss on open positions. YES holders profit when YES price rises; NO holders profit when NO price rises." },
    { term: "Resolution", definition: "Process of determining market outcome and settling trades. Centralized now (Entrave team verifies with evidence); decentralized in future (ENTRV staker voting)." },
    { term: "$ENTRV Token", definition: "Utility token powering Entrave. Required to create markets. Future uses: fee rebates, enhanced LP rewards, resolution participation, decentralized governance." },
    { term: "Points System", definition: "Mechanism rewarding user activity: 10 points per \$1 traded, 100 per \$1 LP'd, 500 per market created, 500 per referral. Points unlock as ENTRV after TGE." },
    { term: "Hedging", definition: "Risk management strategy. Example: Own BTC? Buy NO on 'BTC reaches \$200k' market. If BTC drops, NO profits offset spot losses." },
    { term: "Arbitrage", definition: "Profit from price discrepancies. Example: Same event priced differently in two markets. Buy underpriced outcome, sell overpriced version for profit." },
    { term: "Airdrop", definition: "Distribution of ENTRV tokens to early users based on activity points. Higher points = larger airdrop allocation post-TGE." },
    { term: "Decentralized Resolution", definition: "Future system where ENTRV holders stake tokens to vote on market outcomes. Correct voters earn yield; incorrect voters face slashing." },
    { term: "BNB Chain", definition: "Blockchain Entrave uses for fast, low-cost transactions. Provides sufficient security and performance for prediction markets." },
    { term: "Staking", definition: "Locking tokens to earn rewards. Coming soon: ENTRV stakers earn yield by participating in market resolution." },
    { term: "TGE", definition: "Token Generation Event—official ENTRV token launch. Points unlock as ENTRV tokens; airdrop distributions begin; full trading/utility activates." }
];

const LIBRARY_ENTRIES = [
    { title: "Prediction Markets: Historical Context", content: "Prediction markets date to 19th century horse racing odds, but modern digital markets emerged on platforms like PredictIt and Polymarket. These platforms aggregate human forecasting across domains: politics, sports, crypto, science. Entrave innovates by enabling anyone to create markets and earn revenue, democratizing market design." },
    { title: "PancakeSwap Infinity: The AMM Engine", content: "PancakeSwap Infinity introduces 'hooks'—custom logic executed at key points in swaps. Entrave uses hooks to: (1) enforce 1 YES + 1 NO = \$1 invariant, (2) automatically route fees to creators/LPs/platform, (3) handle settlement instantly. This makes prediction markets as efficient as DEX swaps." },
    { title: "BNB Chain Economics", content: "BNB Chain balances performance and decentralization better than Layer 2s. No centralized sequencer dependency. Block times ~3 seconds with Proof-of-Stake Authority consensus. Transaction costs \$0.01-0.10. Perfect for high-frequency trading markets where fees matter." },
    { title: "Fee Mechanics: Aligning Incentives", content: "Entrave's 1% fee structure (20% creators, 50% LPs, 30% platform) creates positive-sum participation. Creators profit from idea quality; LPs profit from volume; Entrave profits from scale. Everyone succeeds when market activity increases. This alignment prevents parasitic fee structures." },
    { title: "Market Design: Binary vs Categorical", content: "Entrave currently supports binary markets (YES/NO only). Future roadmap includes categorical markets (3+ outcomes) and prediction pools. Binary simplicity ensures: clear resolution criteria, balanced liquidity, easier price discovery. Categorical adds complexity but enables more nuanced forecasts." },
    { title: "Resolution Risk and Mitigation", content: "Resolution ambiguity is prediction market enemy #1. Entrave mitigates by: (1) requiring clear, verifiable outcomes, (2) moderating markets before launch, (3) publishing resolution sources with evidence, (4) moving to decentralized resolution where incentives align toward accuracy via ENTRV staking penalties." },
    { title: "Liquidity Bootstrapping Strategy", content: "Launchpad's 7-day window with tiered incentives (1.5x early bonus) creates urgency. Large target = scarcity = urgency = faster funding. Small markets launch faster. Entrave may co-provide initial liquidity on popular markets to guarantee launch and deeper orderbooks." },
    { title: "Trader Behavior and Market Efficiency", content: "Prediction markets are efficient information aggregators IF participants have diverse beliefs and proper incentives. Retail traders + institutional traders + algorithms = faster price discovery. Entrave's low fees and instant settlement incentivize participation, improving price accuracy." },
    { title: "ENTRV Tokenomics: Incentive Alignment", content: "75% liquidity allocation ensures deep trading for ENTRV itself, attracting market makers. 10% team + 10% community creates stakeholder ownership. Linear vesting prevents cliff dumps. Gradually expanding token utility (currently market creation requirement → future governance) deepens ecosystem dependency." },
    { title: "Decentralized Resolution: The Endgame", content: "Current centralized resolution is bootstrap phase. Endgame: ENTRV stakers vote on outcomes. Incentives: correct voters earn fees; incorrect voters lose stake. This creates economic penalty for false reporting, enabling trustless markets without requiring Entrave's trust." },
    { title: "Hedging and Risk Management", content: "Prediction markets enable sophisticated hedging. Own BTC? Buy NO on 'BTC reaches $100k' to cap downside. Exporters worried about currency depreciation? Trade currency prediction markets. Farmers hedging crop prices? Trade agricultural outcome markets. Entrave makes hedging accessible to retail." },
    { title: "Market Microstructure: Spreads and Slippage", content: "Yes/No price spread = difference between current YES and NO prices. Tight spreads = high liquidity; wide spreads = low liquidity. Slippage = difference between expected price and actual execution price. Entrave's AMM and fee structure minimize both, enabling efficient large trades." },
    { title: "Airdrop Dynamics: Points as Engagement Metric", content: "Points reward engagement (trading, creating, providing liquidity, referring). This metrics captures user value: active users > casual users in airdrop allocation. Post-TGE, points unlock as ENTRV, creating speculative incentive to accrue points. Early adopters with high points capture largest airdrops." },
    { title: "Comparison to Traditional Exchanges", content: "Traditional prediction markets (PredictIt, Betfair) use order books. Entrave uses AMM. Order books enable precise execution but require constant market-making. AMMs auto-price but have slippage. For retail prediction traders, Entrave's AMM simplicity > order book complexity. For high-frequency traders, future order book integration could coexist." },
    { title: "Regulatory Considerations", content: "Prediction markets occupy legal gray area in many jurisdictions. US: PredictIt has CFTC exemption for certain events. EU: Largely unregulated. Entrave, being on-chain and permissionless, avoids centralized custody risk. Future regulatory clarity could expand market categories (currently politics/sports/crypto). Decentralized resolution further reduces regulatory attack surface." }
];

let userProgress = initializeProgress();
let currentQuizState = null;
let marketSimulatorState = null;
let priceHistory = [];
let animationFrameId = null;
let chart = null;

document.addEventListener('DOMContentLoaded', () => {
    updateStreak();
    renderLessonsList();
    renderFlashcards();
    renderLibrary();
    updateGlobalProgress();
    showSection('home');

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(e.target.getAttribute('data-section'));
        });
    });
});

function initializeProgress() {
    const defaultState = { streak: 0, lastLogin: null, lessons: {} };
    LESSONS.forEach(lesson => {
        defaultState.lessons[lesson.id] = { completed: false, quizPassed: false, readProgress: 0 };
    });

    const saved = localStorage.getItem('entraveProgress');
    if (!saved) return defaultState;

    const parsed = JSON.parse(saved);
    LESSONS.forEach(lesson => {
        if (!parsed.lessons[lesson.id]) {
            parsed.lessons[lesson.id] = { completed: false, quizPassed: false, readProgress: 0 };
        }
    });
    return parsed;
}

function saveProgress() {
    localStorage.setItem('entraveProgress', JSON.stringify(userProgress));
    updateGlobalProgress();
}

function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => section.classList.add('hidden'));
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

    const target = document.getElementById(sectionId);
    if (target) target.classList.remove('hidden');

    const navItem = document.querySelector(`[data-section="${sectionId}"]`);
    if (navItem) navItem.classList.add('active');

    if (sectionId === 'certificate') {
        checkCertificateEligibility();
    }
}

function updateGlobalProgress() {
    const total = LESSONS.length;
    const passed = LESSONS.filter(lesson => userProgress.lessons[lesson.id]?.quizPassed).length;
    const percent = total ? Math.round((passed / total) * 100) : 0;

    const bar = document.getElementById('overall-progress-bar');
    const label = document.getElementById('progress-percent');
    if (bar) bar.style.width = `${percent}%`;
    if (label) label.textContent = `${percent}% Completed (${passed}/${total} Lessons Passed)`;

    renderLessonsList();
}

function updateStreak() {
    const today = new Date().toDateString();
    const last = userProgress.lastLogin;
    let streak = userProgress.streak || 0;

    if (last !== today) {
        if (last) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            streak = (last === yesterday.toDateString()) ? streak + 1 : 1;
        } else {
            streak = 1;
        }
        userProgress.streak = streak;
        userProgress.lastLogin = today;
    }

    const streakEl = document.getElementById('current-streak');
    const streakElHeader = document.getElementById('current-streak-header');
    if (streakEl) streakEl.textContent = `${userProgress.streak} Days`;
    if (streakElHeader) streakElHeader.textContent = `${userProgress.streak} Days`;

    saveProgress();
}

function renderLessonsList() {
    const container = document.getElementById('lessons-list');
    if (!container) return;
    container.innerHTML = '';

    LESSONS.forEach((lesson, index) => {
        const status = userProgress.lessons[lesson.id];
        const isCompleted = !!status.quizPassed;
        const isLocked = index > 0 && !userProgress.lessons[lesson.id - 1].quizPassed;

        const card = document.createElement('div');
        card.className = `lesson-card section-card ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;

        let statusText = 'Start Lesson';
        let icon = '<i class="fas fa-play"></i>';
        if (isLocked) {
            statusText = 'Locked';
            icon = '<i class="fas fa-lock"></i>';
        } else if (isCompleted) {
            statusText = 'Quiz Passed';
            icon = '<i class="fas fa-check-circle"></i>';
        }

        card.innerHTML = `
            <p>Lesson ${lesson.id}</p>
            <h3>${lesson.title}</h3>
            <div class="lesson-status">
                <span>${statusText}</span>
                ${icon}
            </div>
        `;

        if (!isLocked) {
            card.addEventListener('click', () => openLesson(lesson.id));
        }

        container.appendChild(card);
    });
}

function openLesson(id) {
    showSection('lesson-viewer');

    document.getElementById('lesson-title').textContent = LESSONS[id - 1].title;
    document.getElementById('lesson-content-display').innerHTML = LESSON_CONTENT[id];

    const quizArea = document.getElementById('quiz-area');
    const lessonNavFooter = document.getElementById('lesson-navigation-footer');
    const nextLessonBtn = document.getElementById('next-lesson-btn');

    if (userProgress.lessons[id].quizPassed) {
        quizArea.classList.add('hidden');
        lessonNavFooter.classList.remove('hidden');
        
        const nextLessonId = id + 1;
        if (nextLessonId <= LESSONS.length) {
            nextLessonBtn.onclick = () => openLesson(nextLessonId);
            nextLessonBtn.textContent = `Go to Lesson ${nextLessonId}: ${LESSONS[nextLessonId-1].title} `;
            const arrowIcon = document.createElement('i');
            arrowIcon.className = 'fas fa-arrow-right';
            nextLessonBtn.appendChild(arrowIcon);
        } else {
            nextLessonBtn.textContent = 'View Certificate ';
            const trophyIcon = document.createElement('i');
            trophyIcon.className = 'fas fa-trophy';
            nextLessonBtn.appendChild(trophyIcon);
            nextLessonBtn.onclick = () => showSection('certificate');
        }
    } else {
        quizArea.classList.remove('hidden');
        lessonNavFooter.classList.add('hidden');
        startStepByStepQuiz(id);
    }

    const wrapper = document.querySelector('.lesson-content-wrapper');
    wrapper.scrollTop = 0;
    wrapper.onscroll = () => updateReadProgress(id, wrapper);
    updateReadProgress(id, wrapper, true);
}

function updateReadProgress(lessonId, container, init = false) {
    const scrollable = container.scrollHeight - container.clientHeight;
    const scrolled = container.scrollTop;
    let progress = 0;

    if (scrollable > 0) {
        progress = Math.min(100, Math.round((scrolled / scrollable) * 100));
    }

    if (init) {
        progress = userProgress.lessons[lessonId].readProgress || 0;
    } else {
        userProgress.lessons[lessonId].readProgress = progress;
        saveProgress();
    }

    document.getElementById('lesson-read-progress').style.width = `${progress}%`;
    document.getElementById('read-progress-percent').textContent = `${progress}%`;
}

function shuffleAnswers(options, correctAnswerIndex) {
    const indexed = options.map((opt, idx) => ({ opt, idx }));
    
    for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    
    const correctIndex = indexed.findIndex(item => item.idx === correctAnswerIndex);
    
    return {
        options: indexed.map(item => item.opt),
        correctIndex: correctIndex
    };
}

function startStepByStepQuiz(lessonId) {
    currentQuizState = {
        lessonId: lessonId,
        questions: QUIZZES[lessonId],
        currentIndex: 0,
        userAnswers: new Array(QUIZZES[lessonId].length).fill(null),
        started: false
    };

    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-question-display').innerHTML = '';
    document.getElementById('quiz-navigation').classList.remove('hidden');
    document.getElementById('quiz-next-btn').onclick = handleQuizNext;
    document.getElementById('quiz-next-btn').textContent = "Next Question";
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const state = currentQuizState;
    const q = state.questions[state.currentIndex];
    
    document.getElementById('quiz-step-indicator').textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
    
    const shuffledOptions = shuffleAnswers(q.options, q.answer);
    
    const container = document.getElementById('quiz-question-display');
    container.innerHTML = `
        <div class="quiz-question-single">
            <h4>${q.q}</h4>
            ${shuffledOptions.options.map((opt, idx) => `
                <div class="quiz-option" data-option="${idx}">
                    <input type="radio" name="current-question" value="${idx}" id="opt-${idx}">
                    <label for="opt-${idx}">${opt}</label>
                </div>
            `).join('')}
        </div>
    `;
    
    if (state.userAnswers[state.currentIndex] !== null && typeof state.userAnswers[state.currentIndex] === 'object') {
        const prevSelected = container.querySelector(`.quiz-option[data-option="${state.userAnswers[state.currentIndex].shuffledIndex}"]`);
        if (prevSelected) {
            prevSelected.classList.add('selected');
            prevSelected.querySelector('input').checked = true;
        }
    }

    container.querySelectorAll('.quiz-option').forEach(opt => {
        opt.onclick = () => {
            container.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            opt.querySelector('input').checked = true;
            state.userAnswers[state.currentIndex] = {
                shuffledIndex: parseInt(opt.dataset.option),
                correctIndex: shuffledOptions.correctIndex,
                original: q.answer
            };
        };
    });
}

function handleQuizNext() {
    const state = currentQuizState;
    const selectedValue = state.userAnswers[state.currentIndex];
    
    if (selectedValue === null || selectedValue === undefined) {
        alert('Please select an answer before proceeding.');
        return;
    }
    
    if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex++;
        renderQuizQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    const state = currentQuizState;
    let correct = 0;
    
    const reviewHTML = state.questions.map((q, idx) => {
        const userAns = state.userAnswers[idx];
        
        let isCorrect;
        let userAnswerText;
        
        if (typeof userAns === 'object' && userAns !== null && userAns.shuffledIndex !== undefined) {
            isCorrect = userAns.shuffledIndex === userAns.correctIndex;
            userAnswerText = q.options[q.answer];
        } else if (typeof userAns === 'number') {
            isCorrect = userAns === q.answer;
            userAnswerText = q.options[userAns];
        } else {
            isCorrect = false;
            userAnswerText = 'Not answered';
        }
        
        if (isCorrect) correct++;
        
        const correctAnswerText = q.options[q.answer];

        return `
            <div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
                <strong>Q${idx + 1}:</strong> ${q.q}<br>
                <strong>Your answer:</strong> ${userAnswerText || 'Not answered'}<br>
                ${!isCorrect ? `<strong>Correct answer:</strong> ${correctAnswerText}<br>` : ''}
                ${!isCorrect ? `<em>Hint:</em> ${q.hint}` : ''}
            </div>
        `;
    }).join('');
    
    const passed = correct >= 4;
    
    document.getElementById('quiz-question-display').innerHTML = '';
    document.getElementById('quiz-navigation').classList.add('hidden');
    
    const resultsDiv = document.getElementById('quiz-results');
    resultsDiv.classList.remove('hidden');
    
    document.getElementById('quiz-score').innerHTML = `
        <strong class="${passed ? 'result-message success' : 'result-message fail'}">
            You scored ${correct} out of ${state.questions.length}. ${passed ? '✅ You passed!' : '❌ You need 4 correct to pass.'}
        </strong>
    `;
    
    document.getElementById('quiz-review').innerHTML = reviewHTML;
    document.getElementById('quiz-hints').innerHTML = '';

    if (!passed) {
        document.getElementById('quiz-hints').innerHTML = `
            <h4><i class="fas fa-lightbulb"></i> Study Tips:</h4>
            <p>Review the lesson material carefully, especially sections mentioned in the hints above. Focus on mastering Entrave's core concepts before retrying.</p>
        `;
        document.getElementById('retry-quiz-btn').classList.remove('hidden');
        document.getElementById('retry-quiz-btn').onclick = () => startStepByStepQuiz(state.lessonId);
        document.getElementById('finish-quiz-btn').classList.add('hidden');
    } else {
        userProgress.lessons[state.lessonId].quizPassed = true;
        userProgress.lessons[state.lessonId].completed = true;
        saveProgress();
        showLessonCompletedNotification(state.lessonId);
        
        document.getElementById('finish-quiz-btn').classList.remove('hidden');
        document.getElementById('finish-quiz-btn').onclick = () => showSection('lessons');
        document.getElementById('retry-quiz-btn').classList.add('hidden');
    }
}

function showLessonCompletedNotification(lessonId) {
    const notification = document.getElementById('lesson-completed-notification');
    const message = document.getElementById('completed-message');
    message.textContent = `Lesson ${lessonId} Completed! 🚀`;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 2500);
}

function renderFlashcards() {
    const grid = document.getElementById('flashcard-grid');
    if (!grid) return;
    grid.innerHTML = '';

    FLASHCARDS.forEach(cardInfo => {
        const wrapper = document.createElement('div');
        wrapper.className = 'flashcard-wrapper';

        const card = document.createElement('div');
        card.className = 'flashcard';
        card.innerHTML = `
            <div class="flashcard-front section-card">${cardInfo.term}</div>
            <div class="flashcard-back section-card">
                <p><strong>${cardInfo.term}</strong></p>
                <p>${cardInfo.definition}</p>
            </div>
        `;
        card.addEventListener('click', () => card.classList.toggle('flipped'));

        wrapper.appendChild(card);
        grid.appendChild(wrapper);
    });
}

function renderLibrary() {
    const container = document.getElementById('library-content');
    if (!container) return;
    container.innerHTML = '';

    LIBRARY_ENTRIES.forEach(entry => {
        const item = document.createElement('div');
        item.className = 'library-item section-card';
        item.innerHTML = `
            <h3>${entry.title}</h3>
            <p>${entry.content}</p>
        `;
        container.appendChild(item);
    });
}

function checkCertificateEligibility() {
    const total = LESSONS.length;
    const completed = LESSONS.filter(lesson => userProgress.lessons[lesson.id]?.quizPassed).length;

    const message = document.getElementById('certificate-message');
    const img = document.getElementById('certificate-display');
    const button = document.getElementById('download-certificate');

    if (completed === total) {
        message.textContent = "🎉 Congratulations! You have completed Entrave Academy and earned your Prediction Markets Certification!";
        img.classList.remove('hidden');
        button.classList.remove('hidden');
        button.onclick = () => alert("Certificate ready! You're now certified in prediction markets on Entrave. Visit entrave.com to start trading.");
        triggerConfetti();
    } else {
        message.textContent = `Complete ${total - completed} more lesson${total - completed !== 1 ? 's' : ''} to earn your Entrave Academy Certification.`;
        img.classList.add('hidden');
        button.classList.add('hidden');
    }
}

function triggerConfetti() {
    const confettiColors = ['#FF9500', '#6F42C1', '#00D97E', '#FFD93D', '#FF7A00'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.setProperty('--confetti-color', confettiColors[Math.floor(Math.random() * confettiColors.length)]);
        confetti.style.setProperty('--x', `${Math.random() * 200 - 100}vw`);
        confetti.style.setProperty('--fall-duration', `${Math.random() * 3 + 2}s`);
        confetti.style.setProperty('--fall-delay', `${Math.random() * 5}s`);
        document.body.appendChild(confetti);

        confetti.addEventListener('animationend', () => confetti.remove());
    }
}

function openMarketSimulator() {
    document.getElementById('market-simulator-modal').classList.remove('hidden');
    document.getElementById('market-setup').classList.remove('hidden');
    document.getElementById('trading-phase').classList.add('hidden');
    priceHistory = [];
    marketSimulatorState = null;
}

function closeMarketSimulator() {
    document.getElementById('market-simulator-modal').classList.add('hidden');
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
}

function createMarket() {
    const question = document.getElementById('market-question').value;
    const liquidity = parseFloat(document.getElementById('initial-liquidity').value);
    const probability = parseInt(document.getElementById('initial-probability').value) / 100;

    if (!question || !liquidity || probability <= 0 || probability >= 1) {
        alert('Please fill all fields with valid values');
        return;
    }

    const yesPrice = probability;
    const noPrice = 1 - probability;

    marketSimulatorState = {
        question: question,
        initialLiquidity: liquidity,
        yesPrice: yesPrice,
        noPrice: noPrice,
        totalLiquidity: liquidity,
        yesShares: liquidity / yesPrice,
        noShares: liquidity / noPrice,
        totalVolume: 0,
        userYesHeld: 0,
        userNoHeld: 0,
        userSpent: 0,
        priceHistory: [{ yes: yesPrice, no: noPrice }]
    };

    document.getElementById('market-title').textContent = question;
    document.getElementById('market-setup').classList.add('hidden');
    document.getElementById('trading-phase').classList.remove('hidden');
    
    updateMarketDisplay();
    startMarketAnimation();
}

function startMarketAnimation() {
    const updatePrices = () => {
        const state = marketSimulatorState;
        const change = (Math.random() - 0.5) * 0.02;
        state.yesPrice = Math.max(0.01, Math.min(0.99, state.yesPrice + change));
        state.noPrice = 1 - state.yesPrice;
        
        state.priceHistory.push({ yes: state.yesPrice, no: state.noPrice });
        
        updateMarketDisplay();
        updatePriceHistoryChart();

        animationFrameId = requestAnimationFrame(updatePrices);
    };

    updatePrices();
}

function buyShares(type) {
    const state = marketSimulatorState;
    const amount = parseFloat(document.getElementById('trade-amount').value);

    if (!amount || amount <= 0) {
        alert('Enter a valid amount');
        return;
    }

    if (type === 'yes') {
        const shares = amount / state.yesPrice;
        state.userYesHeld += shares;
        state.yesPrice += 0.02;
        state.noPrice = 1 - state.yesPrice;
    } else {
        const shares = amount / state.noPrice;
        state.userNoHeld += shares;
        state.noPrice += 0.02;
        state.yesPrice = 1 - state.noPrice;
    }

    state.userSpent += amount;
    state.totalVolume += amount;

    updateMarketDisplay();
    updatePriceHistoryChart();
}

function updateMarketDisplay() {
    const state = marketSimulatorState;

    document.getElementById('total-liquidity-display').textContent = `$${state.totalLiquidity.toFixed(2)}`;
    document.getElementById('total-volume-display').textContent = `$${state.totalVolume.toFixed(2)}`;
    document.getElementById('yes-price').textContent = `$${state.yesPrice.toFixed(2)}`;
    document.getElementById('no-price').textContent = `$${state.noPrice.toFixed(2)}`;
    document.getElementById('yes-probability').textContent = `${(state.yesPrice * 100).toFixed(1)}%`;
    document.getElementById('no-probability').textContent = `${(state.noPrice * 100).toFixed(1)}%`;
    document.getElementById('yes-held').textContent = state.userYesHeld.toFixed(2);
    document.getElementById('no-held').textContent = state.userNoHeld.toFixed(2);

    const yesValue = state.userYesHeld * state.yesPrice;
    const noValue = state.userNoHeld * state.noPrice;
    const totalValue = yesValue + noValue;
    const pnl = totalValue - state.userSpent;

    document.getElementById('portfolio-pnl').textContent = (pnl >= 0 ? '+' : '') + `$${pnl.toFixed(2)}`;
    
    const points = Math.floor(state.totalVolume * 10);
    document.getElementById('portfolio-points').textContent = points;
}

function updatePriceHistoryChart() {
    const canvas = document.getElementById('price-history-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    canvas.width = width;
    canvas.height = height;

    ctx.fillStyle = 'rgba(15, 15, 15, 0.3)';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(255, 149, 0, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    const state = marketSimulatorState;
    if (state.priceHistory.length < 2) return;

    // YES line
    ctx.strokeStyle = '#FF9500';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < state.priceHistory.length; i++) {
        const x = (i / Math.max(1, state.priceHistory.length - 1)) * width;
        const y = height - (state.priceHistory[i].yes * height * 0.9) - height * 0.05;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // NO line
    ctx.strokeStyle = '#6F42C1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < state.priceHistory.length; i++) {
        const x = (i / Math.max(1, state.priceHistory.length - 1)) * width;
        const y = height - (state.priceHistory[i].no * height * 0.9) - height * 0.05;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();
}

function resolveMarket(outcome) {
    const state = marketSimulatorState;
    const yesValue = state.userYesHeld;
    const noValue = state.userNoHeld;

    let reward = 0;
    if (outcome === 'yes') {
        reward = yesValue;
    } else {
        reward = noValue;
    }

    const message = reward > 0 
        ? `✅ Correct! You won $${reward.toFixed(2)}!`
        : `❌ Incorrect. You lost your position.`;

    alert(message);
    closeMarketSimulator();
}