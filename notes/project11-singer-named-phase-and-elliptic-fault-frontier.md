# One named Singer read versus the whole chart: exact fault budgets

The [odd rank-three conic frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d74276332562ddf6e884b7dd05accff92f8f83e/notes/project11-odd-singer-rank-three-sharp-fault-frontier.md) prices full decoding for a supplied Singer witness. There are two extensions: an exact all-budget price for **one named phase value** in every projective rank, and a square-root-length continuation of the **full** rank-three frontier from elliptic cubics.

## One specified phase

Use distinct projective reads on PG(r−1,p), r≥2, and let Z be the target point. The error-and-erasure load is b=2·errors+erasures. A bank must separate pairs of messages with different values at Z, so only vanishing hyperplanes missing Z matter. For bank size n the best possible restricted distance is
```
d_target(n) = n − ceil((n−1)/p).
```
There are p^(r−1) ordinary hyperplanes missing Z, and each point other than Z belongs to p^(r−2) of them. Thus averaging shows some such hyperplane meets the bank in at least ceil((n−1)/p) points, including if the bank does not contain Z. To attain the bound, read Z, then take all p other points of each of floor((n−1)/p) lines through Z, plus the remainder on one further line if necessary. Any hyperplane missing Z meets each selected spoke in at most one point, even over a larger coefficient field. This proves exactness and gives minimum n = 1+ceil(pb/(p−1)), up to the maximum supported load p^(r−1)−1. Faultable repeated queries and adaptive banks are not covered by this fixed-distinct-read proof. For p=5 and b=4, just six reads on one line recover the named phase, versus eight for the whole rank-three packet.

**This is a named evaluation, not a prime-field descent direction.** On the irreducible Singer witness, a proper-rank bank may still have zero genuine descent, even when it perfectly recovers the requested phase value. Treating Z as a coordinate of the actual capped Lean witness needs an additional source argument.

## The full rank-three frontier extends via an elliptic cubic

For odd prime p≥5, [Waterhouse, Theorem 4.1](https://archive.numdam.org/articles/10.24033/asens.1183/) supplies an elliptic curve over F_p with Frobenius trace −floor(2√p): this is in the Hasse interval and coprime to p. Its smooth plane cubic has p+1+floor(2√p) distinct rational points, and Bézout bounds each projective line by three points. On the Singer plane, any b+4 of its points give distance at least b+1. For b≥p−1 the odd-plane arc bound rules out b+3 reads, as in the source note, so:
```
minimum full-bank size = b+4
for p−1 ≤ b ≤ p−3+floor(2√p),  p≥5.
```
This is an implication of standard finite geometry and elliptic existence; not a priority claim about (k,3)-arcs. In particular [Dönmez–Akpınar–Pelen](https://arxiv.org/abs/2608.18192) already give near-MDS point banks from a conic with extra points at the first steps. For p=5,7,11,13, the [complete-arc census](https://biblio.ugent.be/publication/2118958) goes further: it gives (k,3)-arcs of sizes 11,15,21,23, extending the same exact formula through b=7,11,17,19 respectively. More generally the b+4 regime for p−1≤b is exactly the existence range of distinct (b+4,3)-arcs for this observer. No general optimum past that regime is asserted.

## Replay and archive routes

The replay exhausts 8,320 projective masks at p=2 and p=3 for the named-point bound, and enumerates short Weierstrass models at nine primes through 31 to check existence at the upper Hasse edge. It is not a substitute for Waterhouse's theorem.

```js
const mod=(x,p)=>(x%p+p)%p;
const dot=(a,b,p)=>mod(a.reduce((s,x,i)=>s+x*b[i],0),p);
let masks=0;const obs=[];
for(const p of [2,3]){
 const P=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)P.push([x,y,1]);for(let x=0;x<p;x++)P.push([x,1,0]);P.push([1,0,0]);
 const Z=[0,0,1],L=P.filter(l=>dot(Z,l,p)!==0);
 const mult=L.map(l=>P.reduce((m,q,i)=>dot(q,l,p)===0?m+(1<<i):m,0));
 const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const best=Array(P.length+1).fill(0);
 for(let m=0;m<2**P.length;m++){
  const w=pc(m),K=w-Math.max(...mult.map(l=>pc(l&m)));best[w]=Math.max(best[w],K);masks++;
 }
 if(best.slice(1).some((d,i)=>d!==1+Math.floor((p-1)*i/p)))throw Error("point bank");
 obs.push([p,best]);
}
const traces=[];
for(const p of [5,7,11,13,17,19,23,29,31]){
 const squares=Array(p).fill(0);for(let y=0;y<p;y++)squares[mod(y*y,p)]++;
 let best=0;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  if(mod(4*a*a*a+27*b*b,p)===0)continue;
  let n=1;for(let x=0;x<p;x++)n+=squares[mod(x*x*x+a*x+b,p)];
  best=Math.max(best,n);
 }
 if(best!==p+1+Math.floor(2*Math.sqrt(p)))throw Error("Hasse edge");
 traces.push([p,best]);
}
console.log({masks,obs,traces});
```

Three older bridges: [the local edge parity hidden inside a 6×6 knight-tour total](https://github.com/eliottcassidy2000/math/blob/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3/04-computation/experiments/chessboard_weave_20261006_knight_6x6.out), [the Singer-pole test that does not by itself locate the Lonely Runner extremizer](https://github.com/eliottcassidy2000/math/blob/5e66f90d16f3895ea63636546accbb31cc0c075a/07-reflections/dfs-three-sparks-cf-active-leg-law-gridmax-fills-singer-generic-opus-S403.md), and [the separate elliptic four-bar curve behind a polygon-walk count](https://github.com/eliottcassidy2000/math/blob/ef1273692569589709360016eaa399de71634447/01-canon/theorems/THM-4663-polygon-ladder-of-the-finite-unit-distance-graphs-closed-walks-are-kloosterman-moments-pentagons-level-15-hexagons-level-6.md). They motivate fixing the named observer and its scope before comparing the arithmetic readouts.
