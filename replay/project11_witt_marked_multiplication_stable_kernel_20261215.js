// Node.js; independent polynomial-ring and modular-kernel replay.
const assert=require('node:assert/strict');
const configs=[[2,[1,1]],[2,[1,1,1]],[2,[1,1,0,1]],[2,[1,1,0,0,1]],[3,[1,0,1]],[3,[1,2,0,1]]];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(x,n)=>((x%n)+n)%n;
function ring(p,h,m){
 const f=h.length-1,M=p**m,E=Array.from({length:f},(_,i)=>Array.from({length:f},(_,j)=>+(i===j)));
 const add=(a,b)=>a.map((x,i)=>mod(x+b[i],M)),sc=(a,b)=>a.map(x=>mod(x*b,M));
 function mul(a,b){let c=Array(2*f-1).fill(0);
  for(let i=0;i<f;i++)for(let j=0;j<f;j++)c[i+j]+=a[i]*b[j];
  for(let i=c.length-1;i>=f;i--)for(let j=0;j<f;j++)c[i-f+j]-=c[i]*h[j];
  return c.slice(0,f).map(x=>mod(x,M));
 }
 const Z=sc(E[0],0), X=f===1?sc(E[0],-h[0]):E[1];
 const evalPoly=(a,t)=>a.reduceRight((z,x)=>add(mul(z,t),sc(E[0],x)),Z);
 const fp=Array.from({length:p},()=>X).reduce(mul,E[0]);
 let root=fp.map(x=>x%p);
 const digits=Array.from({length:p**f},(_,i)=>E.map((_,j)=>Math.floor(i/p**j)%p));
 for(let j=1;j<m;j++){
  let opts=digits.map(d=>add(root,sc(d,p**j))).filter(t=>evalPoly(h,t).every(c=>c%p**(j+1)===0));
  assert.equal(opts.length,1);root=opts[0];
 }
 function phi(a,j){for(let i=0;i<j;i++)a=evalPoly(a,root);return a;}
 for(const e of E)assert.deepEqual(phi(e,f),e);
 return {f,M,E,X,mul,sc,add,phi};
}
function logarithmOfKernel(A,cols,p,m){
 if(!cols||!m)return 0;
 if(!A.length)return cols*m;
 const M=p**m;
 let row=A.findIndex(r=>r.some(x=>x%p));
 if(row<0)return cols+logarithmOfKernel(A.map(r=>r.map(x=>x/p)),cols,p,m-1);
 [A[0],A[row]]=[A[row],A[0]];
 const j=A[0].findIndex(x=>x%p);for(const r of A)[r[0],r[j]]=[r[j],r[0]];
 let inv=1;while(inv*A[0][0]%M!==1)inv++;
 let B=A.slice(1).map(r=>r.slice(1).map((x,i)=>mod(x-r[0]*inv*A[0][i+1],M)));
 return logarithmOfKernel(B,cols-1,p,m);
}
let checked=0,late=null;
for(const [p,h] of configs)for(let m=1;m<=3;m++){
 const {f,M,E,X,mul,sc,add,phi}=ring(p,h,m);
 for(let s=0;s<f;s++)for(let i=0;i<9;i++){
  const marks=[i%3===0?sc(X,p**(i%4)):add(E[0],sc(X,p**(i%3)))];
  if(i%2)marks.push(sc(phi(X,i%f),p**((i+1)%3)));
  const matrix=[E.map(e=>phi(e,s)), ...marks.map(t=>E.map(e=>mul(t,e)))];
  const rows=[];
  for(const T of matrix)for(let r=0;r<f;r++)for(let c=0;c<f;c++){
   rows.push(Array.from({length:f*f},(_,j)=>{
    const u=Math.floor(j/f),v=j%f;
    return mod((r===u?T[c][v]:0)-(v===c?T[u][r]:0),M);
   }));
  }
  const val=x=>{for(let a=0;a<m;a++)if(x.some(z=>z%p**(a+1)))return a;return m;};
  const g=gcd(f,s);
  const v=E.map((_,j)=>Math.min(...marks.map(t=>val(add(phi(t,j),sc(t,-1))))));
  const theory=g*v.reduce((a,b)=>a+b,0);
  assert.equal(logarithmOfKernel(rows.map(r=>[...r]),f*f,p,m),theory);
  for(let r=0;r<f;r++)rows.push(Array.from({length:f*f},(_,j)=>+(j===r*f)));
  assert.equal(logarithmOfKernel(rows,f*f,p,m),theory-m*g);
  checked++;
 }
 if(f===4&&m===3){
  const t=add(E[0],sc(X,2));late=E.map((_,j)=>add(phi(t,j),sc(t,-1)).every(z=>z%4===0)?3:1);
  assert.deepEqual(late,[3,1,1,1]);
 }
}
console.log({checked,late});