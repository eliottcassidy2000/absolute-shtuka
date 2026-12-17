# The sharp tangent window also determines how many starts each offset has

Extend [the exact decreasing-step offset mass](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca0b2cf43b6acbf4795811781fd78ab7bcebe3b/sources/project03-tangent-offset-sharp-measure-constant.md). Use its setup: n h(n)→τ>0; along primitive signed decreasing steps d let e=||dα||, c=de→0, and L=floor(a/√c) with 0<a<2√τ. Sample an offset uniformly conditional on at least one length-L run. Let K_d be the number of starting indices giving such a run in the fixed tail.

Put T=2√τ−a and M=τ/a if a<√τ, or M=T otherwise. Then √c K_d converges in distribution to λ(Y), where Y is uniform on (0,M) and
```
λ(y)=y                                           if 0<y<T,
λ(y)=y−a−sqrt((y+a)^2−4τ)                         if T<y<M.
```
The second branch exists only if a<√τ. In particular the scaled number of starts is uniform on (0,M) in the longer-run regime a≥√τ. At shorter lengths the start set can split into two disjoint intervals, and as y crosses T its scaled size jumps down by a. The old offset measure answers only whether this set is empty.

## Proof on the residue chart

Use the signed local Y-coordinate of the cited source in residue r mod d, based at (r+(L−1)d)α and in units √c/d. For a start n=r+kd put x=n√c/d. The exact constraint, away from errors tending uniformly to zero on compact x-intervals bounded away from zero, is
```
x < Y < H(x),     H(x)=min_(x≤w≤x+a) (τ/w+w−a).
```
Indeed the offset bounds are those of the original comparison interval with k√c=x−r√c/d. The vanishing r√c/d term is uniform in r. Discretizing the comparisons replaces w by spacing √c, and n h(n)→τ is uniform once the comparison indices are large. Accepted starts have x=O(1) by the first-to-last comparison. The x∈[0,η] slice contributes at most η+O(√c) to √c K_d, so it may be discarded and restored by η↓0, regardless of what the first finite inputs do.

For almost every y∈(0,M), the section boundaries H(x)=y or x=y occupy only finitely many points on x>0. The one exception is the plateau height T. The discrete count times √c therefore converges, uniformly in residue r for each such y, to the length of the section. To see the limiting law after conditioning, the residue arcs are disjoint (their centers lie within o(1/d) of a common primitive d-grid). Each can be sandwiched between scaled intervals with endpoints tending to 0 and M, and contains any fixed inner interval for all large d, by the lower comparison using k=1. Uniform Lebesgue measure on all successful arcs, in their local Y-coordinates, therefore tends to the uniform law on (0,M). The same bounded-grid argument with a bounded continuous test function gives the claimed distribution.

## Computing the section

For y<T the global minimum of τ/w+w implies H(x)>y for every 0<x<y. If a<√τ and T<y<M, let w_-<w_+ be the positive roots of w²−(y+a)w+τ=0. The interval [x,x+a] is allowed if it misses [w_-,w_+], so the two allowed components are
```
(0,w_-−a)    and    (w_+,y).
```
Both are nonempty: a<w_- and w_+<y follow from y<τ/a and a<√τ<y. Adding their lengths gives the stated expression. The at-threshold plateau of x-values has length a, explaining the jump. For τ=1 and a=1/2 it occurs at y=3/2, where the left and right limits are 3/2 and 1.

The [atlas index](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md) suggests retaining witnesses after a boundary test. Three archival draws: the [March coset tower](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36) keeps the marked local chart; [July two-interval speed experiments](https://github.com/eliottcassidy2000/math/commit/5c403b09b10ac34a4d334fc12b1a5d58f377623b) suggest counting separate surviving components; the [September additive coarea audit](https://github.com/eliottcassidy2000/math/commit/910dad3281880a9ec940d28a24fb784892b66c76) suggests measuring fiber size rather than merely projecting it. This is a conditional-on-success distribution for the scaled tangent model, not a classification of the particular Lean rotation or a shtuka descent claim.
