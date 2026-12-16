# A short Frobenius rank ledger can price repair approximately: the exact minimax law

The [Catalan arity obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/fbf184aba0e9ee5f484363e765c58f776cb373a0/concepts/guarded-computation/frobenius-rank-arity-catalan-obstruction.md) determines how many labels may be necessary for an *exact* coordinate-split repair cost. Approximation has a much smaller arity budget. Here the sharp uncertainty is a one-variable discrete polynomial approximation problem, even if every measured meet is labeled and the join data are supplied for free.

## Exact minimax reduction

Fix orbit degree m and arity b. Normalize the cost by ambient rank N, and write p_w for the fraction of coordinate axes whose support contains exactly w charts. The price is the expectation of
     
    g(w/m)=min(w/m,1−w/m).

The mean of the labeled j-fold meet ranks, divided by N, is E[binom(w,j)]/binom(m,j). Therefore every polynomial of degree ≤b in w/m has a recoverable expectation. Let E_b(m) be the best uniform approximation error to g on the grid {0,1/m,...,1} by such polynomials.

**The exact worst normalized price ambiguity, over arbitrarily large ambient ranks, is 2E_b(m).** Consequently the optimal absolute error of an estimate from the whole ledger is E_b(m).

For the upper bound, evaluate the best polynomial through the recovered expectations. For sharpness, finite-dimensional duality for the sup norm gives a signed vector ν on the grid, annihilating all degree-≤b polynomials, with total variation 1 and dot product E_b(m) against g. Its positive and negative parts have equal mass 1/2 (the constant polynomial is annihilated). Doubling them gives two probability distributions with matching moments and price gap 2E_b(m). Everything is rational on this finite grid, so choose an extremal rational solution. Realize each distribution by giving equal multiplicity to every support of each size, after multiplying by a common denominator. Their *labeled* meet ranks still match: the rank for a particular j-subset depends only on j and on E[binom(w,j)]. Joins also match by inclusion-exclusion. The coordinate banks are invariant under cyclic shift of the charts, and the orbit realization by a conjugate/Vandermonde basis applies. If exact orbit degree m rather than a divisor is required, append an identical full-period marker block to both banks and scale the original banks; the ratio tends to the sharp bound. Thus asymmetry in the probes cannot improve the worst full-ledger uncertainty.

Complementing the grid and averaging the approximating polynomial shows that the best polynomial may be taken symmetric around 1/2. In particular arities 2d and 2d+1 have **the same** worst price ambiguity for every m, even away from the exact arity cutoff.

## Closed low-arity answer

For arities 2 and 3 put u=|2w/m−1|, and let a=0 for even m, a=1/m for odd m. The possible u values are a,a+2/m,...,1. Symmetrize the candidate banks; their first moments coincide automatically, and the only nonconstant relevant moment is v=E[u²]. The least possible E[u] is the chord from the endpoints of the graph u=sqrt(v), namely (v+a)/(1+a). The greatest is the polygon through the grid vertices (u²,u), using the two consecutive vertices bracketing v. Both are attained by two-point distributions.

Their gap is piecewise linear in v, so its maximum occurs at a vertex. Since g=(1−u)/2, the **exact price gap** at arity two or three is

    max_(u on the grid) [(u−a)(1−u)/(2(1+a))].

The maximizing u is a grid point nearest (1+a)/2. For m divisible by four the value is exactly 1/8: one bank has u=1/2 always, and the other puts mass 3/4 at u=0 and 1/4 at u=1. Splitting complementary supports symmetrically gives identical every labeled pair and triple meet/join rank. Their prices are 1/4 and 3/8, respectively. The optimal error of any point estimate from their shared ledger is therefore at least 1/16.

## Uniform approximation at any arity

For x=2w/m−1, the even Chebyshev series of |x| is

    2/π + (4/π) Σ_(j≥1) (−1)^(j+1) T_(2j)(x)/(4j²−1).

This follows by integrating the cosine coefficients of |cos θ|, and converges uniformly by absolute summability. Truncate at d=floor(b/2); telescoping the tail gives sup error at most 2/[π(2d+1)] for |x|, hence at most 1/[π(2d+1)] for g. Thus arity O(1/ε) estimates normalized repair cost to ε, independent of orbit degree. This is an upper bound on **arity**, not on the number of individual probes needed to form the moments. It does not construct an attaining repair, apply to arbitrary nonsplit charts, or glue between primes.
