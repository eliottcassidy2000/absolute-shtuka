# When pair, triangle, or pentagon tests really suffice for phase gluing

The [common-phase obstruction](https://github.com/eliottcassidy2000/math/blob/760134f7190a711480844cda4a7374e7451c1fee/research/hardy-shtuka-shared-rounding-phase-no-bounded-local-test.md) has no universal bound when the tolerated displacement approaches half a fine period. With an upper bound R<h/2 on the tolerated displacements, the exact worst-case certificate size is

    H = floor(2h/(h−2R)).

This holds even for mixed cut and label constraints with unequal tolerances at most R. A certificate is an inclusion-minimal set of constraints having no common fine phase. Thus pairs suffice for R<h/6, triples for R<h/4, and pentagons for R<h/3. Each threshold is strict: exactly at those three thresholds one needs, respectively, 3, 4, and 6 constraints in the worst case. The first case recovers the classical [short-arc pair theorem of Hadwiger and Debrunner](https://djvu.online/file/RNLs6cgulfYEI).

## Private phases bound the certificate

Pass to the complementary open arcs of failed phases on the circle. An inclusion-minimal cover has a private phase in each arc, missed by every other arc. Put these phases in cyclic order. The arc owning one such phase cannot reach either adjacent private phase on either side, so its length is at most the sum of the two adjacent spacings (for two arcs use the two routes to the same neighboring phase). The spacings add to h; therefore the sum of the forbidden lengths is at most 2h. Each forbidden length is at least h−2R, giving the bound. This argument uses marked phase locations, not any independence between seams.

When all tolerances equal R, put g=h−2R. The **entire spectrum** of minimal obstruction sizes is

    h/n < g ≤ 2h/n.

Indeed all consecutive gaps among the allowed centers must be strictly below g or the family passes, and deleting any center must open a gap of length at least g. Summing those adjacent pairs gives the upper inequality. Equally spaced centers attain every size satisfying the two inequalities, including H. Arbitrarily high certificates are therefore still possible as R tends to h/2.

For unequal forbidden lengths ℓ_i in a specified cyclic order, there is also a simple exact feasibility check. Write g_i for the positive gap between their starts. The forbidden arcs can minimally cover iff some gaps of total h satisfy g_i<ℓ_i≤g_i+g_{i+1}. The first inequality makes each arc overlap the next. The second keeps it from extending past the following start, giving each intervening arc a private phase (endpoints are open). Necessity follows by ordering the starts: no arc can contain another, so the ends occur in the same order, adjacent arcs cannot leave a gap, and an arc crossing two starts would make the middle arc redundant. These linear inequalities retain the order of the seams rather than just the average forbidden length.

## Exact discrete version

For M allowed phase residues, suppose each forbidden interval contains at least L consecutive residues. Each arc excludes its neighboring private residues, so it contains at most the two adjacent spacings minus one. The sharp certificate bound is

    floor(2M/(L+1)).

For equal forbidden cardinality L with 1≤L<M, the possible sizes are exactly the integers n in

    ceil(M/L) ≤ n ≤ floor(2M/(L+1)).

Covering requires nL≥M. For sufficiency, start the forbidden intervals at floor(i M/n), i=0,…,n−1. Each gap is at most ceil(M/n)≤L, and each two consecutive gaps sum to at least floor(2M/n)≥L+1. The first condition covers every residue; the second leaves a private residue in each interval. This gives an exact finite-grid version of the triangle-versus-pentagon distinction, without any assumption that the prime comparisons in Lean actually share this grid or tolerance.

## Replay

Exhaust all equal-interval subfamilies through M=13 and verify the balanced sharp constructions independently.

```js
let count=0;
for(let M=2;M<=13;M++)for(let L=1;L<M;L++){
 const full=(1<<M)-1, A=Array.from({length:M},(_,s)=>Array.from({length:L},(_,i)=>1<<((s+i)%M)).reduce((n,b)=>n|b,0));
 let hits=new Set();
 for(let m=1;m<=full;m++){
  const B=A.filter((_,i)=>m>>i&1);
  const once=B.reduce((n,r)=>n|r,0);
  if(once!==full)continue;
  if(B.some((_,j)=>B.reduce((n,r,k)=>j===k?n:n|r,0)===full))continue;
  hits.add(B.length);
 }
 const lo=Math.ceil(M/L),hi=Math.floor(2*M/(L+1));
 if(hits.size!==hi-lo+1||[...hits].some(n=>n<lo||n>hi))throw Error("size spectrum");
 for(let n=lo;n<=hi;n++){
  const B=Array.from({length:n},(_,i)=>A[Math.floor(i*M/n)]);
  if(B.reduce((v,b)=>v|b,0)!==full||B.some((_,j)=>B.reduce((v,b,k)=>j===k?v:v|b,0)===full))throw Error("balanced witness");
 }
 count++;
}
if(count!==78)throw Error("case count");
```
