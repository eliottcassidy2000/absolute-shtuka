# Exact selector rank law of the height-three integer counterexample

Apply the [marked rank-distribution law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1fdc2782f0ccaa9ba5bc84aeeae3f6907a31f74/research/polynomial-values-selector-rank-distribution-mobius-gluing.md) to the [height-three unimodular obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7bd576b7566812c405d42027bad92cc61fdec061/research/polynomial-selector-four-coordinate-small-prime-and-height-strata.md). Over every finite field of order q with characteristic outside {2,3,5,7,11,13}, exactly **two points fail**, each by rank one. They are the reductions of (0,0,1,−2) and (0,−5,0,−2). In exceptional characteristic the entire failure counts are:

| Characteristic | Rank-3 points | Rank-2 points |
|---:|---:|---:|
| 2 | 5q−6 | 2 |
| 3 | 2q+8 | 0 |
| 5 | q+8 | 0 |
| 7 | 2q+1 | 0 |
| 11 | 3 | 0 |
| 13 | 4 | 0 |
| Other | 2 | 0 |

All other points have rank four. In particular the two known rational obstructions do not grow into a curve at generic places, but at 2,3,5,7 the bad count grows linearly across extensions. This clarifies which primes change geometry versus adding isolated points.

For verification, use I as allowed original support, J as required auxiliary zeros. For each pair compute D=A[J,I], E=[D|1], F=A[Jᶜ,Iᶜ]. Attach the monomial q^(|I|−rk D), or zero if rk E≠rk D. Exact-support polynomials follow by subtraction over the Boolean lattices. Weight each polynomial by the rank loss |Iᶜ|−rk F. A rank can differ from characteristic zero only if a nonzero integer minor becomes zero; here all prime factors of all nonzero minors of the three marked matrices belong to the listed six primes. Over other characteristics the only consistent deficient optimistic patterns (using zero-based bit masks) are (I,J)=(10,12),(12,3), both dimension zero; direct substitution gives the displayed points. The replay checks all the polynomials without point enumeration.

```js
const A=[[-2,-2,3,2],[2,3,-3,-1],[3,1,-1,-2],[-3,-1,2,3]];
const part=(v,m)=>Array.from({length:v},(_,i)=>i).filter(i=>m>>i&1);
const S=m=>part(4,m);
const sub=(v,k)=>Array.from({length:1<<v},(_,i)=>part(v,i)).filter(r=>r.length===k);
const det=M=>!M.length?1:M[0].reduce((s,x,i)=>s+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
const primes=new Set(), Z=[];
function minors(M){
 const C=[[1]];
 for(let k=1;k<=Math.min(M.length,M[0]?.length??0);k++){
  const t=[];for(const I of sub(M.length,k))for(const J of sub(M[0].length,k)){
   let d=Math.abs(det(I.map(i=>J.map(j=>M[i][j]))));t.push(d);
   for(let p=2;p<=d;p++)if(d%p===0){primes.add(p);while(d%p===0)d/=p;}
  }
  C.push(t);
 }
 return C;
}
const rk=(M,p)=>M.findLastIndex(r=>r.some(d=>p?d%p:d));
for(let a=0;a<16;a++)for(let b=0;b<16;b++){
 const I=S(a),J=S(b),K=S(15^a);
 const D=J.map(j=>I.map(i=>A[j][i]));
 Z.push([minors(D),minors(D.map(r=>[...r,1])),minors(S(15^b).map(j=>K.map(i=>A[j][i])))]);
}
if([...primes].sort((a,b)=>a-b).join()!=="2,3,5,7,11,13")throw Error("bad primes");
function law(p){
 const t=Z.map(([D,E,F])=>[rk(D,p),rk(E,p),rk(F,p)]),L=Array.from({length:5},()=>Array(5).fill(0));
 for(let a=0;a<16;a++)for(let b=0;b<16;b++){
  const d=4-S(a).length-t[a*16+b][2];
  for(let u=0;u<16;u++)if((u&a)===u)for(let v=0;v<16;v++)if((v&b)===b){
   const [c,e]=t[u*16+v];
   if(c===e)L[d][S(u).length-c]+=(-1)**(S(a^u).length+S(b^v).length);
  }
 }
 return L.slice(1).map(r=>r.slice(0,2)).flat();
}
const expect=[[2,0,0,0],[-6,5,2,0],[8,2,0,0],[8,1,0,0],[1,2,0,0],[3,0,0,0],[4,0,0,0]];
for(const [i,p] of [0,2,3,5,7,11,13].entries())if(String(law(p))!==String([...expect[i],0,0,0,0]))throw Error("law "+p);
```
