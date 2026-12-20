# Every Boolean quadratic reduces to disjoint pairs without losing the weight cutoff

[Euler's disjoint-support rank formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc7bcbf8c10d1fd69bd7633368bb7e108a6f8dbd/research/witt-disjoint-monomial-all-cutoff-ranks.md) extends to all homogeneous square-free quadratics in a characteristic-two Boolean block, with arbitrary positive variable weights. A weight-preserving-in-the-filtration linear change makes the quadratic a sum of disjoint pair monomials. Thus the disjoint-pair computation gives its rank at every strict cutoff, even when the original supports overlap.

Work in K[x_1,…,x_n]/(x_1²,…,x_n²), characteristic 2, retaining only monomials of weight <N. In a nonzero quadratic choose a lightest variable x incident to any nonzero term, then a lightest neighbor y of x. After scaling a coefficient by a unit write

    Q = c xy + x A + y B + C,

where A,B are linear and C quadratic in the remaining variables. Every variable in A is at least as heavy as y; every variable in B is at least as heavy as x. The triangular substitutions x′=x+B/c and y′=y+A/c therefore preserve the high-weight ideal, as do their inverses. Squares of all linear forms vanish, so this really is an automorphism of the square-zero algebra and of its strict-cutoff quotient. Now Q=c x′y′+C+AB/c. The residual quadratic uses only the remaining variables (diagonal squares vanish), so iterate. Scaling removes the pair coefficients, and all changes remain filtered for the original variable weights. Conjugate multiplication by Q to multiplication by the disjoint pair sum and apply Euler's rank formula.

For example xy+yz+zx=(x+z)(y+z) if z has largest weight, so its filtered ranks are exactly those of xy at all cutoffs. At equal weights this recovers the usual alternating-form normal form, but the lightest-neighbor pivot is what keeps the marked weight cutoff valid.

There is also a direct answer for two higher-degree monomials with a common factor M: multiplication kills every source word meeting supp(M). On the remaining variables it reduces to the disjoint pair of residual monomials at cutoff N−wt(M), because reinserting M raises the output weight by exactly wt(M). If one residual is constant, the residual sum is a unit, and its rank is just the size of that shorter source block. This common-factor reduction does not cover arbitrary overlaps among three or more higher-degree monomials.

This is a local Boolean polynomial-block calculation, not an integral Smith or global Witt descent assertion.
