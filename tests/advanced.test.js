const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const context=vm.createContext({L:(a,b)=>a,console,read:()=>({}),write:()=>true});
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'..','advanced.js'),'utf8'),context);
const result=vm.runInContext(`(()=>{
const design={factors:[{name:'soa',levels:'-100,0,100',type:'within'},{name:'stim',levels:'A,B',type:'within'},{name:'group',levels:'X,Y',type:'between'}]};
const opts={participants:24,blocks:2,repetitions:2,seed:42,order:'williams'};
const a=generateTrialList(design,opts),b=generateTrialList(design,opts);
const balance=[];for(let n=2;n<=12;n++){const rows=williams(n),pairs=new Map();for(let x of rows)for(let j=1;j<x.length;j++){let k=x[j-1]+':'+x[j];pairs.set(k,(pairs.get(k)||0)+1)}balance.push([n,rows.length,pairs.size,[...new Set(pairs.values())]])}
let prs=new Map();for(let r of a.rows){let k=r[0]+':'+r[2]+':'+r[4];prs.set(k,(prs.get(k)||0)+1)}
const p=parseDelimited('id;group;value\\r\\n1;"G; A";1,5\\r\\n2;B;3,5',';'),s=descStats([1,2,3,4]);return {deterministic:JSON.stringify(a)===JSON.stringify(b),total:a.rows.length,counts:a.counts,trials:a.trials,balanced:balance,replicate:[...new Set(prs.values())],parsed:p,numeric:numeric(p.rows[0][2],'comma'),stats:s,contrast:contrastWhite('#000000'),valid:validAdvancedBackup('proto',{rows:[{item:'test',status:'done'}]}),sensitive:validAdvancedBackup('violent',{facts:'x'}),moduleCount:Object.keys(advFunctions).length};
})()`,context);
assert.equal(result.deterministic,true);assert.equal(result.total,576);assert.deepEqual(Array.from(result.counts),[12,12]);assert.equal(result.trials,24);assert.equal(result.moduleCount,19);assert.deepEqual(Array.from(result.replicate),[2]);for(const [n,rows,pairs,multiplicity] of result.balanced){assert.equal(rows,n%2?n*2:n);assert.equal(pairs,n*(n-1));assert.equal(multiplicity[0],n%2?2:1);assert.equal(multiplicity.length,1)}assert.equal(result.parsed.rows[0][1],'G; A');assert.equal(result.numeric,1.5);assert.equal(result.stats.mean,2.5);assert.equal(result.stats.median,2.5);assert.equal(result.contrast,21);assert.equal(result.valid,true);assert.equal(result.sensitive,false);
console.log('PASS: 19 advanced modules, reproducibility, Williams balance, CSV parsing, descriptive statistics, backup validation.');
