import fs from "node:fs";
import { feature } from "topojson-client";
import { geoPath, geoEquirectangular, geoContains } from "d3-geo";
import { EVENTS, SNAPS, SILK, ERAS, UZ } from "./data.mjs";
import { T3, F3 } from "./ev3.mjs";
import { TR, REG3, CAT3, RU, EN } from "./i18n.mjs";
import { QB } from "./qb.mjs";
import { ST, RES } from "./study.mjs";
import { GUIDE } from "./g7.mjs";
import { GUIDE8 } from "./g8.mjs";
import { GUIDE9 } from "./g9.mjs";
import { GUIDE10 } from "./g10.mjs";
import { GUIDE11 } from "./g11.mjs";
import { GUIDE6 } from "./g6.mjs";
import { MOCKS } from "./mocks.mjs";
import { GU7 } from "./gu7.mjs";
import { GU8 } from "./gu8.mjs";
import { GU9 } from "./gu9.mjs";
import { GU10 } from "./gu10.mjs";

const W = 1000, H = (W / 360) * 142;
const topo = JSON.parse(fs.readFileSync("node_modules/world-atlas/countries-110m.json", "utf8"));
const fc = feature(topo, topo.objects.countries);
const s = W / (2 * Math.PI);
const proj = geoEquirectangular().scale(s).translate([W / 2, (s * 84 * Math.PI) / 180]).clipExtent([[0, 0], [W, H]]);
const gp = geoPath(proj).digits(1);
const skip = new Set(["Antarctica", "Fr. S. Antarctic Lands"]);
const countries = [], feats = [];
for (const f of fc.features) { const n = f.properties.name; if (skip.has(n)) continue; const d = gp(f); if (d) { countries.push([n, d]); feats.push(f); } }
const names = new Set(countries.map((c) => c[0]));
const unknown = new Set();
for (const sn of SNAPS) for (const p of sn.p) for (const m of p.m) if (!names.has(m)) unknown.add(m);
console.log("countries", countries.length, "unknown:", [...unknown]);
const noRu = countries.map((c) => c[0]).filter((n) => !RU[n]); console.log("no RU:", noRu);

// yer sharchasi uchun quruqlik nuqtalari (3 daraja)
const land = [];
for (let lo = -179; lo < 180; lo += 3) for (let la = -55; la <= 83; la += 3) {
  if (feats.some((f) => geoContains(f, [lo, la]))) land.push(lo, la);
}
console.log("land dots", land.length / 2);

let miss = 0;
for (const e of EVENTS) { if (!T3[e.w]) { console.log("NO T3", e.w); miss++; } else e.T = [T3[e.w][0], T3[e.w][1], T3[e.w][2], T3[e.w][3]]; if (F3[e.w]) e.F = F3[e.w]; }
for (const k of Object.keys(F3)) if (!EVENTS.some((e) => e.w === k)) { console.log("F3 orphan", k); miss++; }
for (const q of QB) if (!EVENTS.some((e) => e.w === q.w)) { console.log("QB orphan", q.w); miss++; }

// tarjima to'liqligi
const need = new Set();
for (const sn of SNAPS) { need.add(sn.k); need.add(sn.s); for (const p of sn.p) { need.add(p.n); if (p.note) need.add(p.note); } }
for (const e of ERAS) { need.add(e.n); need.add(e.d); }
for (const p of SILK.pts) need.add(p[0]);
const js = fs.readFileSync("p.js", "utf8").replace("/*GUIDE*/", () => fs.readFileSync("pg.js", "utf8") + "\n" + fs.readFileSync("features.js", "utf8"));
for (const m of js.matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)) need.add(m[1]);
for (const m of js.matchAll(/\[\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*\(\)=>|\['(?:order|map|quiz|mem)','([^']+)','([^']+)'/g)) { for (const x of m.slice(1)) if (x && /[A-Za-z]/.test(x) && x.length > 3) need.add(x); }
for (const m of js.matchAll(/ILINES=\[([^\]]+)\]/g)) for (const x of m[1].matchAll(/'((?:[^'\\]|\\.)*)'/g)) need.add(x[1]);
for (const m of js.matchAll(/\['(?:map|tl|era|enc|quiz|play)','([^']+)','([^']+)'\]/g)) { need.add(m[1]); need.add(m[2]); }
for (const m of js.matchAll(/\[(?:EV\.length|Object\.keys\(D\.reg\)\.length|yMax-yMin|\d),'([^']+)'\]/g)) need.add(m[1]);
for (const m of js.matchAll(/msg=pc>=90\?'((?:[^'\\]|\\.)*)':pc>=70\?'((?:[^'\\]|\\.)*)':pc>=50\?'((?:[^'\\]|\\.)*)':'((?:[^'\\]|\\.)*)'/g)) for (const x of m.slice(1)) need.add(x);
for (const m of js.matchAll(/\['(?:all|qad|orta|yangi|eng|silk)','([^']+)'/g)) need.add(m[1]);
for (const k of ['Imtihon savollari (qo‘llanmadan, o‘zbekcha)','Hammasi','Jahon tarixi','O‘zbekiston tarixi','Takrorlash kerak']) need.add(k);
const body = fs.readFileSync("p-body.html", "utf8");
for (const m of body.matchAll(/>([^<>]+)</g)) { const x = m[1].trim(); if (x && !x.startsWith("<!--")) need.add(x); }
for (const m of body.matchAll(/(?:placeholder|aria-label)="([^"]+)"/g)) need.add(m[1]);
const same = new Set(["UZ", "EN", "RU", "+", "−", "⌂", "Natural Earth", "Wikidata", "Wikipedia"]);
const missing = [...need].filter((k) => !TR[k] && !same.has(k) && !/^[\d\s.,:%/→+−·-]+$/.test(k) && !/^<b>/.test(k) || (/^<b>/.test(k) && !TR[k]));
console.log("MISSING TR:", missing.length); for (const k of missing) console.log("  -", k.slice(0, 120));

const data = { c: countries, uz: UZ, ru: RU, en: EN, ev: EVENTS, snaps: SNAPS, silk: SILK, eras: ERAS, reg: REG3, cat: CAT3, tr: TR, qb: QB, land, st: ST, res: RES, gd: { 7: GUIDE, 8: GUIDE8, 9: GUIDE9, 10: GUIDE10, 11: GUIDE11, 6: GUIDE6 }, mk: MOCKS, gu: { 7: GU7, 8: GU8, 9: GU9, 10: GU10 } };
const json = JSON.stringify(data);
const head = fs.readFileSync("p-head.html", "utf8"), css = fs.readFileSync("p.css", "utf8") + fs.readFileSync("p2.css", "utf8");
const jsOut = js.replace("/*DATA*/null", () => json.replace(/<\//g, "<\\/"));
const frag = head + "<style>" + css + "</style>" + body + "<script>" + jsOut + "</script>";
fs.writeFileSync("tarix-atlasi.html", frag);
fs.writeFileSync("test.html", `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${frag}</body></html>`);
fs.writeFileSync("chk.js", jsOut);
// Production page for Vercel (repo root)
{
  const headNoTitle = head.replace(/<title>[\s\S]*?<\/title>/, "").replace(/<meta name="claude:[^>]*>\n?/g, "");
  const page = `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ethnos — World History Atlas</title><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#0f3d44"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icon-192.png"><meta name="description" content="Ethnos — interaktiv tarix atlasi: xaritalar, vaqt chiziqlari, qo‘llanmalar, testlar va Milliy sertifikat mock imtihonlari.">${headNoTitle}</head><body><style>${css}</style>${body}<script>${jsOut}</script><script defer src="/_vercel/insights/script.js"></script></body></html>`;
  fs.writeFileSync("../index.html", page);
  console.log("index.html KB", (page.length / 1024).toFixed(0));
}
console.log("size KB", (frag.length / 1024).toFixed(0), "issues", miss);
