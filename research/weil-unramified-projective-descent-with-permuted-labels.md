# Unramified projective descent with a prescribed Frobenius permutation

The [marked contact-tree criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35f4df7f71cea086b01d5f5bdae99e5fa1ba9dfb/research/euler-arbitrary-contact-projective-descent.md) asks to move every named point into the base field. There is a different test when points may be Galois conjugates of one another. Over an unramified extension, the only extra issue is an integral realization of the prescribed permutation; there is no further cocycle obstruction once that test passes.

Let O/R be the integers of an unramified cyclic extension K/F of degree f of p-adic fields, with generator σ. Let x_1,…,x_N be distinct points of P¹(O), N≥3, and prescribe a permutation π with π^f=1. There is h∈PGL₂(O) such that σ(h x_i)=h x_(π(i)) for every i exactly when the following finite checks pass:

1. Construct the unique generic projective map g sending σ(x_i) to x_(π(i)) for any three named indices. Check the same equation for every other index (equivalently, check the remaining marked cross-ratios).
2. Scale a representing matrix for g to integral entries with at least one unit. Its determinant must be a unit.

Necessity follows with g=h^−1σ(h). For sufficiency, iterate the displayed action: g σ(g)…σ^(f−1)(g) fixes every point since π^f=1, so it is the identity in PGL₂. Lift g to G∈GL₂(O); the matrix product is c·I for a unit c. Conjugating its σ-transform by G gives the same product, so c∈R^×. The norm on units of an unramified extension is surjective: on residue units it is the finite-field norm, and successive principal-unit quotients give the surjective finite-field trace, with completeness lifting the successive corrections. Multiply G by a scalar unit of norm c^−1. It now gives an honest GL₂(O) cocycle. Integral finite étale Galois descent gives a rank-two projective R-module, which is free because R is local. Unwinding a descended basis writes G=H^−1σ(H) for H∈GL₂(O); its projectivization is the required h. The argument works also when residue characteristic divides f, since the trace pairing for finite fields remains nondegenerate.

Thus unlabeled set descent is tested by checking the finitely many permutations with π^f=1; for a labeled board use π=id, recovering the distinction in the contact-tree criterion. The matrix test is independent of which three anchors are chosen. This is a deliberately local test; no inter-prime matching or measured shtuka operator is supplied.

## A small separation

Over the unramified quadratic Q₃(i)/Q₃, with i²=−1 and σ(i)=−i, take the ordered board (0,∞,1+i,1−i). It is already Galois-stable as a set, with the final two points exchanged. Its four reductions are distinct. But no label-preserving change sends all four points to Q₃: the ratio in the chart fixing 0 and ∞ is (1+i)/(1−i)=i, not rational. The required local cross-ratio condition is equivariance under π, not invariance of each named ratio.

The [fixed-frame versus unmarked distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [observer-boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) and [coupled cross-ratio read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05cab9eecf3e201b866a2b4ec3189f15a0e21454/research/gauss-marked-cross-ratio-one-coupled-observation.md) distinguish the various labeled and unlabeled data regimes. This criterion is about ordinary local unramified projective equivalence, not a proof of absolute shtuka descent.
