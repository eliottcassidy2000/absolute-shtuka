# Three-clock intrinsic torsion: a sharp seven-cycle third-depth fixture and the disjoint prime price

This extends [the rank bound and five-cycle example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1436cff299d5ae2194922f1a50e32eaaba5d6487/research/heraclitus-project03-three-clock-cycle-rank-torsion-length-sharp-five.md) and [Parmenides's disjoint three-cycle prime minimum](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md). In the prime-field saturated three-clock model, a rank-seven residual matrix is necessary for intrinsic length three. It is also sufficient, even with disjoint ordinary cycles and a single cyclic p³ Smith channel.

## Prime price for the disjoint subclass

Suppose there are r disjoint nonblind cycles, residual rank r, and pairwise coprime clock counts m,n,h, with regular polygon size q. Their half-lengths are l_1,...,l_r, and B=sum l_i<=min(m,n)-1. Since r independent residual rows require h-1>=r, and q m n h divides p-1, the incidence-polytope minor bound gives

    p^E <= product l_i <= (B/r)^r,
    p-1 >= q h (B+1)^2.

In particular B>=r p^(E/r), and p^(r-2E)>(q h r²)^r. At rank r=2E+1, the prime satisfies p>(q h r²)^r>= (q(r+1)r²)^r. This is a new general necessary price for the rank-optimal disjoint class; it does not bound cycles sharing vertices or extra clocks. For third depth and q=2 the lower bound is 784^7=182059119829942534144.

## Exact third-depth witness

Set m=1000000000039, n=1000000000669, h=8, q=2,

    p=16000000011328000000417457=1+16mn,
    b=83333333336.
    c=(-12838289663,-21264553130,27113930258,-32955492142,
       -20768021595,-30874934078,12230590488).

The balanced base-b expression sum c_i b^i equals p³. The seven-row matrix has six rows b e_i−e_(i+1), followed by c. Its determinant is p³; the first six rows on the last six columns have determinant 1. Consequently its integral Smith factors are six ones and p³, and not three separate order-p factors. No smaller rank can attain this intrinsic length, by the prior rank theorem.

The six chain cycles need half-length b each. The last row has positive sum 39344520746 and negative magnitude 118701290608; use the latter as half-length. Total B=618701290624 is strictly smaller than m-1 and n-1. Use disjoint consecutive nonblind blocks in the first two shores and alternate the signed third labels, filling unused traversals with blind label zero. The CRT on pairwise coprime counts (m,n,8) yields distinct physical roots, with no polygon pivot used. The construction specifies 1237402581248 roots symbolically, not an enumerated matrix. This is a rank minimum, not a prime/root minimum for depth three. The enormous root count makes the difference between rank and actual resources explicit.

Exact replay (verified using integer arithmetic):
```js
let m=1000000000039n,n=1000000000669n,p=16000000011328000000417457n,b=83333333336n;
let c=[-12838289663n,-21264553130n,27113930258n,-32955492142n,-20768021595n,-30874934078n,12230590488n];
const pow=(a,b,m)=>{let x=1n;while(b){if(b&1n)x=x*a%m;a=a*a%m;b>>=1n;}return x};
for(const z of [m,n]){if(z%2n===0n)throw Error("even");for(let d=3n;d*d<=z;d+=2n)if(z%d===0n)throw Error("factor");}
let Q=p-1n;
if(Q!==16n*m*n||pow(3n,Q,p)!==1n||[2n,m,n].some(f=>pow(3n,Q/f,p)===1n))throw Error("order");
if(c.reduce((s,a,i)=>s+a*b**BigInt(i),0n)!==p**3n)throw Error("det");
let pos=c.filter(x=>x>0n).reduce((a,x)=>a+x,0n),neg=-c.filter(x=>x<0n).reduce((a,x)=>a+x,0n);
let B=6n*b+(pos>neg?pos:neg);
if(B!==618701290624n||B>=m-1n||B>=n-1n||p<=784n**7n)throw Error("price");
```
An element of order p−1 forces p to be prime. CRT realization and the unit minor are symbolic proofs, not a Lean build.

## Source crosswalk and new archive lenses

[Original M10217.w481071](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L74) groups powered roots with polynomial compositions; the [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged. The saturated clock construction is a separate local companion, not a theorem in this Lean passage.

- [March S34 Eulerian cycle-type null space](https://github.com/eliottcassidy2000/math/blob/f9d940b1125dc0a43634c035236e6106ad5c8753/04-computation/null_space_explanation.py) identifies the coarsening S=sum(length−1), which cannot distinguish a 5-cycle from two triples. Here total half-length B likewise cannot certify the determinant; the individual factors and signs must survive until the incidence-minor calculation.
- [March S112 polytope/Dehn analogy](https://github.com/eliottcassidy2000/math/blob/8696d8e5d74d830d6b8c06aeb3be623c21e90134/04-computation/cuboid_dehn_s112.py) contrasts volume with a separate tensor-valued invariant. Rank and Smith length likewise have different units; the disjoint prime price is the extra metric budget, not a Dehn invariant. Only the conceptual separation transfers.
- [March S164 staircase boundary stripping](https://github.com/eliottcassidy2000/math/blob/83ad66be0d84e132a8e54696b25556fa5bc820a5/04-computation/staircase_source_sink_s164.py) peels the outer source/sink rows and tracks the remaining boundary. The six signed chain rows here permit exact successive unit elimination, even though the terminal coefficient is not a count of staircase cells; the unit minor proves the coarsening preserves the single long Smith channel.

Still open: small-prime optimization in depth three, minimal rank for arbitrary torsion partitions, and global absolute-shtuka reconstruction.
