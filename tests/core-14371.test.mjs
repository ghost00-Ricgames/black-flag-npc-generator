import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {VERSION, MODULE_ID} from '../scripts/data.mjs';
const moduleManifest=JSON.parse(readFileSync(new URL('../module.json', import.meta.url),'utf8'));
const packageJson=JSON.parse(readFileSync(new URL('../package.json', import.meta.url),'utf8'));

test('published package version, recorded NPC version, and manifest release ZIP stay aligned',()=>{
  assert.equal(VERSION,'0.2.3');
  assert.equal(moduleManifest.version,VERSION);
  assert.equal(packageJson.version,VERSION);
  assert.equal(moduleManifest.id,MODULE_ID);
  assert.match(moduleManifest.download,/\/releases\/download\/v0\.2\.3\/black-flag-npc-generator\.zip$/);
  assert.match(moduleManifest.manifest,/\/main\/module\.json$/);
});

test('Foundry 14.371 support is explicit and Black Flag system is required',()=>{
  assert.equal(moduleManifest.compatibility.minimum,'14.359');
  assert.equal(moduleManifest.compatibility.verified,'14.371');
  const system=moduleManifest.relationships.systems.find(s=>s.id==='black-flag');
  assert.equal(system.type,'system');
  assert.match(system.compatibility.minimum,/^3\.0\./);
});

test('Foundry 14.371 document creation uses new IDs rather than keepId:true',()=>{
  const src=readFileSync(new URL('../scripts/generator.mjs',import.meta.url),'utf8');
  assert.match(src,/delete data\._id;/);
  assert.match(src,/Actor\.create\(data,\{keepId:false\}\)/);
  assert.match(src,/JournalEntry\.create\([\s\S]*?\{keepId:false\}\)/);
  assert.doesNotMatch(src,/[,{]\s*keepId\s*:\s*true\b/);
});