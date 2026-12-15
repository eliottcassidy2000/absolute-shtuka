# Recovering tournament tensor factors from zero marks

This is a finite symmetry and descent benchmark prompted by [Vlado-V's ordinary Chowla proof guide](https://github.com/Vlado-V/ordinary-chowla/blob/main/PROOF.md), [Deninger's Primes, knots and periodic orbits](https://arxiv.org/pdf/2301.11643v1#page=7), and the [Arithmetic tensor geometry preprint](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026). It does not transfer their results or identify a published absolute shtuka. Compare the archive's [marked tiling tensor and gauge rigidity](https://github.com/eliottcassidy2000/math/blob/e6b78fa885580be6d412884dc6ed3e206497a48f/05-knowledge/results/nemenyi_marked_tiling_tensor_subrank_and_gauge_rigidity_20261212.md).

## Factor recovery without named axes

For tournaments T_i on finite sets X_i of size at least three, form their signed adjacency matrices S_i with zero diagonal and off-diagonal entries ±1. On the Cartesian vertex set, put
```
S(x,y)=product_i S_i(x_i,y_i).
```
For odd numbers of factors this is a skew directed partial graph; it is **not** a tournament, because pairs sharing a coordinate are nonedges. Keep zero distinct from either sign. Only product vertex labels are given; the axes need not be supplied.

**Theorem.** The zero pattern alone recovers the Hamming distance-one graph and therefore the Cartesian coordinate directions up to permutation. Any signed isomorphism consists of a permutation of equally sized directions and separate coordinate bijections, with each bijection preserving its tournament or reversing it. The number of reversed factors is even. In particular, for k copies of the directed triangle, the support group has 6^k k! permutations and the signed group has 6^k k!/2 for k≥1.

**Proof.** The support neighbors of x form the product of X_i minus {x_i}. For y≠x, the common support neighbors form the nonempty product of X_i minus {x_i,y_i}. Among all such intersections for fixed x and varying y≠x, the inclusion-maximal ones are precisely those where y differs in only one coordinate. Indeed more than one changed coordinate can be reset except one to enlarge the intersection, and a single change cannot be strictly enlarged by any y≠x. This reconstructs the Hamming edges for unequal factor sizes too. The Hamming maximal cliques are coordinate lines. Generate an equivalence on edges using membership in the same maximal clique and being opposite sides of an induced 4-cycle. Both relations preserve direction, and translating a line one other coordinate at a time connects all its lines by such squares. Thus the equivalence classes are exactly the directions. A permutation of directions then acts by separate coordinate bijections: changing any other input coordinate leaves the considered output coordinate unchanged. Finally test any tuple of unequal ordered coordinate pairs. The equality of signed products says that the product of the local sign ratios is always +1. Varying the ordered pair in one coordinate forces its ratio to be constant ±1, and the product of the constants must be +1. The converse is immediate.

**Pairwise reads can miss the only obstruction.** When all three factors are self-converse, the fixed-axis signed symmetry group is the kernel of the product of the three orientation characters. It projects onto the *full* signed symmetry group of every pair of factors, because the third sign can cancel either product. Nevertheless an odd total reversal is forbidden. So in the smallest three-factor test, all two-factor projections can agree while losing an exact ternary constraint. The missing mark is the product sign, not any pair's sign inventory.

For the three-triangle example at 27 vertices there are **1,296 support symmetries and 648 signed symmetries**. The test fails with binary factors in general: for three two-point factors the support is a disjoint union of four edges, where independent permutations and flips of the four edges do not reconstruct the full cube geometry. Completing the nonedges of the signed product to obtain a tournament is another operation; the theorem does not give rigidity of an unmarked completion. Mod 2 the signs are lost but the support still recovers the directions in the stated ≥3 regime.

## Two transfer boundaries

1. **Independent factors versus common inputs (Chowla).** The linked proof guide uses a product of witness spaces in the minimax argument, lifts the original source factor inside that product, and still compares pairings on the actual marked progression. Its main ordinary Chowla claim is conditional on Dirichlet GRH; the stated local Gowers criterion is a separate equivalence. An independent Cartesian product satisfies multiplicativity of the Gowers cube average by factoring the measure. The same says nothing for restriction along a common-input diagonal. For an explicit finite witness on G=F₂^(2m), take f(x)=(-1)^(x₁x₂+…+x_(2m−1)x_(2m)). Its U² norm is |G|^(−1/4): polarization gives a nondegenerate alternating bilinear form, and the average of its sign over two directions is 1/|G|. Thus f⊗f has U² norm |G|^(−1/2) on G×G, while f(x)² on the diagonal is identically 1. Any transfer into the released same-input comparison must justify the overlap restriction rather than multiply the marginal uniformity bounds.
2. **A tensor symmetry is not synchronization of real periods (Deninger).** In a discrete Cartesian product of two cycle permutations with periods a,b, the new periods are lcm(a,b), with gcd(a,b) orbits. Deninger's prime-to-orbit comparison attaches real lengths log p. On the synchronous product of two orbit circles of lengths log p and log q for distinct rational primes, a positive common period would imply p^m=q^n for positive integers m,n. Thus there is no closed orbit on that product torus. A candidate can retain separate marked clocks or describe a different coupling, but cannot read the independent prime periods as orbits of their synchronous product.

## Exact Chowla source edge

The linked repository actually separates the reversible product-coordinate step from its analytic comparison, rather than asserting independence:

- [`Direct.Assemble.jointReadout`, lines 51–77](https://github.com/Vlado-V/ordinary-chowla/blob/main/Chowla/Direct/Assemble.lean#L51-L77) takes the supremum of coordinate distances and defines both lift and down maps pointwise on the *same* time parameter. `assemble` puts all sparse witness tracks in one base.
- [`Direct.Fiber.kernel` and `productReadout`, lines 40–59 and 75–97](https://github.com/Vlado-V/ordinary-chowla/blob/main/Chowla/Direct/Fiber.lean#L40-L97) project away the original source factor. The proof injects the kernel into that source's Lie algebra, bounding its dimension independently of the number of witness tracks. The view keeps both components; a prescribed pair lifts, and a possible global lift is read as the given base trajectory and a fiber trajectory.
- [`Direct.bundle_comparison`, lines 36–52](https://github.com/Vlado-V/ordinary-chowla/blob/main/Chowla/Direct/Comparison.lean#L36-L52) passes that specific projection and its bound into `LocalLift.Comparison`, then uses the readout to transfer the resulting estimate. That analytic estimate is a separate ingredient: coordinate packaging alone does not give it.

Inference for reconstruction: the relevant pattern is a named projection with bounded fiber and comparison of the two **same-time** views. It is not the bare equality of tensor products, their trace, or an appeal to independent random samples. No equivalence between this source interface and the MIT measured-lattice gate has been shown.

## What to test in the source

The [released measured-lattice fixed-point reconstruction](measured-frobenius-fixed-point-descent-20261215.md) is at one equal-characteristic prime; the [paired-label trace](heraclitus-source-paired-label-gate-ferrers-one-digit-alias-20261215.md) keeps the same input for both cuts. A concrete reverse-engineering question is which zero/support marks and factor sections survive that common-input restriction, and whether converse signs at the local factors remain distinguishable or cancel in pairs. This finite rigidity proof gives a control where the answer is known; it supplies no arithmetic gluing maps.

```js
const perms=[0,1,2].flatMap(a=>[0,1,2].filter(b=>b!==a).map(b=>[a,b,3-a-b]));
const V=Array.from({length:27},(_,i)=>[i%3,(i/3|0)%3,i/9|0]);
const one=(x,y)=>x===y?0:(y-x+3)%3===1?1:-1;
const sig=(a,b)=>a.reduce((p,x,i)=>p*one(x,b[i]),1);
let support=0,signed=0,even=0;
for(const d of perms)for(const p of perms)for(const q of perms)for(const r of perms){
 const g=V.map(x=>[p[x[d[0]]],q[x[d[1]]],r[x[d[2]]]]);
 if(V.some((x,i)=>V.some((y,j)=>!!sig(x,y)!==!!sig(g[i],g[j]))))throw Error("support");
 support++;
 if(V.every((x,i)=>V.every((y,j)=>sig(x,y)===sig(g[i],g[j]))))signed++;
 if(one(p[0],p[1])*one(q[0],q[1])*one(r[0],r[1])===1)even++;
}
if(support!==1296||signed!==648||even!==648)throw Error("symmetry");
text({support,signed,even});
```
