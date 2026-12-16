# Frobenius repair from generalized rank weights, and a sharp pair-ledger alias

This extends the [cubic Frobenius triangle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bf1d31d5f75f2c1d2ef686f43c2fb6ffbb55f7/notes/cubic-frobenius-rank-repair-triangle.md) and the [rank quantile filtration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35f99ddb3735b440c4f8df2a7b3458c1d918047d/notes/frobenius-rank-quantiles-and-filtered-descent.md). It concerns ordinary finite-dimensional charts over a finite cyclic coefficient extension, not a cross-prime shtuka or height theorem.

## Exact nearest chart via a rank-weight spectrum

Let K/F be a finite field extension of degree m, σ its generator, and X⊂K^n a K-subspace of rank r. Write V* for the sum of all Frobenius conjugates of a subspace V. This is its smallest invariant enlargement. Invariant subspaces descend to F: the uniquely normalized reduced row-echelon basis is fixed by σ and thus has entries in F. Define

    d_j = min{dim_K V*: V⊂X, dim_K V=j},    d_0=0.

This is the Galois-closure definition of generalized rank weights; see [Jurrius–Pellikaan](https://arxiv.org/abs/1506.02865). For rank distance d(X,W)=dim X+dim W−2 dim(X∩W), the exact repair distance to descent is

    r + min_(0≤j≤r) (d_j−2j).

More generally, for θ>0 the weighted objective θ dim W−dim(X∩W) on invariant W has minimum min_j(θ d_j−j). **All** minimizers are precisely the hulls V* attaining d_j at a minimizing j. Indeed any invariant W contains (X∩W)* and the latter has exactly the same intersection with X as W: it contains X∩W and is itself contained in W. Shrinking to that hull decreases cost unless W was already the hull. Conversely for V attaining d_j, its hull has cost at most θd_j−j; it cannot have an intersection of rank greater than j if j attains the minimum, because that would improve the global lower bound. Thus the weight spectrum gives the exact price and exposed ranks; a weight-attaining V is the constructive marked datum. For a tie across several ranks, the greatest invariant minimizer has the largest tied j and the least has the smallest. Indeed the minimizers are closed under sum and intersection by the modular dimension identity and supermodularity of W↦dim(X∩W).

The usual mean-orbit rank quantile restricts to this same functional on invariant W (every intersection in the orbit has the same dimension there). Since minimizers of the mean objective are also lattice-closed, their greatest and least are invariant, so the rank-weight formula gives its extreme ranks too. In particular the upper concave hull of (d_j,j) determines the exposed thresholds; the actual hulls are still needed to build the flag.

## The full pair-rank ledger can miss the price, not just the optimizer

Let m≥4, 2≤s≤m/2. Index a coordinate basis by the s-element subsets of Z/m, with σ translating that index set. This is realized over F_(p^m): for an index orbit of length b dividing m, choose a degree-b element α of the subfield F_(p^b); the b vectors (1,α_i,…,α_i^(b−1)), α_i=α^(p^i), are a basis of a b-dimensional block by Vandermonde and are cyclically permuted. Use one block for each orbit. Let X_i be spanned by the coordinates whose index set contains i. Then every chart has rank r and every two distinct charts have meet rank ℓ, where

    r=C(m−1,s−1),   ℓ=C(m−2,s−2).

For any W, take its echelon pivots P after ordering this coordinate basis. Then dim(W∩X_i) is at most the number of its pivots in the support of X_i: each leading coordinate of a vector in the intersection is a pivot of W. Each coordinate is counted in exactly s views. Thus

    Σ_i d(X_i,W) ≥ m r + (m−2s) dim W.

Zero attains the minimum, so the nearest invariant repair has distance r (and is uniquely zero when 2s<m).

Compare the Frobenius orbit of a common fixed ℓ-plane plus one of m cyclically permuted disjoint (r−ℓ)-planes. Its single-chart and **all labeled pair** ranks are identical: meet ℓ, join 2r−ℓ. Pad with fixed zero coordinates to use the same total ambient dimension. But its nearest repair has distance r−ℓ, attained at the common fixed plane and bounded below by half the common pair distance. At m=5,s=2 the identical ledger gives distances **4 versus 3**. At m=7,s=3 it gives **15 versus 10**. In either case direct sums amplify the gap without changing which ledgers agree.

For **even** m take s=m/2. This ambiguity is *maximal in ratio* among orbits of that length with an equidistant pair ledger. Indeed if the common pair metric distance is δ, every invariant W is equidistant from the charts, hence δ/2 is a lower bound. The mean distance at any chart is (m−1)δ/m, an upper bound because the greatest mean-orbit minimizer is invariant. The two models just given attain both endpoints for the very same δ, with ratio 2(m−1)/m. No more accurate pair-rank oracle can distinguish them; a higher incidence invariant such as the rank-weight spectrum can.

Archive draws: [AMM 12592's conditional extractor](https://github.com/eliottcassidy2000/math/blob/acd945edaef6e8f14c9ac024424ae4645494ae3a/05-knowledge/results/collatz_procgen_20260922_synthesis.md) suggests attaching a witness to a count instead of promising reconstruction from the scalar; [the orthogonal F41 source audit](https://github.com/eliottcassidy2000/math/blob/acd945edaef6e8f14c9ac024424ae4645494ae3a/07-reflections/jc-level-two-three-coordinate-primitivity-independent-audit-codex-20260816.md) suggests constructing two joint configurations with comparable local views; [necklace prime-layer cuts](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) remind us that orbit lengths must be respected during actual descent, here by realizing each coordinate orbit over its own subfield.
