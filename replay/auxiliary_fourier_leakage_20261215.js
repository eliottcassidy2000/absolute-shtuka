'use strict';const assert=require('node:assert/strict');let checks=0;
function digits(i,q,d){return Array.from({length:d},()=>{const x=i%q;i=Math.floor(i/q);return x})}
for(const [q,d] of [[2,3],[3,2]]){
 const N=q**d,V=Array.from({length:N},(_,i)=>digits(i,q,d));
 const dot=(x,y)=>x.reduce((s,a,j)=>s+a*y[j],0)%q;
 const dirs=V.filter(v=>v.find(x=>x)!==undefined&&v.find(x=>x)===1);
 const fibers=dirs.map(v=>{
  const used=new Set(),out=[];
  for(let x=0;x<N;x++)if(!used.has(x)){
   const row=Array.from({length:q},(_,c)=>V[x].reduce((s,z,j)=>s+((z+c*v[j])%q)*q**j,0));
   row.forEach(z=>used.add(z));out.push(row);
  }
  return out;
 });
 const B=1<<dirs.length, opt=Array(B).fill(Infinity);
 for(let code=0;code<q**N;code++){
  const col=digits(code,q,N);
  const cost=fibers.map(fs=>fs.reduce((s,f)=>{
   const cnt=Array(q).fill(0);for(const i of f)cnt[col[i]]++;
   return s+cnt.reduce((a,u)=>a+(u-1)**2,0);
  },0));
  for(let b=0;b<B;b++){
   let val=0;for(let j=0;j<dirs.length;j++)if(b&(1<<j))val+=cost[j];
   opt[b]=Math.min(opt[b],val);
  }
 }
 for(let b=0;b<B;b++){
  const wallets=dirs.filter((_,j)=>b&(1<<j));
  const C=Math.min(...V.slice(1).map(a=>wallets.filter(v=>dot(a,v)===0).length));
  assert.equal(opt[b],N*(q-1)*C);checks++;
 }
}
console.log(checks+' exhaustive bank minima verified');
