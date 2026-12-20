# The typical radial repair count and enumerator have exact limits

[Fermat's finite orbit polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e8d36e3bbc1a9fa5616ea42f63ad931d295725d/research/fermat-project11-radial-repair-enumerator.md) distinguishes equal-distance radial inputs by nearest-repair counts. Here both quantities concentrate simultaneously at every sufficiently large odd extension degree, for a uniformly random admissible radial input. Write q=2^m and let m→∞ through odd integers. Inputs are pinned, Frobenius invariant, radial and of full one-hot register degree ≤q−1. Repairs are pinned, Frobenius compatible and equivariant for both unit translations, without a degree condition.

If D is the nearest edit distance and N is the number of nearest repairs, then in probability
     
    D/q² → 15/32,       (m/q²) log₂ N → 21/256.

More generally, let G(z) count repairs by their total edit distance. For any fixed real t,

    (m/q²) log G(exp(t/m))  →  (1/1024) Σ_j w_j log F_j(t),

where the five rows are
     
    occupancy     w_j     F_j(t)
    4               4     1+3 exp(4t)
    31             48     exp(t)+exp(3t)+2 exp(4t)
    22             36     2 exp(2t)+2 exp(4t)
    211           144     exp(2t)+2 exp(3t)+exp(4t)
    1111           24     4 exp(3t)

These are typical-input assertions, not optimal-distance estimates or a claim about how many distinct outputs occur across inputs.

## Square occupancy concentration

First color all nonbinary projective Frobenius orbits independently uniformly among the four labels. The fixed directions are pinned. The event giving the degree parities has probability bounded below by 4^−4: condition on all but four projective orbits, and use their odd lengths to fix any even-weight parity discrepancy with four assignments. Conditioning on that event gives exactly the uniform admissible input distribution.

As in the [all-odd radial repair bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md), only O(mq) squares meet fixed directions or have two points in the same projective Frobenius orbit. Every other square gets four independent uniform corrected labels. Their occupancy type probabilities are exactly w_j/256 by multinomial counting.

For any occupancy type, the indicator at one square is independent of the indicator of every square whose projective orbits are disjoint from its own. A projective orbit contains at most m lines, so it touches at most mq squares. Each square shares random colors with O(mq) others. Among q²/4 squares the variance of any empirical type fraction is therefore O(m/q). The contribution from nonclean squares is O(m/q) in the mean. Chebyshev yields convergence to w_j/256, simultaneously for all five types, and the positive lower bound for the parity event preserves that convergence after conditioning.

## From squares to Frobenius orbits

All but O(m q^(2/3)) squares lie in full-length orbits. In fact, if a square is fixed as a set by Frobenius^d for a proper divisor d of odd m, the action on that square is a translation by a binary element. Odd order forces it to fix every point, so the square lies in the F_(2^d) subgrid; summing over proper divisors uses d≤m/3. Thus each occupancy type occupies (w_j/256+o_P(1))q²/(4m) full-length square orbits. Short orbits contribute o(q²/m) to the number of factors and, at z=exp(t/m), at most a bounded logarithm per factor. The pinned square is harmless. The product formula gives the full logarithmic limit.

At a representative square, the nearest distance costs 0,1,2,2,3 respectively, counted once per square for total edit distance. The corresponding mean is 15/8. The nearest count contributes binary logarithms 0,0,1,0,2 (equivalently leading coefficients 1,1,2,1,4), counted once per square orbit. Their mean exponent is 21/64. Multiplying these means by the number of squares or full-length square orbits yields the two stated limits. The finite model is separate from integral descent.
