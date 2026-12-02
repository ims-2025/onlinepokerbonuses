for (const s of ["middle-pair-second-pair-strategy-online-poker-2026","poker-bankroll-on-site-vs-crypto-wallet-how-much-to-keep-2026","player-to-player-poker-transfers-rules-risks-bonuses-2026"]) {
  const a=(await import("./"+s+".js")).default;
  let t=a.body.map(b=>b.p||b.h2||b.h3||(b.ul||b.ol||[]).join(" ")||"").join(" ").replace(/\]\([^)]*\)/g,"]").replace(/\*\*/g,"");
  const links=(JSON.stringify(a.body).match(/\]\(\/[^)]*\)/g)||[]).length;
  console.log(s,"words",t.split(/\s+/).length,"title",a.title.length,"excerpt",a.excerpt.length,"h2",a.body.filter(b=>b.h2).length,"links",links);
}
