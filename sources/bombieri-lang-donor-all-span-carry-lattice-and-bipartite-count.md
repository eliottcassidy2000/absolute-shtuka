# Donor carries at arbitrary span, and an exact bipartite count at span B

The [directed period and first carry poset](https://github.com/eliottcassidy2000/math/blob/30d9eaa5e61e6994b43ca6309e37a1cb156763ec/research/fermat-donor-period-carry-poset-and-three-state-cutoff.md) separate the fractional clock from binary upper lifts for a strongly connected chart. The separation extends to every span, with a layered carry poset. Moreover at the first carry threshold, even the *unmarked* count determines the number of independent sets of an arbitrary connected bipartite graph.

## Every alphabet span

Normalize the equation to x_v=B x_u−ε_uv with integer ε_uv in [0,L], B≥3. Fix a fractional orbit with phases f_r in [0,1), and let d_r=floor(B f_r), constant on each source phase. The graph's directed period determines the finite list of fractional orbits. Write x_v=f_r+h_v, with integer 0≤h_v≤U_v=floor(L/(B−1)−f_r). A negative cap makes the orbit impossible. Introduce a threshold bit P(v,k) meaning h_v≥k, forced true for k≤0 and false for k>U_v. Add the nested implications P(v,k)⇒P(v,k−1). On each edge u→v the only further rules are

    P(v,k) ⇒ P(u,ceil((k−d_r)/B))      (1≤k≤U_v)
    P(u,k) ⇒ P(v,Bk+d_r−L)            (0≤k≤U_u).

The first recovers h_v≤B h_u+d_r by taking k=h_v (automatic for h_v=0). The second recovers h_v≥B h_u+d_r−L by taking k=h_u; the k=0 implication handles that boundary separately. Conversely both inequalities hold on the original edge exactly when all such implications hold. Collapse mutually implied bits, propagate the true and false pins, and stop if they meet. Otherwise the solutions are upper sets on the free components. In particular coordinatewise min and max of any two lifts of one fractional orbit are both lifts, so that each nonempty marked fiber is a finite distributive lattice, not just a graph of moves. The explicit construction grows linearly in the number of carry levels; this is not a polynomial bound in the bit length of L.

## Exactly how much period two forgets

Let G be any connected bipartite graph with nonempty shores of sizes a,b. Replace each edge by both directed arcs. This is a strongly connected digraph of period two, since directed 2-cycles exist and all returns have even length. Put L=B and let Z(G) count independent sets of G, including the empty one. The exact total number N of scalar assignments, summed over all fractional orbits, is

    N = B²−1 + 2 Z(G) + (B−2)(2^a+2^b−2).

For example, with B=3, a four-vertex path and the four-cycle have the same period and shore sizes but give 30 and 28 assignments. Their respective independent-set counts are 8 and 7.

**Proof.** The B²−1 fractional orbits are the marked digit words (d_A,d_B) of length two, with the all-(B−1) word identified with 00 and excluded as a fractional representative. Each orbit has its zero-carry lift. At L=B the binary carry rules are as follows:

- 00 and 11 each contribute one more lift: all carries are 1. All edges enforce the same implication direction in either case, and strong connectivity ties all carries together.
- 01 and 10 each have Z(G) lifts. Their implications point from one shore to the other along each bipartite edge. In a finite poset, upper sets are in bijection with their minimal-element antichains. Here the antichains are exactly the independent sets of G.
- For (0,j) and (j,0) with 2≤j≤B−1, the nonzero digit's shore is pinned to zero. Every bit on the zero-digit shore is free: its fraction is j/(B²−1)≤1/(B−1), and all edge inequalities involving the pinned shore reduce to implications with the pinned bit on the forcing side or a forced-zero source. These cases contribute 2^a−1 or 2^b−1 above baseline.
- In all other words both fractions exceed 1/(B−1), so both shores are pinned: a digit j≥2 pins its own shore, and if its neighbor is nonzero then the neighbor fraction is at least (B+2)/(B²−1)>1/(B−1).

The sum is the formula. Since labels determine the scalar assignment on a strongly connected digraph (subtract two assignments and go around a return), it also counts allowed transport labelings.

For a disconnected bipartite input, add a universal new vertex on each shore to the other shore, including the edge between the new vertices. The result is connected and its independent-set count exceeds that of the original by exactly 2^a+2^b, according as one new vertex or the other is used. This removes even the input-connectedness restriction from the reduction. To see its exact-counting reach without approximation assumptions, for an arbitrary simple graph use the vertices for one bipartite shore and k twins per original edge for the other, adjacent only to its endpoints. Its independent-set count is P(2^k), with P(z)=Σ_T z^{e(T)} and T ranging over subsets of original vertices. Interpolating at |E|+1 distinct k's gives P(0), the independent-set count of the original graph. This is an exact oracle reduction, not an approximation claim.

The [two-prime forced tree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a9a77c01e840733197b368aa39831e57f79315c/sources/ferrers-primitive-two-prime-common-tree-and-triangular-enumerator.md) suggests looking for the part of a fiber controlled by a poset, while the [binary donor tournament count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2dde8b6ecc10cd7ab2c0eb9be6fe995d46ac3ad1/sources/ramanujan-binary-donor-tournament-source-sink-classification.md) shows how different the aperiodic full-board regime is. The [flag-observer atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/cf58f716eded85fb3047b8cff60207e8f1581cb8/concepts/guarded-computation/located-erasure-and-adaptive-batch-opening.md) tracks the same bookkeeping distinction between a quotient and what remains attached to each fiber. These are structural comparisons. The present proof allows bidirected edges and enlarged affine alphabets; it is not a result about passage through the original Lean coefficient gate.

## Direct replay of the total count

All connected bipartite graphs on shores of sizes at most three, B=3,4,5,6: 1,012 direct checks of the recurrence, without using the implication reduction.

```js

function exact(B,a,b,edges,L=B){
 const n=a+b,M=B**2-1;
 const phase=v=>+(v>=a);
 const E=edges.flatMap(([u,v])=>[[u,a+v],[a+v,u]]);
 let ans=0;
 for(let f=0;f<M;f++){
  const F=[f,(B*f)%M],d=F.map(x=>Math.floor(B*x/M)), H=Array(n).fill(0);
  function go(i){
   if(i===n){if(E.every(([u,v])=>{const q=d[phase(u)]+B*H[u]-H[v];return q>=0&&q<=L;}))ans++;return;}
   const U=Math.floor((L*M-(B-1)*F[phase(i)])/((B-1)*M));
   for(let h=0;h<=U;h++){H[i]=h;go(i+1);}
  }
  go(0);
 }
 return ans;
}
function ind(a,b,E){
 let z=0;
 for(let i=0;i<1<<(a+b);i++)if(E.every(([u,v])=>!(i>>u&1)||!(i>>(a+v)&1)))z++;
 return z;
}
function conn(a,b,E){
 let s=1;
 for(let j=0;j<a+b;j++)for(const [u,v] of E){
   const p=1<<u|1<<(a+v);if(s&p)s|=p;
 }
 return s===(1<<(a+b))-1;
}
let n=0;
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let m=1;m<1<<(a*b);m++){
 const E=Array.from({length:a*b},(_,i)=>[Math.floor(i/b),i%b]).filter((_,i)=>m>>i&1);
 if(!conn(a,b,E))continue;
 const Z=ind(a,b,E);
 for(let B=3;B<=6;B++){
  const e=B*B-1+2*Z+(B-2)*(2**a+2**b-2);
  if(exact(B,a,b,E)!==e)throw Error([B,a,b,E,e]);n++;
 }
}
if(n!==1012)throw Error(n);

```
