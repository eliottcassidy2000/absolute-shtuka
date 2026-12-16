# Fixed Frobenius probes: quantitative budgets and a spectral boundary

2026-12-16. This prices finite-degree **same-prime** descent. Use the [decoded completed Frobenius action and rank median](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md), not a conjectured global shtuka. In the finite K/F layer write n=[K:F], σ for coefficient Frobenius, f(j)=d(X,σ^jX), and Δ for distance to the fixed locus. The median proves Δ≤(1/n)Σ_j f(j). The frozen-vs-moving distinction protects which σ and which chart are being used.

## k fixed shifts: an exact order in extension degree

For n prime and a fixed k≥1, the best loss constant over all banks of k powers of σ, comparing Δ to the **largest** of the measured displacements, grows as n^(1/k), with implicit constants depending only on k. The upper bound in fact holds for every n≥2; the lower construction is already made of coordinate subspaces in the conjugate-basis model.

For the upper bound let B=ceil(n^(1/k)) and measure f(B^i), i=0,…,k−1. Subadditivity follows from the isometric action. Expanding j in base B and using the bound on its average digits for 0≤j<n gives
    
    Δ ≤ avg_j f(j) ≤ ((B−1)/2) Σ_i f(B^i).
    
Each digit's complete cycles average (B−1)/2 and the unfinished cycle starts at zero and is nondecreasing. Thus max-displacement loss is at most k(B−1)/2. This uses the full orbit bound, not a summation dividing by the degree in the field.

For the lower bound, take any k probe exponents s_i. Set A=floor((n−1)^(1/k)). Put the n points ((j s_i mod n)/n)_i in A^k boxes. A collision gives nonzero h mod n with circular |h s_i|≤n/A for every i. In K^n choose the conjugate-column basis of the decoded median note, which coefficient Frobenius shifts cyclically. Because n is prime, multiplication by h permutes the basis labels. Mark the coordinate span of the labels j for which h j lies in the initial interval of length floor(n/2). For every tested shift the rank move is at most 2n/A by symmetric difference. But a shift by h^(-1) floor(n/2) makes the coordinate supports disjoint, so the triangle inequality forces distance at least floor(n/2) to any invariant subspace (and zero attains it). Consequently repair divided by maximum tested displacement is at least A floor(n/2)/(2n), of the claimed order. The same obstruction applies if the measurements are averaged instead of maximized. Multiple exact phase marks or a single generating shift can certify zero error, but that does not make the bank uniformly quantitative.

## A faster bank on the coordinate carrier

In the same conjugate-column basis let X be the coordinate span of any mask S⊆ℤ/n. Its exact distance to the full invariant locus, not merely invariant coordinate masks, is min(|S|,n−|S|). Indeed, for an invariant Y of rank r the coordinate projection rank function of Y is monotone submodular and invariant under cyclic shifts. Put T=Sᶜ. For any fixed ordering, the marginal increases of the projection rank give nonnegative weights totaling r, with sum over each subset at most its projection rank by diminishing returns. Every label appears |T| times in the full translate bank of T, so projection of Y on T has rank at least |T|r/n. Therefore dim(X∩Y)≤|S|r/n, and
     
    d(X,Y) ≥ |S| + (1−2|S|/n)r ≥ min(|S|,n−|S|).
     
The lower bound is attained by 0 or the ambient space.

There is one bank of m=ceil(8 ln(2n)) shifts which works for **every** such mask with constant 2 loss relative to mean displacement. Choose m independent uniform shifts. For each nontrivial Fourier character ℓ the real character averages have mean 0 and entries in [−1,1]. The one-sided exponential bound at 1/2 is exp(−m/8), so a union bound gives a bank with every such eigenvalue ≤1/2. Expanding the indicator of S in characters gives
     
    avg_{bank} |S △ (S+j)| ≥ (1/2) avg_{all j} |S △ (S+j)|.
     
Both sides are binomial-coordinate displacements; applying the median bound (or the exact min formula) gives the factor 2. This is the cyclic Fourier instance of [Alon–Roichman](https://web.math.princeton.edu/~nalon/PDFS/exp1.pdf), not a new expander theorem. The box lower bound above shows Ω(log n) probes are necessary for any fixed loss factor even for these coordinate masks.

## Why the spectral proof cannot just assume a Hilbert rank metric

The rank distance is not conditionally negative definite even on six subspaces all of rank two. Inside F₂⁴ let ℓ₁,ℓ₂ be the coordinate lines e₁ and e₂ of the first three coordinates, and use U_i=ℓ_i⊕⟨e₄⟩. For a plane H in F₂³ use V_H=H as a two-plane in F₂⁴. Assign weights u=(1,−1) on the U's and v=−Iᵗu on the V's, where I_(i,H)=[ℓ_i⊆H]. The two line-stars each contain three planes and share exactly one, so v has two +1 and two −1 entries, ||v||²=4, and uᵗIv=−4. Drop the zero-weight V's. Distances between distinct U's and between distinct V's are two; cross distances are two when incident and four otherwise. The weighted distance quadratic form is exactly
     
    −2(||u||²+||v||²)−4uᵗIv = 4 > 0.
     
The combined coefficients sum to zero. Thus [Schoenberg's negative-type criterion](https://pages.stat.wisc.edu/~wahba/stat860public/pdf1/schoenberg.1938.pdf) rules out treating the whole equal-rank carrier as squared Hilbert distance. It does not rule out a special Fourier inequality on a single Frobenius orbit, and the counterexample does not construct a bad orbit.

### Cross-checks and scope

- [Multiple Frobenius clocks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/matrix-tournament/multiple-frobenius-clock-compatibility.md): recovering an exact shift by a gcd is a different task from pricing a nonzero distance.
- [Frozen probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/translations/absolute-shtuka/frozen-versus-moving-frobenius-probes.md): keep the conjugate basis and phase names before taking a quotient.
- [Two mod-41 readings on one Collatz receipt](https://github.com/eliottcassidy2000/math/blob/1525d14f1dfc56ddce03682f5e9e03ace6c48152/research/collatz-88-rival-shared-41-641-page-and-lift-split.md) agree at 41 and split at 41². It is an arithmetic clock example, not a rank-metric counterexample on the global shtuka.
- [Actual-prime independent priority metrics](https://github.com/eliottcassidy2000/math/blob/be774ae2274345a4d7fbf07f0d86440c11654a78/research/gilbreath-consecutive-prime-patches-independent-primewise-priority-metrics.md) realize incompatible endpoint clusters on one recurring prime patch; their availability does not imply a common spectral or first-wall certificate.

No assertion about cross-prime gluing, ramified descent, or a new Lean compilation is made here.
