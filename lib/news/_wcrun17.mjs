import fs from "fs";
for (const s of ["betonline-poker-bonus-poker1000-code-worth-it-2026","usdc-vs-usdt-poker-deposits-base-network-2026","facing-an-overbet-call-fold-raise-online-poker-2026"]) {
  const a=(await import("data:text/javascript,"+encodeURIComponent(fs.readFileSync(new URL("./"+s+".js",import.meta.url),"utf8")))).default;
  const t=a.body.map(b=>b.p||b.h2||b.h3||(b.ul||b.ol||[]).join(" ")).join(" ").replace(/\]\([^)]*\)/g,"").replace(/[\[*]/g,"");
  const links=[...JSON.stringify(a.body).matchAll(/\]\((\/[^)]+)\)/g)].map(m=>m[1]);
  console.log(s,a.slug===s,"words",t.split(/\s+/).length,"title",a.title.length,"excerpt",a.excerpt.length,"h2",a.body.filter(b=>b.h2).length,"faq",a.faq.length,links.join(" "));
  for(const l of links) if(l.startsWith("/news/")&&!fs.existsSync(new URL("./"+l.split("/")[2]+".js",import.meta.url))) console.log("BAD",l);
}
