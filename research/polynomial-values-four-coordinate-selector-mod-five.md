# The four-coordinate selector still passes over F5

The [four-coordinate mod-11 counterexample](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75adff912e5d7aff4e7727d42db8cb8e6f74daae/research/polynomial-values-four-coordinate-entry-cofactor-counterexample.md) raises the next question: how small can the obstructing place be? Over F5, **the column-distinctness and entry/cofactor-support tests are sufficient for all normalized four-coordinate matrices**. Among 3,070,104 ordered row-sum-one arrays satisfying forward column-distinctness, exactly 1,104 invertible arrays also satisfy both inverse tests. All 1,104 are selectors. This is an exact finite census, not a general restriction on five-adic arithmetic.

List the rows as (a,b,c,1−a−b−c) and impose the forward column test as each row is added. Invert, then impose inverse column-distinctness and transposed support. At x=0 all auxiliaries are 1; with one nonzero original coordinate the column/cofactor argument works; with all four original coordinates nonzero the originals suffice. The replay checks the remaining two support sizes directly by the rank of the missing coordinate block. The existing permutation arguments at primes 2 and 3 therefore leave 7 as the sole smaller prime not covered by this check.

```js
function scan(p){
 const m=x=>(x%p+p)%p,V=[...Array(p).keys()],inv=V.map(x=>V.find(y=>x*y%p===1)),rows=[];
 for(const a of V)for(const b of V)for(const c of V)rows.push([a,b,c,m(1-a-b-c)]);
 let A=[],M=[0,0,0,0],count=0,pass=0;
 function check(){
  count++;
  let B=A.map((r,i)=>[...r,...r.map((_,j)=>+(i===j))]);
  for(let i=0;i<4;i++){
   let j=B.findIndex((r,j)=>j>=i&&r[i]);if(j<0)return;
   [B[i],B[j]]=[B[j],B[i]];
   const v=inv[B[i][i]];B[i]=B[i].map(x=>x*v%p);
   for(let j=0;j<4;j++)if(j!==i){let a=B[j][i];B[j]=B[j].map((x,k)=>m(x-a*B[i][k]));}
  }
  B=B.map(r=>r.slice(4));
  for(let i=0;i<4;i++){
   let seen=0;
   for(let j=0;j<4;j++){let y=B[j][i];if(!!y!==!!A[i][j]||y&&(seen>>y&1))return;if(y)seen|=1<<y;}
  }
  pass++;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let a=1;a<p;a++)for(let b=1;b<p;b++){
   const C=A.filter(r=>m(1+r[i]*a+r[j]*b)).map(r=>r.filter((_,k)=>k!==i&&k!==j));
   if(!C.some(([u,v],i)=>C.slice(i+1).some(([s,t])=>m(u*t-v*s))))throw Error("two active originals");
  }
  for(let i=0;i<4;i++)for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++){
   let x=[a,b,c];x.splice(i,0,0);
   if(!A.some(r=>r[i]&&m(1+r.reduce((s,v,j)=>s+v*x[j],0))))throw Error("three active originals");
  }
 }
 function walk(){
  if(A.length===4){check();return;}
  for(const r of rows){
   if(r.some((x,i)=>x&&(M[i]>>x&1)))continue;
   for(let i=0;i<4;i++)if(r[i])M[i]^=1<<r[i];
   A.push(r);walk();A.pop();
   for(let i=0;i<4;i++)if(r[i])M[i]^=1<<r[i];
  }
 }
 walk();return [count,pass];
}
if(String(scan(5))!=="3070104,1104")throw Error("census");

```
