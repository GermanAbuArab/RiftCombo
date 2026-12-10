#!/usr/bin/env node
// The entry files a re-read batch touches (#807): the `data/combos/<id>.json` of every entry still on
// 2026-07-16 that cites one of the named 07-16 paragraphs, one path per line, sorted. A citation is
// what the remap reads (`citations` in scripts/rules-editions.mjs, given its book the way
// scripts/remap-rules.mjs gives it, a `190.x` wildcard citing its whole block), so the list is the set
// of entries a re-read of those paragraphs can move. Entries already on 2026-10-09 are not read: they
// print 10-09 numbers, which are not the same paragraphs.
//
//   node scripts/citers.mjs core 466.3.c 467.2.c.5
//   node scripts/citers.mjs tournament 505.2
import { BOOKS } from "./rules-editions.mjs";
import { remapRows } from "./lib/remap.mjs";
import { comboPath } from "./lib/combos.mjs";

const [book, ...nums] = process.argv.slice(2);
if (!BOOKS.includes(book) || !nums.length) throw new Error(`usage: node scripts/citers.mjs <${BOOKS.join("|")}> <number>...`);
const wanted = nums.map((n) => `${book} ${n}`);
for (const r of remapRows()) if (wanted.some((w) => r.cites.has(w))) console.log(comboPath(r.id));
