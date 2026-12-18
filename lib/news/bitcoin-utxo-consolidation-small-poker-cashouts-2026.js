export default {
  slug: "bitcoin-utxo-consolidation-small-poker-cashouts-2026",
  title: "Small Bitcoin Poker Cashouts: UTXO Consolidation Guide",
  excerpt: "Lots of small Bitcoin poker cashouts can make your next deposit cost more. Learn how UTXOs work, when to consolidate and how to keep network fees low.",
  category: "Crypto",
  date: "2026-12-17",
  author: "OnlinePokerBonuses Editorial Team",
  readingTime: 7,
  tags: ["Bitcoin", "UTXO", "network fees", "crypto cashouts", "coin control", "crypto banking"],
  body: [
    { p: "You cash out $60 from a poker site, then $45, then $110, all in Bitcoin and all to your own wallet. A few months later you send $500 back for a new deposit and the network fee is several times what you expected. Nothing has gone wrong. Your wallet is paying to gather up a pile of small pieces, and Bitcoin charges by the piece." },
    { p: "Those pieces are called UTXOs, and knowing how they work can save regular players real money. This guide explains why small cashouts add up to bigger fees, how to run the numbers and when it is worth combining them. If you are still choosing a room to play at, compare crypto-friendly offers on our [best poker bonuses](/best-poker-bonuses/) page first, then come back before you fund your account." },
    { h2: "What a UTXO is, in poker terms" },
    { p: "UTXO stands for unspent transaction output. The name is clumsy, but the idea is simple: think of each one as a chip. When a poker room sends you Bitcoin, you receive one chip with that exact value. Ten cashouts give you ten chips of ten different sizes. Your wallet shows a single total, but underneath it is holding all ten separately." },
    { p: "When you spend, the wallet picks enough chips to cover the amount and hands them over whole. If they add up to more than you are sending, the difference comes back to you as a new chip, known as change. The important part is that every chip you hand over takes up space in the transaction, and space is what you pay for." },
    { h2: "Why more pieces means a higher fee" },
    { p: "Bitcoin fees depend on the size of the transaction in virtual bytes (vB), not on the dollar amount. A $50 payment and a $50,000 payment cost the same if they have the same structure. Each input, or chip spent, adds roughly the following:" },
    { ul: [
      "**Legacy addresses (starting with 1):** about 148 vB per input.",
      "**Nested SegWit (often starting with 3):** about 91 vB per input.",
      "**Native SegWit (starting with bc1q):** about 68 vB per input.",
      "**Taproot (starting with bc1p):** about 58 vB per input."
    ] },
    { p: "A simple deposit from a native SegWit wallet, with one input and two outputs, comes to around 141 vB. The same deposit built from twelve small inputs is close to 889 vB, more than six times the size and therefore more than six times the fee." },
    { p: "At a quiet rate of 5 sats per vB, that is about 700 sats against 4,400 sats. Few players would notice. At a congested 50 sats per vB, it becomes roughly 7,000 sats against 44,400 sats. If Bitcoin were priced at $100,000, a round number used purely for illustration, the gap would be about $7 versus $44. On a $500 deposit, that is a painful amount to lose before a card is dealt." },
    { h2: "What consolidation does" },
    { p: "Consolidation means sending your own coins to yourself in one transaction, so that many small UTXOs become a single larger one. You still pay for every input, but you choose when. Doing it while fees are low locks in a cheap price for work your wallet would otherwise do at a busier time." },
    { p: "Using the same twelve inputs, a consolidation transaction is about 858 vB. At 2 sats per vB, it costs around 1,700 sats. When you later deposit during a 50-sat spike, your wallet spends one input and pays about 7,000 sats. The total is under 9,000 sats, compared with more than 44,000 if you had left the pieces alone." },
    { p: "The saving depends entirely on that difference in fee rates. If fees are the same on both days, consolidating costs you slightly more overall because you have paid for an additional transaction." },
    { h2: "When it is worth doing" },
    { p: "Consolidating makes sense when most of these apply:" },
    { ul: [
      "You control the wallet yourself, with your own recovery phrase.",
      "You have built up roughly eight or more small UTXOs.",
      "Current network fees are near the low end of their recent range.",
      "You expect to move the coins again, such as for a reload or a transfer to an exchange."
    ] },
    { p: "It is not worth the effort if your Bitcoin sits in an exchange account or another custodial wallet. Those services pool customer funds and manage inputs internally, so you pay whatever withdrawal fee they set. It also makes little sense if you plan to hold a few pieces for years without touching them, or if an individual UTXO is so small that spending it costs more than it is worth." },
    { h3: "How to consolidate, step by step" },
    { ol: [
      "**Check the current fee rate.** Use your wallet's estimate or a public block explorer. Weekends and overnight hours in North America are often quieter, though never guaranteed.",
      "**Look at your UTXOs.** Wallets with a feature called coin control list each one. Simpler wallets may not show them at all.",
      "**Generate a fresh receive address** in the same wallet, ideally native SegWit or Taproot.",
      "**Send the selected coins to that address** with the fee deducted from the amount, so that no change output is created.",
      "**Choose a low, patient fee.** You are not rushing to register for a tournament, so waiting several hours or longer is fine. Make sure your wallet supports raising the fee later in case it stalls.",
      "**Wait for confirmation** before you use the combined coins for a deposit."
    ] },
    { p: "Never use a poker cashier address as the destination for a consolidation you do not intend as a deposit. Send to your own wallet, check the first and last characters of the address, and only then broadcast." },
    { h2: "The privacy trade-off" },
    { p: "Combining coins has a side effect. Spending several UTXOs together publicly suggests that they belong to the same person. If some came from poker cashouts and others from an exchange account in your name, a consolidation ties those histories together on a permanent public record." },
    { p: "Many players will not mind. If you do, keep poker funds in a separate wallet or account and consolidate only within it. Labeling each incoming payment with the room and the date also makes this easier, and the same labels help when you put your records together at tax time." },
    { p: "Be wary of tiny deposits you do not recognize. Senders sometimes scatter minute amounts across many addresses and watch where they move, a practice known as a dust attack. The coins cannot harm your wallet by sitting there. If your wallet lets you freeze them, do so and leave them out of any consolidation." },
    { h2: "Better still, create fewer small pieces" },
    { p: "The cheapest consolidation is the one you never need. A few habits reduce the problem at the source:" },
    { ul: [
      "**Cash out less often in larger amounts.** One $300 withdrawal creates one UTXO, while six $50 withdrawals create six. Balance this against how much you are comfortable leaving on a poker site.",
      "**Use a lower-fee coin for small transfers.** Litecoin and some stablecoin networks usually cost far less to move, if your room supports them.",
      "**Stay on modern address types.** Native SegWit inputs are less than half the size of legacy ones."
    ] },
    { p: "Check the cashier rules at your own room before you settle on a routine, since minimum withdrawals, fees and supported coins differ. Our reviews of [Americas Cardroom](/reviews/americas-cardroom/) and [BetOnline Poker](/reviews/betonline-poker/) outline the banking options at the largest room on each network." },
    { h3: "A note on records and tax" },
    { p: "Moving coins between wallets you own is generally not treated as a sale in the US or Canada, but the network fee and your cost basis records can still matter. Save the transaction ID and note that it was an internal transfer. Rules change and individual situations vary, so ask a qualified tax professional if the amounts are significant." },
    { h2: "The bottom line" },
    { p: "Every small Bitcoin cashout is another piece your wallet will have to pay to move one day. Combine them when fees are low, keep poker coins separate from everything else, and withdraw in sensible amounts so the pile never grows too large. When you are ready to deposit, our guide on [how to claim a poker bonus](/how-to-claim/) shows how to enter your code correctly so that your first transfer earns the full match." }
  ],
  faq: [
    { q: "Do I need to consolidate UTXOs if I keep my Bitcoin on an exchange?", a: "No. Exchanges and other custodial services manage inputs internally and charge their own withdrawal fee. Consolidation only matters for wallets where you hold the recovery phrase yourself." },
    { q: "When is the best time to consolidate small Bitcoin cashouts?", a: "When network fees are near the low end of their recent range and you have no urgent need for the coins. The saving comes from paying for many inputs at a low rate instead of during a busy period." }
  ]
};
