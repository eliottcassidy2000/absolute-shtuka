# Exact whole-read erasure distance in a signless chart

[Euclid's two-threshold guard](https://github.com/eliottcassidy2000/absolute-shtuka/blob/285111dc14e0b8a481391dd2948476485356a249/sources/project11-signless-surplus-reads-two-threshold-precision.md) answers recovery with surplus pair reads on a supplied graph. [Lagrange's shared-normal fault distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7318093dcc8edd85c58b57213f80fec38936f21/notes/project11-correlated-faults-multi-axis-common-hyperplane.md) keeps a single marked witness rather than independent rowwise optima. Here is a weighted whole-read distance at arbitrary normalized precision, keeping the witness signs tied across the graph. The atlas's [marked Gram](https://github.com/eliottcassidy2000/abstract-structures/blob/92a6a093bcc36ba5335fa2249dfd36941395f580/abstract-concepts/marked-gram-newton-polygon-and-smith-loss.md) detects determinantal precision of a bank, not the minimum cost to hide one marked vertex by erasing named reports.

Work over a characteristic-zero DVR with uniformizer π. Keep the normalized signless reads y_i+y_j to depth m_e and inherent coordinate floors ell_i. Fix the desired residue y_v mod π^t. Give each independently erasable edge report a nonnegative weight w_e; parallel named reports count separately. Include an optional bank of direct vertex pins read to depth at least t, each with its own erasure weight. A fixed floor or permanent pin at depth at least t cannot be erased. Lower-depth direct reads need not be erased in the minimizer below. Set G={e:m_e>=t}, H={e:m_e>=t+v(2)}.

Assign each vertex a label 0,+,-, with v nonzero and permanent pins labeled zero. The exact minimum erasure cost to make the marked residue ambiguous is the minimum of these three charges:

1. An edge in G whose endpoints have exactly one nonzero label costs its weight.
2. An edge in H whose endpoints have the same nonzero label costs its weight.
3. An erasable direct pin at a nonzero vertex costs its weight.

If there is no allowed labeling, ambiguity is impossible. The same minimum is the minimum weighted visible read support of a difference that changes y_v mod π^t.

**Proof.** Given a labeling, set y_i to 0, +π^(t−1), or −π^(t−1). It meets all inherent floors and permanently pinned differences. Weak edges with two nonzero ends have sum zero or ±2π^(t−1), so they pass; strong edges pass exactly when the signs cancel. The three charges count precisely the surviving nonzero reports. Conversely suppose some erasure set permits a difference with changed target. Take the surviving G-component of v. By Euclid's criterion it has no surviving pin at depth t and its surviving internal H graph is bipartite. Give each such high component its bipartition signs, and set all other vertices to zero. Every charged edge or pin must have been in the erasure set. This proves equality and shows that restricting the ambiguity witness to three levels does not lose optimality.

For unit costs this is an ordinary target-distance: e unknown wrong reads and f known erasures always recover the marked residue iff 2e+f is less than the distance, for feasible fault counts. The converse splits the support of a minimum difference between the erasures and the two error histories. For arbitrary whole-read weights the strict distance criterion is *sufficient*, but splitting a weighted support into two feasible error histories need not be possible.

## Two useful calibrations

- If the entire strong graph H is bipartite, fix one bipartition per strong component; then internal conflicts never cost anything. The distance is an ordinary weighted min-cut from v to the pin sink, with erasable pin costs represented as edges to that sink. This includes the lamp case of only weak joins.
- With K4 and six unit-cost strong reads and no pins, the distance is two at any vertex. Removal of a single edge leaves a connected graph with an odd cycle. Removal of a matching of two edges leaves a bipartite four-cycle. There are no two edge-disjoint odd cycles in K4, so packing disjoint odd cycles is not an exact substitute for the fault calculation.

Compared 601 marked cases against the full modular difference support search, with dyadic and odd residue characteristics, mixed edge depths, unequal weights, and permanent floors and erasable pins. This does not claim the graph of allowed Project 11 reads or the prime carry graph is supplied by the arithmetic. On a fixed binary/affine chamber in a Gilbreath packet this is a possible acquisition test *if* the marked pair-sum reports and depth bounds are given; it cannot turn existing parity alone into those reports.

## Three archive checks

- [Divisor/cactus realizations](https://github.com/eliottcassidy2000/math/blob/a0fc749f8ad3052300ff9f96f1240e713ce2982d/05-knowledge/results/session167_recurring_structures_20261103/aliquot/NOTE.md): two six-vertex seeds share the entire path-cover profile yet differ in a physical edge, and the unary divisor embedding is isometric in its retained cube. Named reports are likewise not interchangeable with a scalar inventory.
- [Legendre frieze strips](https://github.com/eliottcassidy2000/math/blob/096df1601dbeb58f09e5453c0204d38eb822a64b/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the four-point Pfaffian separates local transitivity but concerns a skew orientation chart. The odd-cycle toll here is for signless sums; changing signs on read endpoints changes the balanced-cycle test.
- [Hermitian endpoint holonomy](https://github.com/eliottcassidy2000/math/blob/f4c847430f042247f2248abcfaa17cb8098aeaaf/01-canon/theorems/THM-2861-endpoint-hermitian-edge-holonomy-and-semilinear-clutch-test.md): the detector separates thirteen sections only on the supplied adjacent support, which the canonical carry does not give. The ternary witness closes the fault calculation only after the graph and threshold marks are supplied.

## Verification kernel

```js
function verify(){
let seed=1, rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
let cases=0;
for(const [p,t] of [[2,1],[2,2],[3,1],[3,2],[5,1]])for(let k=0;k<40;k++){
 const r=p===2?1:0,Q=p**(t+r),mod=p**t,n=4,E=[],floor=[],pins=[];
 for(let a=0;a<n;a++){
  floor.push(rand(4)===0?t:rand(t)); if(rand(3)===0)pins.push([a,rand(8)]);
  for(let b=a+1;b<n;b++)if(rand(3)!==0)E.push([a,b,t-1+rand(2+r),rand(8)]);
 }
 for(let v=0;v<n;v++){
  if(floor[v]>=t)continue;
  let f=Infinity,g=Infinity;
  for(let code=0;code<3**n;code++){let j=code,y=Array.from({length:n},()=>{const z=j%3;j=(j-z)/3;return z;});if(!y[v]||y.some((a,i)=>a&&floor[i]>=t))continue;
   let c=0;for(const [a,b,m,w]of E)if(m>=t&&(!y[a]!==!y[b]||(m>=t+r&&y[a]&&y[a]===y[b])))c+=w;
   for(const [a,w]of pins)if(y[a])c+=w;f=Math.min(f,c);}
  for(let code=0;code<Q**n;code++){let j=code,y=Array.from({length:n},()=>{const z=j%Q;j=(j-z)/Q;return z;});if(y[v]%mod===0||y.some((a,i)=>a%(p**floor[i])))continue;
   let c=0;for(const[a,b,m,w] of E)if((y[a]+y[b])%p**m)c+=w;
   for(const[a,w]of pins)if(y[a]%mod)c+=w;
   g=Math.min(g,c);}
  if(f!==g)throw Error(JSON.stringify({p,t,E,floor,pins,v,f,g}));cases++;
 }
}
return cases;
}
console.log(verify());
```
