for (const s of ["blind-vs-blind-strategy-sb-vs-bb-online-poker-2026","black-chip-poker-vs-tigergaming-bonus-comparison-2026","small-field-vs-large-field-poker-tournaments-roi-variance-2026"]) {
  const a=(await import("./"+s+".js")).default;
  let t=[...a.body.map(b=>b.p||b.h2||b.h3||b.quote||(b.ul||b.ol||[]).join(" ")||""), ...a.faq.map(f=>f.q+" "+f.a)].join(" ").replace(/\]\([^)]*\)/g,"]").replace(/\*\*/g,"");
  const pillar=(JSON.stringify(a.body).match(/\]\(\/(best-poker-bonuses|usa|canada|bonus-types|how-to-claim|reviews)\//g)||[]).length;
  console.log(s,"words",t.split(/\s+/).length,"title",a.title.length,"excerpt",a.excerpt.length,"h2",a.body.filter(b=>b.h2).length,"links",pillar);
}
