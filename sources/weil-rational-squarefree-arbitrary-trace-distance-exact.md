# Exact arbitrary divisor-trace distance for squarefree rational Frobenius

Let F^m=1 over Q with m=p₁⋯p_w squarefree, p₁<⋯<p_w. Keep rank R trusted. Give the other divisor traces one slot each. Define J_t=(p₁−1)p₂⋯p_t, and let t be the largest index with J_t≤R. If there is no such index, only the trivial spectrum is possible. Otherwise the minimum Hamming distance is **2^(w−t)**. At R=J_t there is **exactly one unordered minimum-distance pair**. Thus with e wrong reports and u marked erasures the first ambiguous R is the first J_t for which 2^(w−t)≤2e+u (none if e=u=0).

In the [permutation version](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ea6c4d7c43127ca8807b81c1d08d710ef721092/sources/ramanujan_artin_squarefree_arbitrary_trace_noise_exact.md) the jumps instead occur at p₁⋯p_t, with t extremal pairs at the jump. For m=30 the rational first ambiguous ranks for one erasure, one error and two errors are 15, 3 and 1, respectively. This prices the local rational finite-order trace interface, not prescribed exact order on both sides, nonsquarefree m, or global Artin realization.

## Keep the integral coefficients through a fiber projection

For a named read x∈{0,1}^w let f_i(x_i)=p_i x_i−1. The trace word of the rational block of squarefree order ∏_{i∈T} p_i is the character ∏_{i∈T} f_i, and its rank is ∏_{i∈T}(p_i−1). Thus a difference F has integral coefficients in the f basis; the weighted ℓ¹ norm, with those ranks as weights, is at most 2R. Fixing variables outside S replaces each f_q by an integer of absolute value at most q−1, so the projected f coefficients stay integral and their weighted norm cannot grow.

Write D(S)=∏_{p∈S}p. If the restricted word on S is supported at just one vertex b, its nonzero value a must be divisible by D(S): expand the singleton in the f basis and read its top coefficient ±a/D(S). For b_i=1 the corresponding factor is (1+f_i)/p_i; for b_i=0 it is (p_i−1−f_i)/p_i. Hence if b has a zero at prime p, that fiber alone has weighted norm at least 2D(S)(1−1/p). In particular R≥J_|S|.

There is one important alternative: the singleton can have all its S bits one. If the outside bits are all one too, that would contradict trusted rank. Otherwise let q be the smallest outside prime with bit zero. At the read with all S bits one, a single representation's trace per unit rank lies in [−1/(q−1),1]: each normalized block factor equals 1 or −1/(p−1), and any negative product contains at least one prime with bit zero. Thus |a|≤Rq/(q−1), whereas |a|≥D(S). Again R≥J_|S|. This extra rank-sensitive projection is why the top-degree support estimate by itself would not prove the rational thresholds.

## Distance and equality

For j≤w and R<J_j, the degree of F is at most j. Indeed the least possible rank of a (j+1)-prime block exceeds J_j whenever j<w:
```
φ(p₁⋯p_(j+1))/J_j = (p_(j+1)−1) ∏_(i=2..j)(1−1/p_i) > 1.
```
Here p_i≥i+1 makes the reciprocal product at most (j+1)/2. If the degree is below j, a maximal monomial gives at least 2^(w−j+1) different reads by an alternating sum on its fibers. If the degree is j, the same sum forces each fiber of a maximal j-monomial to be nonzero, and the singleton bound forces **at least two** discrepancies in each. Taking j=t+1 gives the claimed lower bound (for t=w it is simply one).

For equality take the signed integral block polynomial
```
(p₁−1−f₁) · (1+f₂) ⋯ (1+f_t).
```
Its positive and negative blocks both have rank J_t because it vanishes at trusted rank and has weighted norm 2J_t. It differs on exactly the subcube x₁=0, x₂=⋯=x_t=1. Pad both with the same trivial block multiplicity if R>J_t.

For uniqueness at R=J_t, maximum degree is t (a larger block is still unaffordable), and any minimizer has exactly one discrepancy in each fiber of a maximal t-monomial S. In the fiber with all outside bits one, the singleton is not the rank vertex. Equality in the fiber lower bound forces S to be the t smallest primes and the singleton to have its **only** zero at p₁, with absolute value D(S). In every other fiber the all-ones singleton on S would be too costly: its q outside S exceeds p₁. Hence these fibers must all have the same zero pattern and also realize the full ℓ¹ bound. Setting any outside bit to zero strictly contracts any coefficient containing that outside prime, since the prime exceeds 2. Equality prevents such coefficients from occurring. Thus only the displayed signed trade remains; the rank budget leaves no common padding. Swapping the two spectra changes its sign, not the unordered pair.

The method combines the named Boolean support of the Gilbreath erasure model, weighted cyclotomic box counting, and the distinction between a shared local projection and a genuine distinct pair in the Fermat CRT read bank. The comparison is at the level of proof mechanisms, not a transfer of the conjectures.

## Independent finite replay (Node.js)

```js
const products=(P,S,fn)=>P.reduce((r,p,i)=>r*((S>>i)&1?fn(p,i):1),1);
for(const [P,maxR] of [[[2,3],15],[[3,5],18],[[2,3,5],16],[[3,5,7],24],[[2,3,5,7],13]]){
 const w=P.length,n=1<<w,d=Array.from({length:n},(_,s)=>products(P,s,p=>p-1));
 const T=Array.from({length:n},(_,x)=>d.map((_,s)=>products(P,s,(p,i)=>(x>>i&1)?p-1:-1)));
 let ncheck=0;
 for(let R=0;R<=maxR;R++){
  const F=[],A=Array(n).fill(0);
  function gen(i,r){if(i===n){if(r===0)F.push(T.map(y=>y.reduce((b,c,j)=>b+c*A[j],0)));return;}
   for(let k=0;k*d[i]<=r;k++){A[i]=k;gen(i+1,r-k*d[i]);}}
  gen(0,R);let t=0,J=P[0]-1;
  while(t<w&&J<=R){++t;J*=P[t]??1;}
  let min=Infinity, num=0;
  for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){
   let s=0;for(let k=0;k<n;k++)if(F[i][k]!==F[j][k])s++;
   if(s<min){min=s;num=0;}if(s===min)num++;
  }
  if(min!==(t?1<<(w-t):Infinity))throw Error([P,R,min,t]);
  if(t&&R===(P[0]-1)*P.slice(1,t).reduce((a,b)=>a*b,1)&&num!==1)throw Error(['rigidity',P,R,num]);
  ncheck+=F.length*(F.length-1)/2;
 }
 console.log({P,maxR,ncheck});
}

```
