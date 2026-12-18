# A continuous four-port clock beats the three-tick Nyquist threshold

The [all-cut grid result](https://github.com/eliottcassidy2000/math/blob/307d23d49c5e7ba9da21fa409b9eae15a97da47f/research/artin-all-cut-nyquist-grid-threshold-and-one-tick-deficit.md) needs three ticks for four ports. At the same frequency, but allowing arbitrary real input times, the shortest phase horizon T satisfies

    9.1741222984… ≤ T ≤ 47/5 = 9.4 < 3π.

This concerns vanishing of every proper, nonempty subset phase expectation. It is a strict grid/continuous distinction for the coarse Nyquist mesh. It does not determine the exact unrestricted optimum.

## Lower bound: the ordinary fourfold product, not a squared modulus

At a state let a₁+⋯+a₄=T with all a_i≥0. Expand the product of (exp(ia_i)−1). Under exact cut cancellation, all proper terms vanish, so its expectation is 1+exp(iT). Factoring each term at its half angle gives

    E[∏ sin(a_i/2)] = cos(T/2)/8.

By the [singleton lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0592e8177040372995a438586f06f5e5e7cfa70/sources/artin-finite-character-port-budget.md), T≥2π. Write T=2π+η, 0≤η≤π. The right side is −cos(η/2)/8. A negative product requires one coordinate greater than 2π; subtract 2π from that coordinate. The four nonnegative remainders sum to η, and the absolute value of the product is bounded by sin(η/8)^4 by concavity of log sin (zero factors are allowed by continuity). Consequently cos(η/2)≤8 sin(η/8)^4. The decreasing and increasing sides cross once in [0,π], at η≈2.8909369913.

## Strict upper certificate

At T=47/5 use four permutation orbits whose types, in units T/45, are

    (0,2,17,26), (0,5,19,21), (2,2,7,34), (0,13,15,17).

Within each orbit use uniform permutation. For a type a let its feature row be

    [1, Σ cos(a_i), Σ sin(a_i), Σ_(j=2,3,4) cos(a₁+a_j−T/2)].

The last feature is three times the rotated pair moment: complementary pairs have conjugate rotated phases. Triple moments follow from the singleton moments by complementation. Thus solving the transposed feature system with target (1,0,0,0) solves all cuts exactly. The determinant is in (−.1043041, −.1043038); the four row-replacement determinants for the target are in (−.0167829,−.0167825), (−.0297301,−.0297296), (−.0141284,−.0141279), (−.0436635,−.0436630). All weights are strictly positive by Cramer's rule (roughly .16090, .28503, .13545, .41862).

For exact replay of the sign intervals, arguments have denominator 450: for each listed type take x_i=94 times its integer label, and the pair argument is (x₁+x_j−2115)/450. Evaluate the degree-64 Taylor series for sine and cosine, truncating each rational term toward zero in units 10^(−24). Every argument has magnitude under 10; the remainder is ≤10^65/65!<10^(−24). Thus each trig entry is enclosed to within 34 units, each sum entry within 136 units. Form the determinants with 10^(−24) unit integers, then truncate the result in units 10^(−9). The five results are −104303979, −16782712, −29729848, −14128143, −43663274. With matrix entries bounded by four, the propagated determinant error is <10^(−16) by the permutation expansion, giving the displayed sign intervals. Exact weights are defined by the actual trigonometric determinants, not by rounded decimals.

The tetrahedron's six pair cuts alone do not imply either bound: the lower certificate uses the fourfold product with all proper subsets active. This is an exact positive readout, not an arithmetic zero-location result.
