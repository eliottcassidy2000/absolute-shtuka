# Exact multi-component erasure for a complete marked clock

The [two-component joint slit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f65e09e71c12f6949b473b36ca0c07fcc321f6e5/notes/marked-clock-joint-disconnection-and-winding-erasure-threshold.md) asks for both disconnection and loss of winding. Allow an arbitrary required number c of components. There is a general structural reduction: **an optimum isolates individual vertices, then deletes whole seams between the remaining classes**. For uniform class size q≥2 the exact threshold through c=q+1 is
$
J_c=q^2+2q(c-1)-\binom c2,qquad 1\le c\le q+1.
$
All deletions are edges; isolated vertices are still counted as components. This is a local marked comparison model, not a shtuka gluing assertion.

## Structural reduction for any class sizes, any c

Fix a partition into exactly c nonempty labeled containers. To make the containers separate, delete all edges crossing them. Inside each container the original induced graph is itself a complete comparison clock, perhaps missing a class. If its class counts are x_i, the [minimum winding erasure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/98d76ddcc8a90b25a3f932c04fb6dabe79021fb5/notes/heraclitus_marked_clock_sharp_slit_erasure_threshold.md) costs min_i x_i x_(i+1), which is zero when there is an empty class. So the maximum retained edge count in the container is
$
\sum_i\binom{x_i}{2}+\sum_i x_i x_{i+1}-\min_i x_i x_{i+1}.
$
Every surviving graph with at least c components and no winding can be grouped into c containers. Conversely the sum of these retained-edge maxima is attainable for each partition, possibly with more than c actual components. Thus optimizing containers is exact.

Fix one label i and hold every other label's allocations fixed. A container with no other vertices requires at least one i-vertex; all others have lower bound zero. Above those floors, the objective is strictly convex when transferring i-vertices between two containers: the sum of clique binomials is strictly convex, seam terms are linear, and minus the minimum of the affine slit capacities is convex. If two containers both had surplus above their floors, moving one vertex in each direction gives two feasible alternatives, at least one strictly better. Hence a label's surplus lies in **one** container. All other containers holding that label are singletons. This applies to each label in every optimal partition.

After isolating those singletons, non-singleton containers are unions of whole residual classes. No internal clique needs deletion; all further cuts or slits are entire seams. In particular for any chosen isolation counts, if all residual classes are nonempty, delete the cheapest max(1,c−number isolated) distinct seams (if enough exist). If some class has vanished, winding is gone, and the cyclic runs of remaining classes are already separate. Each additional full seam deleted between occupied classes adds one component. This gives a finite optimization over the isolation counts, without enumerating arbitrary vertex partitions.

## Uniform clock: exact thresholds and all optimizers through q+1 components

Let s denote the number of isolated vertices under the structural reduction. The partition can be chosen with s≤c−1 in this range, since the ambient size Mq exceeds c. If all classes survive, put s_i isolates in class i. Delete k=c−s seams (k≥1), whose set is D. Counting clique and seam losses gives
$
kq^2+(3q-\tfrac12)s-q\sum_i\deg_D(i)s_i
-\tfrac12\sum_i s_i^2-\sum_{i\notin D}s_i s_{i+1}.
$
The last two terms have magnitude at most s²/2 by completing the all-pairs sum. Also the seam degree is at most 1 for k=1 and 2 for k≥2. Both bounds are attained together by putting every isolate in a single maximum-seam-degree class; when k≥2 choose two adjacent deleted seams.

For k=1 this gives q²+2q(c−1)−binom(c,2). For k≥2 the optimized value decreases with s, so its best possible value is at s=c−2 and k=2 (if fewer seams are feasible, it cannot be smaller). That value minus the k=1 value is q²−qc+c−1. It is positive for 2≤c≤q, and zero at c=q+1. At the boundary, the k=1 construction isolates all q vertices of one class, which erases winding without an extra slit, at exactly the same formula price. The k=2 construction isolates q−1 of one class and cuts its two adjacent seams; it isolates the remaining vertex too and is the same erasure bank.

The equality conditions now give all named minimum banks:

* c=1: one full slit, giving M banks.
* 2≤c≤q: isolate c−1 vertices from one class, then slit either incident seam on the remainder. There are exactly 2M·binom(q,c−1) banks.
* c=q+1: isolate one entire class. There are exactly M banks, not an extra Mq from counting the two-seam description again.

These banks actually leave exactly c components. This follows from the displayed shapes: one residual path for the first two regimes, and one residual path plus q isolated vertices at the boundary. The general problem for c>q+1 is covered by the structural reduction, not by the displayed quadratic formula.

## Exact small replay

```js

function exhaustive(M,q,c){
 const V=Array.from({length:M*q},(_,i)=>Math.floor(i/q)),O=Array.from({length:c},()=>Array(M).fill(0));let best=0;
 function score(){
  return O.reduce((s,A)=>s+A.reduce((z,a,j)=>z+a*(a-1)/2+a*A[(j+1)%M],0)-Math.min(...A.map((a,j)=>a*A[(j+1)%M])),0);
 }
 function walk(i,b){
  if(i===V.length){if(b===c)best=Math.max(best,score());return;}
  if(b+(V.length-i)<c)return;
  for(let j=0;j<Math.min(c,b+1);j++){O[j][V[i]]++;walk(i+1,Math.max(b,j+1));O[j][V[i]]--;}
 }
 walk(0,0);
 return M*q*(3*q-1)/2-best;
}
for(const [M,q] of [[3,2],[4,2],[3,3],[4,3],[3,4]])
 for(let c=1;c<=q+1;c++)
 if(exhaustive(M,q,c)!==q*q+2*q*(c-1)-c*(c-1)/2)throw Error([M,q,c]);

```
