const assert=require('node:assert/strict')
const read=f=>require('node:fs').readFileSync(f,'utf8')
const source='' 
const run=new Function('assert','read',source+'\nreturn (async()=>{'+"for(const m of read('README.md').matchAll(/\\]\\(([^)]+)\\)/g))if(!m[1].includes(':'))assert.ok(read(m[1]).length)\n  for(const title of ['Wildwake','Device security','Release notes'])assert.ok(read('README.md').includes('## '+title))"+'})()')
run(assert,read).then(()=>console.log('Passed'))
