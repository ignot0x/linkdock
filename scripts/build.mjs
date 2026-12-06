import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const {version}=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
const common=JSON.parse(fs.readFileSync(path.join(root,'extension/manifest.json'),'utf8'));
const platforms=['chrome','firefox','safari'];
// Platforms that synchronize the browser's own bookmarks toolbar.
const native=new Set(['chrome','firefox']);
const specific={
 chrome:{
  permissions:['bookmarks','favicon'],
  background:{service_worker:'background.js',type:'module'},
  minimum_chrome_version:'120'
 },
 firefox:{
  permissions:['bookmarks'],
  // Firefox runs MV3 backgrounds as event pages, not service workers.
  background:{scripts:['background.js'],type:'module'},
  browser_specific_settings:{gecko:{
   id:'linkdock@ignot0x.github.io',
   strict_min_version:'140.0',
   // Bookmarks are sent to the user's own LinkDock server.
   data_collection_permissions:{required:['bookmarksInfo']}
  }}
 },
 safari:{
  permissions:[],
  background:{scripts:['background.js'],type:'module',persistent:false}
 }
};
for(const platform of platforms){
  const destination=path.join(root,'dist',platform);
  fs.mkdirSync(destination,{recursive:true});
  // This script owns only dist/<platform>, never browser profiles.
  fs.rmSync(destination,{recursive:true,force:true});
  fs.cpSync(path.join(root,'extension/shared'),destination,{recursive:true});
  if(native.has(platform))fs.cpSync(path.join(root,'extension/native'),destination,{recursive:true});
  fs.cpSync(path.join(root,'extension/platform',platform),destination,{recursive:true});
  const {permissions,...rest}=specific[platform];
  const manifest={...common,version,
    permissions:['storage','alarms','activeTab','unlimitedStorage',...permissions],
    ...rest};
  if(platform==='firefox'){
    // Firefox has no options_page key; options_ui opens the page in a tab.
    delete manifest.options_page;
    manifest.options_ui={page:'options.html',open_in_tab:true};
  }
  fs.writeFileSync(path.join(destination,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
}
console.log(`Built Chrome, Firefox and Safari ${version} in dist/.`);
