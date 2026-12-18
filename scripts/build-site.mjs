import { mkdir, copyFile, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
await mkdir('dist/site-assets',{recursive:true});
for(const file of ['index.html','styles.css','script.js'])await copyFile(file,'dist/'+file);
for(const file of ['manrope.woff2','font-license.txt'])await copyFile('site-assets/'+file,'dist/site-assets/'+file);
const output=await readdir('dist');
assert.ok(output.every(name=>['index.html','styles.css','script.js','site-assets'].includes(name)),'Only public website assets may be deployed.');
console.log('Built static site. Python assistant and local configuration are excluded.');
