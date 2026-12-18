for (const s of ["americas-cardroom-vs-sportsbetting-ag-poker-bonus-comparison-2026","facing-min-raises-low-stakes-online-poker-strategy-2026","crypto-tax-loss-harvesting-december-poker-players-us-canada-2026"]) {
  const a=(await import("./"+s+".js")).default;
  let t=[...a.body.map(b=>b.p||b.h2||b.h3||b.quote||(b.cta?b.cta.text:"")||(b.ul||b.ol||[]).join(" ")||""), ...a.faq.map(f=>f.q+" "+f.a)].join(" ").replace(/\]\([^)]*\)/g,"]").replace(/\*\*/g,"");
  const pillar=(JSON.stringify(a.body).match(/\]\(\/(best-poker-bonuses|usa|canada|bonus-types|how-to-claim|reviews)\//g)||[]).length;
  console.log(s,"words",t.split(/\s+/).length,"title",a.title.length,"excerpt",a.excerpt.length,"h2",a.body.filter(b=>b.h2).length,"links",pillar);
}
