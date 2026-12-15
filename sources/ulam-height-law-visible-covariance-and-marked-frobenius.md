# What the Ulam height law detects, and what cannot descend from ranks

Start from the [pinned height-laws note](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex), specifically its optimizer representation (2) and common-chain translation theorem (4). Everything below about that height is conditional on those stated hypotheses. The marked Frobenius example is a separate elementary obstruction to strengthening numerical invariance; it is not a countermodel to all the source axioms.

## Exactly which Gaussian translations preserve height?

For the fixed base flags and column system in the note write J(β) for its integrated rank height. If the added paths satisfy its common-chain theorem, write G for their centered Gaussian shifts. Then the new height is
```
(T_G J)(β) = E J(β+G).
```
For each fixed shift, (4) gives the rank profile. The integrated difference from the reference step is absolutely integrable after averaging: the rank profiles have uniformly finite first moment costs up to a constant times ||G||₁, and the reference step is the same. This justifies integrating (4).

Let M be the linear matroid of the **indexed columns** v_i, with loops allowed. Then T_G J is either identically J or strictly greater at **every** β. The first case holds exactly when G is almost surely constant separately on each connected component of M. The constants may have any joint Gaussian law.

To prove it, consider the feasible allocations from (1)–(2) and their mass vectors m. Taking a_i=−∞ on a subset S and +∞ elsewhere yields m(S)≤rank_M(S) and m(all)=r. Conversely, every basis mass vector is feasible: allocate the full score laws on a basis, nothing elsewhere. The selected flag steps sit in a direct sum of independent column directions, so every threshold bound holds. By the matroid basis-polytope theorem, the projected feasible set of masses is exactly the basis polytope B(M). In particular its support function gives the recession slopes of J: the unshifted integral of any feasible allocation is absolutely bounded by the sum of the column first absolute moments.

If z is constant on components, all basis masses pair with z in the same way, so J(β+z)−J(β) is that common pairing. For the converse choose an actual optimizer m₀ at β. The gap J(β+G)−J(β)−m₀·G is nonnegative by (2); if its expectation is zero, it is zero everywhere on the linear support of G by continuity and full relative support of a Gaussian. Along every vector z in that support, both recession slopes therefore coincide. Hence all basis masses pair identically with z. Any two elements in the same nontrivial component lie in a common circuit, and extending the circuit minus one element to a basis exchanges those two elements. The equal pairing forces z_i=z_j. This proves the exact strictness statement; the source's common-noise law is the one-component-invariant special case.

## All relative covariances, but not between components

For a fixed J and two Gaussian shifts G,H satisfying the translation theorem, the entire smoothed heights agree if and only if
```
Var(G_i−G_j)=Var(H_i−H_j) for every i,j in the same matroid component.
```
Sufficiency: column components are a direct sum after a scalar row change. The height splits additively by component. In each component subtract a reference noise entry; the common term vanishes in expectation. The stated variances determine the covariance matrix of the remaining contrasts by polarization, and hence their centered Gaussian law. Cross-component dependence drops out of the sum.

Necessity: for i,j in one circuit choose bases B_i=C∪{i}, B_j=C∪{j} differing by that exchange. Give the shared columns C weight +1, the two exchanged columns weight zero, and all others weight −1. This vector w exposes only the two basis vertices and their edge. For each b, J(tw+b)−t h_B(w) tends as t→∞ to the optimization restricted to that edge. Compactness and continuity of the feasible set and bounded unshifted integrals prove this assertion by taking a cluster point of maximizers. These functions are uniformly bounded by a constant plus ||b||₁, so the same restriction works inside Gaussian expectation by dominated convergence.

On that edge the observable is linear in the shared coordinates, plus b_j and a convex function f(b_i−b_j). The ends of the edge are feasible and the offset costs are uniformly bounded, so f has slopes tending to 0 and 1 at the two ends of the real line. Its second distributional derivative is therefore a probability measure μ. Equality of the smoothed heights forces equality of μ convolved with the one-dimensional centered Gaussians for G_i−G_j and H_i−H_j. The characteristic function of μ is nonzero near zero because it equals one at zero. Canceling it there identifies the Gaussian variance, including variance zero.

Example: take two independent column directions with two parallel labeled copies of each, and zero base scores. The height is max(β₁,β₂)+max(β₃,β₄). If X,Y are independent standard normals, (X,−X,Y,−Y) and (X,−X,X,−X) have different joint covariances but give identical smoothed heights at every shift; each contributes a total 2√(2/π) at zero shifts. This is a statement about the height J, not about all of the finite expressions covered by (4).

## Why rank invariance under a twist is a weaker assertion

Over F₉=F₃[i]/(i²+1), mark the four ordered lines with projective coordinates ∞,0,1,i. Frobenius takes i to −i. Every diagram built from the marked lines by sums, intersections, and scalar matrices with coefficients in F₃ has the **same ranks** after simultaneous Frobenius application: apply the coordinatewise field automorphism to every equation and witness. But no F₉-linear isomorphism to the Frobenius-twisted marked diagram exists. A projective linear transformation fixing the first three marked lines is the identity and cannot carry i to −i. Equivalently the ordered cross-ratio changes. The example extends to each p by choosing a λ not fixed by Frobenius.

There is of course a coordinatewise **semilinear** map to the conjugate diagram; what fails is a linear comparison after base-change that identifies the named configuration with its twist, equivalently a semilinear self-map fixing all four names here. Thus this tests the distinction in the attached A6 diagram and its comparison table; it does not assert that this four-line configuration occurs in the released Lean construction or satisfies its additional hypotheses.

```js
const F=Array.from({length:9},(_,i)=>[i%3,Math.floor(i/3)]);
const mod=x=>(x%3+3)%3, enc=(a,b)=>mod(a)+3*mod(b);
const add=(x,y)=>enc(F[x][0]+F[y][0],F[x][1]+F[y][1]);
const neg=x=>enc(-F[x][0],-F[x][1]);
const mul=(x,y)=>enc(F[x][0]*F[y][0]-F[x][1]*F[y][1],F[x][0]*F[y][1]+F[x][1]*F[y][0]);
const det=(a,b,c,d)=>add(mul(a,d),neg(mul(b,c)));
const lines=[[1,0],[0,1],[1,1],[1,3]];
const sig=x=>mul(mul(x,x),x), twists=lines.map(v=>v.map(sig));
let pgl=0,firstThree=0,allFour=0;
for(let n=0;n<9**4;n++){
 const w=Array.from({length:4},(_,j)=>Math.floor(n/9**j)%9);
 if(w.find(x=>x)!==1||!det(...w))continue;
 const [a,b,c,d]=w;pgl++;
 const ok=lines.map(([x,y],i)=>{
  const u=add(mul(a,x),mul(b,y)),v=add(mul(c,x),mul(d,y));
  const [X,Y]=twists[i];return det(u,v,X,Y)===0;
 });
 if(ok.slice(0,3).every(Boolean))firstThree++;
 if(ok.every(Boolean))allFour++;
}
if(pgl!==720||firstThree!==1||allFour!==0||sig(3)!==6)throw Error([pgl,firstThree,allFour,sig(3)]);
console.log({pgl,firstThree,allFour});
```

## Archive transfers

- [Weighted basis-safe floor](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-2295-weighted-basis-safe-floor-and-scalar-rank-five-harvest.md) chooses independent marked coordinates before pricing the dependent directions. Here all feasible mass extremes are bases, not just one safe choice.
- [Attachment sample matroids](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-4275-opposite-parity-attachment-observers-and-confluent-sample-matroids.md) keeps the label information at an observed collision rather than using generic rank as a stand-in. Here the exposed two-basis edge isolates one specific contrast.
- [Gaussian arrow covariance](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/05-knowledge/results/dickman_correlated_gaussian_arrow_clock_maxcut_20261210.md) projects out a common height direction, but it observes a different statistical task, so one cannot import its projected precision matrix. In this height law the invisible directions are fixed by the column matroid and the cross-component correlations are unobservable.

The conditional laws identify a particular contrast covariance. They neither supply Frobenius transport of all marked flags nor identify a comparison across primes in the original Lean source.

## Released source boundary and concurrent work

In [released M17294](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M17294.lean#L19-L30), `w104239` joins column images and `w445076` integrates the shifted rank with the row-cardinality baseline. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/Auxiliary/G/GaussianFiltrationModelAxioms.lean#L28-L38) gives those operations names. The released definition fixes integer column coefficients cast into the coefficient field, so our matroid must be formed in the field actually used.

In [released M32461](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M32461.lean#L55-L65), `red` is a monotone map of actual subobjects; `w884336` preserves ranks, `w391139` matches admissible cuts, and `w738573` compares a reduced integer-matrix image with the image of the reduction by one-sided inclusion and a local relative bound. None of these three fields is itself an isomorphism of the marked diagram with its Frobenius twist. The four-line test shows why replacing those actual subobject comparisons by rank tests cannot be sufficient in general. It does not contradict those stronger source fields or exclude other transport elsewhere in the release.

[Erdős's parallel equality proof](https://github.com/eliottcassidy2000/translations/blob/dee9c52545c6befc89f14da42faba0685d35dc72/sources/ulam-height-laws-lean-and-exact-equality.md) maps the two scalar laws into Lean. [Weil's universal rank-one probes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69175b4c9e4e3389d63d136b8d37e5387dee2a37/notes/weil-ulam-height-contrast-covariance-and-marked-cuts.md) can vary the column system to recover all contrasts. The result above instead keeps **one prescribed column system and fixed base flags**, and determines exactly which covariance it sees. [Hardy's rational four-line example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ae1bb64599fd5cd10156b3cf9a4c3efc7570817/sources/ulam-height-shadow-four-line-cross-ratio-smith-length.md) has a different lost mark, recovered by prime-power lengths rather than by the height.

[Lagrange's independent F₉ example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/677dc07cf235194d21734a06cd8ce29e1e477de2/research/ulam-height-gaussian-hessian-matroid-and-marked-frobenius.md) gives the same four marked lines and links the lost cross-ratio to a frieze coordinate. Its labeled subset-rank recovery concerns the matroid of columns, whereas the exposed-edge calculation above recovers the contrast covariance even with that matroid and all base flags fixed.
