// Offline extraction of the publisher's publicly embedded annual chart, retrieved 2026-12-10.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const manifest=JSON.parse(readFileSync('archive/manifest.json'));
for(const f of manifest.files){const b=readFileSync('archive/'+f.file);assert.equal(b.length,f.bytes);assert.equal(createHash('sha256').update(b).digest('hex'),f.sha256);}
const raw=readFileSync('archive/annual-chart.html','utf8');
const match=raw.match(/'chartJson': '([^']+)'/);
assert(match,'Expected chartJson string missing');
// Decode only literal escape sequences used by this Google published-chart snapshot; never execute source JS.
assert(!match[1].replace(/\\x[0-9a-fA-F]{2}/g,'').includes('\\'),'Unexpected string escape');
const chart=JSON.parse(match[1].replace(/\\x([0-9a-fA-F]{2})/g,(_,hex)=>String.fromCharCode(parseInt(hex,16))));
assert.equal(chart.options.title,'K-12 School Shooting Database: Incidents by Year 1966-2026');
assert.equal(chart.dataTable.cols.length,2);
const rows=chart.dataTable.rows.map(r=>{assert.equal(r.c.length,2);const [year,incidents]=r.c.map(x=>x.v);assert(Number.isInteger(year));assert(Number.isInteger(incidents)&&incidents>=0);return {year,incidents};}).sort((a,b)=>a.year-b.year);
assert.equal(rows.length,61);assert.equal(new Set(rows.map(r=>r.year)).size,61);
rows.forEach((r,i)=>assert.equal(r.year,1966+i));
assert.equal(rows.at(-1).incidents,181);
writeFileSync('data/annual-incidents.csv','year,incidents,coverage\n'+rows.map(r=>`${r.year},${r.incidents},${r.year===2026?'partial':'full_year'}`).join('\n')+'\n');
console.log(`Built ${rows.length} years; ${rows.reduce((s,r)=>s+r.incidents,0)} incidents in source snapshot; 2026 partial.`);
