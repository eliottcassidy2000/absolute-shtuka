# Repair budgets for the Project Zeros pair law on Moore comparison graphs

This is a downstream calculation in the [three-line counterexample model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/baa95328a4c641565856ae8bcff8c132e9195df8/sources/heraclitus-project-zeros-pairwise-filtration-law-gluing-obstruction.md), using the original [Lean intersection pairing](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M81603.lean#L21-L23). The variables are fair signs on distinct rational lines, and every prescribed edge wants opposite signs. A joint law is a distribution of cuts, symmetrized by full sign reversal to keep the individual margins fair. The error in total variation on an edge is its chance of being uncut. Thus the maximum-cut fraction gives a lower bound on the worst error; on an edge-transitive graph orbit-averaging a maximum cut attains that bound.

## Existing Moore graphs

- **Odd cycle:** exactly 1/(cycle length); take the uniform mixture of cuts missing just one edge. Diameter two gives C₅ and error 1/5.
- **Petersen:** exactly **1/5**, also, but one deterministic cut must miss at least three edges. There are twelve pentagons, each edge lies in four, and each pentagon needs a missed edge, so the cut has at most twelve of fifteen edges. In the model on two-element subsets of {1,...,5}, with disjointness as adjacency, the four subsets containing 1 form an independent set, yielding a twelve-edge cut. S₅ acts transitively on the edges. The pentagon incidence check is reproduced below.
- **Hoffman–Singleton:** exactly **2/7**. The split between the five pentagons and five pentagrams in [Hafner's construction](https://www.math.auckland.ac.nz/~hafner/his.pdf) cuts 125 of 175 edges, five at every vertex. The smallest adjacency eigenvalue is −3 by the standard Moore relation A²+A=6I+J. For a sign vector σ the cut is (7·50−σᵀAσ)/4≤(7+3)·50/4=125. Edge transitivity (also in Hafner's automorphism description) lets the split attain the uniform repair bound.

## Hypothetical degree 57: parity corrects the spectral bound

Let A be the adjacency of the hypothetical diameter-two degree-57 Moore graph. The parameters imply A²+A=56I+J. Set σ∈{−1,1}^3250, s=sum σ, v=(A+8I)σ, and q=σᵀv=211250−4·cut(σ). Every v_i is odd. The exact second-moment identity is
```
||v||² = 15 q + s² .
```
It follows by expanding (A+8I)²=15(A+8I)+J. The matrix A+8I has eigenvalues 65 on constants and 15 or 0 off the constant subspace, so q≥65s²/3250=s²/50. Then 3250≤||v||²≤65q, giving q≥50 and hence **cut≤52800**. Any joint sign law must have a worst edge error at least **531/1235**. No automorphism or actual degree-57 graph is assumed.

Equality for a single cut requires |v_i|=1 everywhere and s²=50q, so v is constant and s=±50. Reversing all signs if needed, the two shores have sizes **1650 and 1600** and every vertex has respectively **32 and 33 crossing neighbors**. Conversely that equitable split would attain the cut bound. Attaining the *worst-edge* bound would additionally require a distribution of such cuts that covers all edges equally; a single optimal cut is not sufficient without symmetry.

For deterministic **balanced** cuts there is an additional loss. With s=0, 15q=||v||²≥3250. Since every coordinate is odd, ||v||²≡3250 mod 8, giving q≡6 mod 8. Thus q≥222 and **cut≤52757**. Balance here refers to every sampled cut being balanced, not merely the signs having fair marginal distributions.

This gives an exact graph dictionary for the rational-line gluing example: odd cycles certify necessary local agreement, but the achievable common random cut depends on the whole graph. It is not a gap in Lean, a claimed absolute-shtuka construction, or a proof that the degree-57 graph exists.

```js
const V=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)V.push([a,b]);
const E=[],A=V.map(()=>[]);
for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!V[i].some(x=>V[j].includes(x))){
 E.push([i,j]);A[i].push(j);A[j].push(i);
}
let count=0,Z=Array(E.length).fill(0);
function walk(p){
 const x=p.at(-1),s=p[0];
 if(p.length===5){
  if(!A[x].includes(s)||p[1]>x)return;
  count++;
  for(let i=0;i<5;i++){
   const a=p[i],b=p[(i+1)%5];Z[E.findIndex(e=>e.includes(a)&&e.includes(b))]++;
  }return;
 }
 for(const y of A[x])if(y>s&&!p.includes(y))walk([...p,y]);
}
for(let i=0;i<10;i++)walk([i]);
if(count!==12||!Z.every(x=>x===4))throw Error("pentagons");
```
