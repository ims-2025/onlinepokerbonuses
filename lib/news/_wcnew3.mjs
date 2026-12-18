for (const s of ["cash-game-buy-in-sizing-100bb-short-stack-top-up-online-poker-2026","crypto-payment-processors-poker-cashier-explained-2026","deposit-now-or-january-poker-bonus-timing-2026"]) {
  const a=(await import("./"+s+".js")).default;
  let t=a.body.map(b=>b.p||b.h2||b.h3||b.quote||(b.ul||b.ol||[]).join(" ")||"").join(" ");
  const links=[...JSON.stringify(a.body).matchAll(/\]\((\/[^)]*)\)/g)].map(m=>m[1]);
  console.log(s,"words",t.split(/\s+/).length,"title",a.title.length,"exc",a.excerpt.length,"h2",a.body.filter(b=>b.h2).length,links.join(","));
}
