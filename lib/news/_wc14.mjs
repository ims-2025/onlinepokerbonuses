for (const s of ["five-card-plo-plo5-explained-holdem-players-bonus-clearing-2026","cashing-out-poker-crypto-canada-cad-off-ramps-interac-2026","raising-the-turn-value-semi-bluff-strategy-online-poker-2026"]) {
  const a=(await import("./"+s+".js")).default;
  let t=a.body.map(b=>b.p||b.h2||b.h3||(b.ul||b.ol||[]).join(" ")||"").join(" ").replace(/\]\([^)]*\)/g,"]").replace(/\*\*/g,"");
  const links=a.body.map(b=>JSON.stringify(b)).join(" ").match(/\]\(\/[^)]*\)/g);
  console.log(s,"words",t.split(/\s+/).length,"title",a.title.length,"excerpt",a.excerpt.length,"h2",a.body.filter(b=>b.h2).length,"links",links.length);
}
