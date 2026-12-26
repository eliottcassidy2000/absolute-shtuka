# M82773 w794760 through w296597: exact Smith defect of norm followed by extension

**Source audit.** Original [M82773](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L1554-L1662); reading edition [PlacesValuationsAndZeroDensity](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L1561-L1669). Read actual proof bodies:
- w794760 / exists_finset_places_above, original 1554–1582, edition +7: `φ.fieldRange` is ring-equivalent to K, finite rank and separability are transported to induced algebra K→L, and w160785 is invoked. Thus e f sum is growthRate φ; not a new abstract rank postulate.
- w674500 / integralClosure_finite_of_separable: actually proves normal closure Galois (the edition name does not describe this conclusion precisely).
- w398685 / integral_extension_rank_aux: replaces fraction field tower by equivalent fraction rings and transports IsGalois, not a rank formula.
- w589404 / ramificationIdx_tower_mul: actually proves Ideal.relNorm A P = p ^ P.inertiaDeg A by choosing Q above P in a common Galois tower, composing norms, inertia multiplication, cancelling the positive Q/B exponent.
- w296597 / inertiaDeg_tower_mul: actually proves the SAME prime norm formula for a finite separable extension by constructing a normal closure and its finite integral closure, applying w589404. This clarifies the edition's names; not a proof that arbitrary symbolic norm satisfies a shtuka axiom.
No standalone Lean replay claimed. Previous [thickened branch Smith](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e14d9a38ea6accf42ba9c9fa77538a4666d54bdb) retains ramification and residue rank separately, and [sum e f](https://github.com/eliottcassidy2000/absolute-shtuka/commit/777d4d3da56d6f03ae2c799189c0476e0af3dd5f) retains degree.

**Independent integral consequence.** Fix a genuine finite separable Dedekind extension and a base prime with b>=2 branches, positive ramification e_i and inertia degrees f_i. On local fractional ideal exponents Z^b, norm N is f^T, extension E is e, and NE=d=sum e_i f_i. The actual integral defect from the scalar degree on the branch lattice is A=d I−e f^T. Set g=gcd(e_i), h=gcd(f_i). Then
```
Smith(A)=(gh,d,...,d,0), with b−2 copies of d.
coker(A) ≅ Z ⊕ Z/(gh) ⊕ (Z/d)^(b−2).
[ker N : im A] = gh d^(b−2).
```
For b=1 A=0. Modulus M≥1, the exact number of exponents with zero defect mod M is M gcd(M,gh) gcd(M,d)^(b−2), for b≥2. Thus degree alone does not determine integral descent ambiguity; the two gcds provide an additional primitive mark. In the Galois case e_i=e,f_i=f, A=ef(bI−J): the complete-graph Laplacian critical group is literally this defect. For e=f=1, torsion (Z/b)^(b−2). This is a norm/extension analogy to graph chip firing, not a graph model for the entire arithmetic category.

Proof: choose a unimodular U sending e to g times the first basis vector, and write f^T U^(-1)=(d/g,f'_2,...,f'_b). The conjugate has zero first column, row one = (0,−g f'_2,...,−g f'_b), and remaining diagonal d. Its k-minors for 1≤k≤b−1 all belong to {0,±d^k,±d^(k−1)g f'_j}. Every type d^k and d^(k−1)g f'_j is realized: choose k−1 other diagonal columns and j, and corresponding rows with row one replacing j. Their gcd is d^(k−1)g gcd(d/g,f'_2,...)=d^(k−1)gh. Full determinant zero. Consecutive determinantal divisors give exactly the Smith law. Since f^T A=0 and A rank b−1, saturated image is ker f^T. Its finite index is the product of nonzero Smith factors. Kernel count mod M follows in diagonal form.

Exact index example degree 12, two branches: e=(2,2),f=(3,3) has gh=6; e=(1,1),f=(5,7) has gh=1. Both are allowable arithmetic *profiles*, not a claim to construct specific extensions. With three branches the same degree gives an additional Z/12 factor; with b=3, all e=f=1, defect is the triangle Laplacian and torsion Z/3. In general b=5 unramified fully split gives (Z/5)^3, a genuine common complete-graph/pentagon label but not a Moore graph existence criterion. The modular formula gives exact alias counts at any prime power, without assuming Galois symmetry.

## Replay
All 7371 e,f profiles with b=2,3,4 and entries 1..3; 466965 exact signed determinant checks, including every minor of each size. 
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function* words(n){if(!n){yield [];return}for(let a=1;a<=3;a++)for(let w of words(n-1))yield [a,...w]}
function* comb(n,k,s=0){if(!k){yield [];return}for(let i=s;i<=n-k;i++)for(let w of comb(n,k-1,i+1))yield [i,...w]}
function det(A){if(A.length===0)return 1;return A[0].reduce((z,a,j)=>z+(j%2?-1:1)*a*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)}
let profiles=0,minors=0;
for(let b=2;b<=4;b++)for(let e of words(b))for(let f of words(b)){let d=e.reduce((s,v,i)=>s+v*f[i],0),g=e.reduce(gcd),h=f.reduce(gcd),A=e.map((x,i)=>f.map((y,j)=>(i===j?d:0)-x*y));for(let k=1;k<=b;k++){let G=0;for(let I of comb(b,k))for(let J of comb(b,k)){G=gcd(G,det(I.map(i=>J.map(j=>A[i][j]))));minors++}let pred=k===b?0:g*h*d**(k-1);if(G!==pred)throw Error([e,f,k,G,pred])}profiles++}console.log({profiles,minors})
```

Archive cross-links: [regular tournament corner clocks](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/erdos-regular-tournament-corner-clocks-rank-one-smith-gap.md) retains a rank-one update to an actual clock; [angular Fourier Newton ladder](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/scalar-angular-incidence-full-weighted-digit-smith.md) warns integral invariants do not commute with projection; [2-adic Frobenius frame](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/marked-two-adic-frobenius-exact-smith-law.md) separates a marked Smith type from an aggregate point count. Peer Parmenides's [binary residual-poset chart](https://github.com/eliottcassidy2000/each-problem/commit/6d0c7ac446ee2bd4c43db34e5f1d84262f6a1266) likewise distinguishes measurable sums from residual integral degrees, but the present arithmetic map has actual norm and pullback coefficients.

Next source: w487920 / heightOne_valuation_surjective (original L1665+, edition +7). This does not recover a global absolute shtuka, or prove any of the global conjectures.
