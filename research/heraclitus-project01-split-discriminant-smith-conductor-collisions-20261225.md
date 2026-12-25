# Project01 M26042: split discriminant loss separates Smith spectrum from marked branch conductor

25 Dec 2026. Actual original-source reading [M26042 L3601–3900, pinned 0cb509c](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L3601-L3900), continuing w083658 (header L3554 onward) and w435504. Reading-edition main checked unchanged ebfb7833ed6b1d16a628033b1788a0b22f8dde2b. Independent split-DVR calculation, not compiled original Lean or reconstruction of the global shtuka.

## Source crosswalk

w083658 chooses the scalar norm χ of a generic separating θ, monic of degree N=S.d^S.n. Specialization at a generic fibre has N branches, so all positive local exponents sum to N and must be one. Injective θ makes the specialized polynomial separable; its padded resultant with its ordinary derivative is Δ. At any admissible specialization Δ≠0, separability and the weighted root product imply at least N different θ-values and the preexisting cardinal upper bound is N. At a named bad prime above the base, separability would force its Loc exponent to be one, so Δ lies in its pushforward prime. The final valuation argument shows that the discriminant is a unit, evaluates the Sylvester Bézout identity at a root, and concludes the derivative is a unit. The generic minpoly root count plus field-generation argument makes θ primitive over the image-coordinate field; rational coordinate identities descend to other points with the same generic kernel. The source invokes w565147 for the valuation-extension conclusion. Do not identify its conclusion with an arbitrary split lattice isomorphism outside these hypotheses.

w435504 then constructs a different principal-open certificate, the constant term of the level-l weighted norm polynomial. Since each local multiplicity is positive, the constant term after specialization is nonzero iff θ is nonzero at **every** point of that entire inverse fibre. This is a simultaneous-avoidance norm, not a generic separating-element criterion.

## Independent finite valuation model beyond the unit discriminant open

Let R be a DVR with normalized valuation v and fraction field K. Take a split monic P(X)=Π_(i=1)^N(X−a_i) with distinct a_i∈R. Consider the lattice L=image of R[X]/P under evaluation on the named roots, inside R^N. Let σ_1≤...≤σ_N be the Smith exponents of the evaluation matrix V=(a_i^(j−1)). The signed discriminant v(Res(P,P'))=2Σ_{i<j}v(a_i−a_j). The source's nonzero/unit discriminant roles motivate distinguishing two separate registers outside the unit locus.

**Full Smith profile:** for each k,
    Σ_(j≤k) σ_j = min_{|S|=k} Σ_(i<j in S) v(a_i−a_j).
All k-column minors on fixed row subset S are alternants, divisible over the integral polynomial ring by that subset's Vandermonde. Since the first k columns give exactly the Vandermonde, the minimum over all k×k minors has this exact value. Determinantal divisors give the assertion. This recovers the p-ordering principle by a different direct argument; see the earlier [arbitrary marked inverse-center p-ordering](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c61b13eccc9576cd58888d1291d68c7599f111e3) for a different matrix.

One can compute the minimum by a residue-tree recursion, no determinant search. For a residue cluster B at a positive precision level, cost for selecting k of its leaves is binom(k,2)+min_{Σk_j=k} Σ cost_(child j)(k_j). At depth where points separate the leaf cost is zero at k=0,1. At the root omit the binomial term. This counts each pair once at every common p-adic prefix level, exactly its valuation difference. All child costs have nondecreasing marginal increments by induction: the min convolution merges their sorted marginal lists, and the internal binomial adds increments 0,1,2,... . Thus the complete list of Smith exponents is obtained in one bottom-up merge, not separate subset optimization. This is a Ferrers/staircase precision register on the actual named branch addresses.

**Marked conductor:** The least t_i such that π^t_i times the i-th standard coordinate vector belongs to L is
    t_i=v(P'(a_i))=Σ_(j≠i) v(a_i−a_j).
Indeed its unique degree<N interpolating polynomial is π^t_i Π_(j≠i)(X−a_j)/P'(a_i); it lies in R[X] exactly when its leading coefficient is integral. Thus L contains the product ideal Π_i π^t_i R, which is its conductor as a subring of R^N, since multiplication by arbitrary coordinate idempotents requires each individual vector to belong. The conductor's ith exponent is a physical branch-isolation cost, whereas Smith exponents concern arbitrary mixed linear coordinates.

The two profiles agree on two global measurements:
    max σ_i=max t_i,   2Σ σ_i=Σ t_i.
The first is the least t with π^tR^N⊆L; second is the Vandermonde determinant valuation. They are nevertheless mutually insufficient, even as unlabelled multisets.

## Explicit double collision over Z_2

A={0,1,2,4}, B={0,1,2,9} both have Smith (0,0,1,3), but conductor multisets respectively (0,2,3,3) and (1,1,3,3). Thus even full integral lattice length/rank at every precision level hides branch isolation.

C={0,1,2,3,8,9}, D={0,1,2,4,5,6} both have conductor multiset (2,2,4,4,4,4), but Smith respectively (0,0,1,1,4,4) and (0,0,1,2,3,4). Thus knowing all branch isolation depths without overlap structure also misses the filtration.

In this split model the constant-term norm certificate w435504 distinguishes exactly whether some branch value vanishes; it does not recover either lattice register from that one bit. The discriminant records the total contact length, not the complete residue tree. This is a concrete local distinction, not evidence that such split examples instantiate the source's actual admissible fibres.

## Exact replay
```js
function subsets(n,k){let out=[];function f(a,s){if(a.length===k){out.push(a);return}for(let i=s;i<n;i++)f([...a,i],i+1)}f([],0);return out}
function vp(x){if(x===0)return Infinity;let e=0;x=x<0?-x:x;while(x%2===0){x/=2;e++}return e}
function evalS(a){let d=a.map(x=>a.filter(y=>x!==y).reduce((s,y)=>s+vp(x-y),0)).sort((x,y)=>x-y);
let mins=[0];for(let k=1;k<=a.length;k++)mins.push(Math.min(...subsets(a.length,k).map(S=>{let s=0;for(let j=0;j<k;j++)for(let i=0;i<j;i++)s+=vp(a[S[j]]-a[S[i]]);return s})));
return [mins.slice(1).map((x,i)=>x-mins[i]),d]}
let cases=[[[0,1,2,4],[0,0,1,3],[0,2,3,3]],[[0,1,2,9],[0,0,1,3],[1,1,3,3]],[[0,1,2,3,8,9],[0,0,1,1,4,4],[2,2,4,4,4,4]],[[0,1,2,4,5,6],[0,0,1,2,3,4],[2,2,4,4,4,4]]];
for(let [a,s,d]of cases)if(JSON.stringify(evalS(a))!==JSON.stringify([s,d]))throw Error("collision");
let checks=0;
for(let n=1;n<=6;n++)for(let S of subsets(12,n)){let [s,d]=evalS(S);if(s.at(-1)!==d.at(-1)||2*s.reduce((a,b)=>a+b,0)!==d.reduce((a,b)=>a+b,0))throw Error("charge");checks++}
if(checks!==2509)throw Error(checks);
```

2,509 finite subset checks of total and maximal conductor laws in addition to both collisions; proof of determinantal-divisor and split-conductor statements is independent above. Archive lenses: [residue target-bank precision](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md), [integral Newton normalization](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [weighted radial Kummer carry](https://github.com/eliottcassidy2000/math/commit/ec6bbbd3c8dd3e47773db1f833143740077a518e). Next original cursor L3901.