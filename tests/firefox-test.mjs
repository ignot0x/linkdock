import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fakeBookmarks} from './fake-bookmarks.mjs';
// Manifest: Firefox needs an event-page background, a gecko ID and no Chrome-only permissions.
const manifest=JSON.parse(fs.readFileSync('dist/firefox/manifest.json','utf8'));
assert.deepEqual(manifest.background,{scripts:['background.js'],type:'module'});
assert.match(manifest.browser_specific_settings.gecko.id,/^[\w.-]+@[\w.-]+$/);
assert.ok(manifest.permissions.includes('bookmarks'));assert.ok(!manifest.permissions.includes('favicon'));
assert.equal(manifest.options_page,undefined);assert.equal(manifest.options_ui.page,'options.html');
const bookmarks=fakeBookmarks('firefox');let stored={};
globalThis.browser={bookmarks,storage:{local:{set:async data=>{Object.assign(stored,structuredClone(data));}}}};
const {browserName,nativeFavicons}=await import('../dist/firefox/browser.mjs');
assert.equal(browserName,'Firefox');assert.equal(nativeFavicons,false);
const {capture,apply}=await import('../dist/firefox/native.mjs');
const bar='toolbar_____';
const folder=await bookmarks.create({parentId:bar,title:'Ordner'});
const link=await bookmarks.create({parentId:folder.id,title:'A',url:'https://a.test'});
const separator=await bookmarks.create({parentId:bar,type:'separator'});
const menu=await bookmarks.create({parentId:'menu________',title:'Menü',url:'https://menu.test'});
const state={items:[]};const save=async next=>{stored.state=structuredClone(next);};
await capture(state);
assert.equal(state.native.barId,bar);
assert.deepEqual(state.items.map(i=>[i.type,i.title]).sort(),[['bookmark','A'],['folder','Ordner']]);
assert.equal(state.native.skipped,1);// separator stays local, never becomes a folder
// LinkDock edits reach the Firefox toolbar; separator and menu stay untouched.
state.items.push({id:'new',type:'bookmark',title:'Neu',url:'https://new.test',parentId:null,position:5});
state.items.find(i=>i.title==='A').title='A umbenannt';
await apply(state,save);
assert.equal((await bookmarks.get(link.id))[0].title,'A umbenannt');
assert.equal((await bookmarks.getChildren(bar)).filter(n=>n.url==='https://new.test/').length,1);
assert.equal((await bookmarks.get(separator.id))[0].type,'separator');
assert.equal((await bookmarks.get(menu.id))[0].parentId,'menu________');
// Removing all synced entries keeps the separator in place.
state.items=[];await apply(state,save);
assert.deepEqual((await bookmarks.getChildren(bar)).map(n=>n.id),[separator.id]);
// Error messages name Firefox, not Chrome.
await bookmarks.update(separator.id,{title:'x'});state.items=[{id:'z',type:'bookmark',title:'Z',url:'https://z.test',parentId:null,position:0}];
await assert.rejects(apply(state,save),/Firefox/);
// Background registers listeners even though Firefox lacks reorder/import events.
const event={addListener(){}};
Object.assign(globalThis.browser,{permissions:{contains:async()=>true},
 storage:{local:{get:async()=>({}),set:async()=>{}}},
 action:{setBadgeBackgroundColor:async()=>{},setBadgeText:async()=>{}},
 runtime:{id:'test',getURL:()=>'moz-extension://test/',onMessage:event,onInstalled:event,onStartup:event},
 alarms:{get:async()=>true,create:async()=>{},onAlarm:event}});
await import('../dist/firefox/background.js');
console.log('PASS: Firefox manifest, toolbar detection, separators and other roots preserved, bidirectional edits, background without Chrome-only events');
