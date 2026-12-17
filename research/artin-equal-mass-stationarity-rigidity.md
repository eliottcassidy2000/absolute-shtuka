# When is the equal-mass Artin mesh exactly stationary?

[The adaptive variance calculation](https://github.com/eliottcassidy2000/math/blob/c47d39a43e9f366162b5552307e271705d2979a4/research/artin-scalar-adaptive-mesh-sharp-endpoint-and-variance-cost.md) shows that retuning saves at third order unless the log-slope is constant. Here is a finite-mesh rigidity test. It also rules out the zero-variance case for every envelope in the [Artin source audit](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md) on any interval of positive length.

For positive C⁴ f, write s=∫√f, g=dx/ds, a=(log g)′, and h=S/R. Let C(s,d) be one cell’s cost in these coordinates. The derivative of the total cost at an interior equal-mass cut s, moving that cut alone, is uniformly

    C_d(s−h,h) + C_s(s,h) − C_d(s,h) = −2a′(s)h³ + O(h⁴).

Indeed C=(∫₀ᵈ g(s+t)dt/g(s))² = d²+a(s)d³+b(s)d⁴+O(d⁵), with b=a′/3+7a²/12. Taylor expansion of the exact derivatives gives C_d=2d+3ad²+4bd³+O(d⁴), C_s=a′d³+O(d⁴). Thus any open interval on which a′ has a nonzero sign contains an improving single-cut move for every sufficiently fine mesh. In particular, if equal mass is stationary for arbitrarily large R, then a is constant.

Conversely, for constant a the cell cost depends only on d and equals ((exp(ad)−1)/a)², with d² as the a=0 limit. For nonincreasing f we have a≥0, so this function is strictly convex, and equal mass is the unique global minimizer for every R by Jensen. In x-coordinates, the condition is exactly that 1/√f be affine, since its x-derivative is a. This class includes a constant f.

For the actual Artin f, analyticity extends any hypothetical affine identity for 1/√f from a nontrivial interval to x≥0. If A>0, its rational tail f(x)∼Au²/(2x) contradicts that identity. If A=0, then f(x)=Du²/(x+u)² plus a strictly positive exponential term. A reciprocal square of an affine function would have its factor and shift fixed to Du² and u by matching the first two inverse-power coefficients at infinity. It then cannot contain the exponential term. Hence a is nonconstant, the variance saving is strictly positive for every set of allowed outer parameters and every X>0, and sufficiently fine equal-mass meshes always admit a single-cut improvement.

This is a scalar statement; it supplies no replacement arithmetic binning.

Archive analogues from [the preceding note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba3bc89cf40f29a79f1762220a2cdb65bf7d226a/research/artin-adaptive-bin-optimal-endpoint-correction.md): the obstruction is local like a failing Mondrian congruence check, survives straightening like a Gilbreath seam, and needs its realization proviso like a Collatz terminal carry. Here the local test is the signed first variation, rather than the nonnegative global variance.
