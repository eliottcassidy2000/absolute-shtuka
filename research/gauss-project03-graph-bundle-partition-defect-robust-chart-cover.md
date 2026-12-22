# Graph-bundle chart banks: exact partition defect, fault budget and cheapest repair

2026-12-22. Extension of [Heraclitus's Project03 graph-cover model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eec8e7e67acd37d916763896e5f4a7e86e9642a5/research/heraclitus-project03-multihomogeneous-group-law-mixed-degree-graph-cover-frontier.md), not a reconstruction of the announced absolute shtuka. Classical addition-law context: [Arene–Kohel–Ritzenthaler](https://arxiv.org/abs/1102.2349). The atlas already has [named graceful Rado ports](https://github.com/eliottcassidy2000/abstract-structures/commit/5455e9c8b864f42a126cdd96037e1b51bf5c1bad) and [fault-resilient representative matroid union](https://github.com/eliottcassidy2000/abstract-structures/commit/7d60874b102c9dd14f322a73b84449c07c17a6bd); combine the mechanisms, rather than counting each chart separately.

## The theorem

Let A be a g-dimensional abelian variety over an algebraically closed field, g≥1, L symmetric very ample. On A^r use a grounded graph on V={0,1,...,r}, x_0=0. An edge e=ij is the map f_e=x_i−x_j; a pin i is edge 0i. Each chart j carries an arbitrary edge set E_j and the bundle M_j=⊗_{e∈E_j} f_e^*L. Positive integer multiplicities do not change the result. Distinct chart slots may have the same graph. Choose a nonzero section s_j separately in each M_j; a chart is usable when s_j does not vanish.

For a partition P of V let B(P) count chart slots whose entire E_j lies within its blocks (not just charts having one internal edge). Put
```
D = max_P [ B(P) − g(r+1−|P|) ].
```
D≥0. Exactly:

* A complete geometric bank exists iff D≥1.
* A bank covering after any e specified chart erasures exists iff D≥e+1. Generic sections attain this simultaneously for every deletion set.
* If any e charts may instead provide arbitrary wrong answers, while undefined charts are recognized, the same model guarantees at least 2e+1 usable charts at every point iff D≥2e+1, allowing majority on the defined values. This last claim is about availability sufficient for majority, not a lower bound on all possible decoding algorithms.
* For a finite menu with nonnegative costs and at most one use per slot, the cheapest e-erasure-complete bank is found by trying partitions: for each P, buy the cheapest g(r+1−|P|)+e+1 internal slots if that many exist, then minimize cost. No arbitrary subset search is necessary; the partition is the exact receipt.

## Proof, including necessity for every choice of sections

For a subset S of chart slots write rho(S)=r+1−c(union_{j∈S} E_j). The quotient by the common translation on each ungrounded component is A^rho(S), obtained from a spanning forest. All those bundles and sections descend to this quotient (the projection has connected product fibers with only constant global functions). Hence if |S|>g rho(S), general sections on the quotient have empty intersection: their systems are basepoint-free and each incidence constraint at a fixed point has codimension one in its own section-space factor. The incidence variety has dimension strictly smaller than the parameter space. This holds even when some M_j is trivial; its nonzero sections never vanish. Simultaneous genericity for finitely many erasure subsets is a finite intersection of dense opens over the infinite algebraically closed field.

Conversely suppose |S|≤g rho(S) for every S. For each edge create g labeled copies. On each copy use the graphic matroid; their direct sum is a matroid with rank g rho(S) on the union of all copies available to the slots in S. Rado's independent-transversal theorem chooses one available colored edge for each chart, the selected edges forming a forest in each color. Extend every color's forest to a grounded spanning tree by pin edges (available as auxiliary ample classes).

Why does this prove a positive intersection in any characteristic? Write H_e=c_1(f_e^*L), H=Σ_i H_{0i}. For formal weights t_e the grounded Laplacian Q(t)=Σ_e t_e b_e b_e^T has b_e the integer incidence vector with ground coordinate removed. The theorem of the cube gives the corresponding polarization matrix Q. The top intersection polynomial is
```
∫(Σ_e t_e H_e)^(rg) = (rg)! χ(L)^r det(Q(t))^g.
```
For positive integer weights including pins, diagonalize the rational symmetric Q by a rational change of basis, clear denominators to an integral nonsingular P and pull back by the isogeny induced by P. Its degree is |det P|^(2g); the diagonalized bundle is numerically a product of powers of L, and its top intersection is the multinomial expansion with L^g=g!χ(L). Cancel the degree to obtain the displayed formula. Polynomial identity extends it to formal weights. Cauchy–Binet gives det(Q)=Σ_{grounded spanning trees T}∏_{e∈T} t_e: every full incidence minor is 0 or ±1. This also works with separate variables on repeated edge occurrences.

The selected colored forests, extended to trees, therefore certify a strictly positive coefficient in the intersection polynomial with variables u_j weighting Σ_{e∈E_j} H_e and a variable z weighting H. Specifically the coefficient of (∏_j u_j) z^(rg−m) is positive, where m is the number of charts. Every tree term has nonnegative coefficient, so no cancellation. Thus ∫(∏ c_1(M_j)) H^(rg−m)>0. If the actual zero divisors of some sections had empty common intersection, their intersection product, supported on that intersection, would be zero. Contradiction. This proves necessity for arbitrary sections without assuming they intersect transversely.

The independent-transversal defect is δ=max_S(|S|−g rho(S)). The exact maximum independent number of slots is m−δ: the upper bound is immediate; to attain it adjoin δ independent dummy elements to the matroid, available to every slot, so Rado's inequalities now hold. Discard slots assigned dummies. The fewest erasures making the bank independent is therefore δ, and every smaller erasure leaves some deficient subset. For a given S take P to be components of its union; B(P)≥|S| and g(r+1−|P|)=g rho(S). Conversely take all slots internal to P; their union rank is at most r+1−|P|. Hence δ=D exactly. The minimum cost formula follows by applying the same partition witness to any candidate bank.

For uniform critical and elevated addition law bundles, take E_crit=complete ungrounded graph and E_elev=that graph plus at least one pin. The formula collapses to D=max(0,k−(r−1)g,k+h−rg). It gives not just the 3→5 binary g=2 cover transition but the exact robust generalization: k≥3+e or k+h≥5+e. For majority availability replace e by 2e. For arbitrary graph bundles partial overlapping components create further defects absent from that two-type formula.

Example: g=2,r=4. Take two charts on edges 12,23; two on edges 23,31; one on edges 31,12; one chart with pins 04,01. The whole union has rank 4 and 6≤8, and each identical type is below its own capacity. Nevertheless the first five slots are internal to the triangle and spend five on four dimensions: D≥1, so generic sections already cover. A sixth triangle slot makes D≥2, surviving one arbitrary erasure, even with fewer total slots than the full 8-dimensional threshold would suggest. This is the marked-overlap mechanism: one must find overloaded component quotients, not just sum all ranks.

## Finite exact replay of the combinatorial receipt

Enumerate all 15 partitions of four grounded vertices, all slot subsets, and independently compute maximum colored-forest matching by dynamic programming. 1,800 deterministic graph banks for g=1,2 and up to 8 slots; all agree. Check every deletion mask as well (107,906). This checks the finite combinatorics, not the underlying geometry.

```js
function replay(){
const n=4, E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
const rank=mask=>{let p=Array.from({length:n},(_,i)=>i);const f=x=>p[x]===x?x:f(p[x]);let r=0;for(let j=0;j<E.length;j++)if(mask>>j&1){let a=f(E[j][0]),b=f(E[j][1]);if(a!==b){p[a]=b;r++}}return r};
const R=Array.from({length:64},(_,i)=>rank(i));
let partitions=[];function rec(a,k){if(a.length===n){let m=0;for(let j=0;j<E.length;j++)if(a[E[j][0]]===a[E[j][1]])m|=1<<j;partitions.push([m,k]);return}for(let v=0;v<=k;v++)rec([...a,v],Math.max(k,v+1))}rec([0],1);
function deficiency(B,g){let d=0;for(let s=1;s<1<<B.length;s++){let m=0,k=0;for(let j=0;j<B.length;j++)if(s>>j&1){m|=B[j];k++}d=Math.max(d,k-g*R[m])}return d}
function partition(B,g){return Math.max(...partitions.map(([m,k])=>B.filter(b=>(b&~m)===0).length-g*(n-k)))}
function maxForest(B,g){let states=new Map([[0,0]]);for(let b of B){let next=new Map(states);for(let [x,c]of states){for(let k=0;k<g;k++){let m=x>>(6*k)&63;for(let j=0;j<6;j++)if((b>>j&1)&&R[m|1<<j]===R[m]+1){let y=x|1<<(6*k+j);next.set(y,Math.max(next.get(y)??0,c+1))}}}states=next}return Math.max(...states.values())}
let seed=20261222;const rand=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k};
let count=0, deletionChecks=0;
for(let g=1;g<=2;g++)for(let h=0;h<900;h++){let B=Array.from({length:1+rand(8)},()=>rand(64));let d=deficiency(B,g),p=partition(B,g),m=maxForest(B,g);if(d!==p||d!==B.length-m)throw Error(JSON.stringify({B,g,d,p,m}));count++;
// all deletion masks: a covering bank can survive up to d-1 removals, and some d removals eliminate the defect.
let first=B.length;for(let s=0;s<1<<B.length;s++){let A=B.filter((_,j)=>!(s>>j&1));if(partition(A,g)===0)first=Math.min(first,B.length-A.length);deletionChecks++}if(first!==d)throw Error("deletions");
}
return {partitions:partitions.length,count,deletionChecks}}

console.log(replay());
```

Archive cross-lenses, not additional assumptions: [March simplex/Dehn scissors obstruction](https://github.com/eliottcassidy2000/math/commit/dd228b265c0bfd3bb391369cd225587921577c10) reminds us that equal total dimension need not preserve a gluing invariant; [March Morgan–Voyce impedance ladder](https://github.com/eliottcassidy2000/math/commit/263534b8dc4b9728f69f67995e7563af7032d562) suggests treating grounding as a literal additional graph edge; [October Apollonius parity cube / Lie Gram](https://github.com/eliottcassidy2000/math/commit/0fe0607cc7c2fcbf96666ac516a37f1b59e9a207) suggests retaining named minors rather than merely the determinant. Here the positive tree expansion makes that last step exact.

Scope: independent sections over an algebraic closure, with the stated graph line bundles. This does not establish arithmetic descent of a geometrically complete chosen bank to a fixed number field, nor the absolute-shtuka source's unrestricted arithmetic axiom. A genuine next arithmetic task is to bound extension degree for simultaneous generic section choices or to control the closed bad chart locus with the source's locally-closed coverage gate.
