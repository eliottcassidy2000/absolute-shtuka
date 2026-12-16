# The first full-order mixed fibers at order 2q

Let q be an odd prime. Keep rank and the primitive power trace of a complex finite-order operator at order dividing 2q. A collision is *mixed* if its difference moves (both) CRT axes, not merely if either factor contains a primitive eigenvalue. The [binary-axis note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d232e8774fdb33379af6cd26b4385b420ab25047/sources/artin-binary-axis-first-joint-trace-fiber.md) leaves two-axis equality different from three axes, while the [shared-offset fiber law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28667cf8231493219f4a520e8a4fe17a796166c8/sources/artin-two-prime-shared-offset-trace-fibers.md) describes general offset counts. Here the first mixed unrestricted rank is **q**, but its first mixed rank with both factors of exact order 2q is **q+1**. Both first layers have a closed fiber census.

## Rank q before the order filter

Write the array as two nonnegative rows indexed by the binary coordinate 0 or 1, and q columns. The primitive trace records the column differences modulo one common integer offset: the only rational relation of the q roots is their sum. For a rank-preserving difference, the row-difference change is an even constant because q is odd. Thus the difference array is (a+s_j,−a+s_j) with a integral and sum of the s_j zero. It is mixed iff a≠0 and s≠0.

Its positive mass is sum_j max(|a|,|s_j|). At rank q this forces |a|=1 and s_j in {−1,0,1}. Its two spectra are (1+s,0) and (0,1−s). The common difference shifts in that fiber are even, by parity with fixed rank. Only the shifts between these two spectra are possible; further shifts would make the absolute row excess exceed the rank. So the mixed fibers are all binary, one per nonzero balanced ternary vector s, a count [z^0](1+z+z^−1)^q−1. Neither pair survives as a pair in the exact-order sector, because its row-0-only factor has odd order.

## Rank q+1 in the exact-order sector

Write
```
U=[x^(q+1)](1+x+x²)^q,
V=q*[x^(q−2)](1+x+x²)^(q−1).
```
There are **U+V** fibers containing an exact-order mixed pair. **V** have size 2 and **U** have size q+1, except that at q=3 precisely one of the latter drops to size 3. The number of exact-order mixed unordered pairs is qU−q+V minus one at q=3.

To see completeness, a mixed difference at rank q+1 still has |a|=1. Its mass is either q (as above, with one common eigenvalue) or q+1 (exactly one |s_j|=2 and all others ≤1). In the first case exact order requires the common eigenvalue to lie in row 1, making one factor entirely row 1. In the second case the sign opposite the unique large s_j lies entirely in one row; if the pair has exact order that row must be row 1. Thus each relevant fiber contains a distinguished all-row-1 array B of rank q+1. It is unique, as an equal-trace pair of all-row-1 arrays at equal rank would differ by a constant in every column and that constant must be zero.

The only other possible row-excess level has column differences 2−B_j: further even shifts take the absolute row excess beyond the rank. Its minimum possible rank is q−1+2 sum_j(B_j−2)_+. Therefore B either has all entries ≤2, or has a single 3 and all others ≤2. For a single 3 the other row-excess level has exactly one array, of full order, and the difference is mixed. If all entries are ≤2, start from the array (2−B,0) and add one shared pair in any of the q columns. Each array is of exact order, except when q=3, B=(0,2,2) and the shared pair is in column zero; that array lacks the q-part. Those q candidates differ from each other only on the odd axis. Relative to B, exactly one is a pure binary move when B has one entry 2 and the rest 1; this removes q pairs over all B. Every other edge to B is mixed, including the one lost by the q=3 exception. This also proves all U+V fibers genuinely qualify.

At order 6 and rank 4 this gives six pairs, one triple, and five four-way fibers containing mixed moves, with 20 mixed unordered pairs among their tenable exact-order spectra. At order 10 and rank 6 it gives 80 pairs and 45 six-way fibers, with 300 mixed pairs. The distinction is about the *first mixed fibers*, not the largest fiber under any rank or a global statement about absolute shtukas.

```js
function replay(q,R){
 const G=new Map(),v=Array(2*q).fill(0);
 function put(){
  const d=Array.from({length:q},(_,i)=>v[i]-v[i+q]),s=Array.from({length:q},(_,i)=>v[i]+v[i+q]);
  const k=d.slice(1).map(x=>x-d[0]).join(","), e=v.slice(q).some(Boolean)&&v.some((x,i)=>x&&i%q);
  if(!G.has(k))G.set(k,[]);G.get(k).push([d[0],s,e]);
 }
 function go(i,r){if(i===2*q-1){v[i]=r;put();return;}
  for(let x=0;x<=r;x++){v[i]=x;go(i+1,r-x);}
 }
 go(0,R);let exact={},mp=0,ep=0;
 for(const a of G.values()){
  let e=0;for(let i=1;i<a.length;i++)for(let j=0;j<i;j++)
   if(a[i][0]!==a[j][0]&&a[i][1].some((x,k)=>x!==a[j][1][k])){mp++;if(a[i][2]&&a[j][2])e++;}
  if(e){const k=a.filter(x=>x[2]).length;exact[k]=(exact[k]??0)+1;ep+=e;}
 }
 return [mp,ep,exact];
}
const a=[[3,3],[3,4],[5,5],[5,6]].map(([q,R])=>replay(q,R));
if(JSON.stringify(a)!=='[[6,0,{}],[42,20,{"2":6,"3":1,"4":5}],[50,0,{}],[600,300,{"2":80,"6":45}]]')throw Error("fiber census");
```
