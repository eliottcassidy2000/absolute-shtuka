# An entropy ceiling on the exact typical radial repair fraction

Let m→∞ along odd degrees, q=2^m, n=2m−2, and choose a pinned admissible radial palette as in [the typical repair enumerator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e61b58fc777d43a339df6dfbedff4f62cc283a5a/research/erdos-project11-typical-radial-repair-entropy.md). Write d_s for the invariant scalar test dimension through Boolean degree s, as in [the entropy endpoint note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f95a283295b9ea6435731708c5eb44b853a375c8/research/heraclitus-project11-typical-degree-entropy-endpoint.md). For fixed z put

    s=floor(n/2 + z sqrt(n)/2).

If Φ(z)>21/128, with high probability the fraction surviving repair degree n−s−1 **cannot** equal 2^(−2d_s). If any nearest repair survives, its fraction is larger than predicted by a factor at least 2^((Φ(z)/2−21/256−o(1)) q²/m). It may instead be zero. In particular this gives a ceiling, not an estimate for the lowest degree of a nearest repair.

If Φ(z)>3/32, the stronger sufficient condition used in the endpoint proof (injective testing on just all-distinct squares) fails with high probability. This is a different obstruction: two-label ties could still rescue full rank where all-distinct squares alone are insufficient.

## Dimension and counting

By the exact invariant degree series, the identity term contributes the binomial cumulative count divided by m. The absolute coefficient sum of a nonidentity clock term of order e≥3 is at most (m+1)² 2^(2m/e): divide the numerator by (1+t)² via its formal power series, majorize the first n+1 coefficients by the absolute ones and sum. Weighted over the clocks this is exponentially smaller than 2^n/m. The binomial central limit theorem gives

    d_s = (Φ(z)+o(1)) q²/(4m).

Let N be the number of pinned invariant nearest repairs. Each orbit's majority list is affine over the two-bit output group. Thus the nearest family is an affine space of dimension H=log₂N. The typical repair enumerator gives H=(21/256+o_P(1))q²/m. The degree conditions ask for 2d_s moments to vanish. A prescribed fiber is empty or an affine coset of some kernel whose codimension is at most H. If 2d_s>H then the advertised positive fraction 2^(−2d_s) is less than 1/N, hence impossible even without the affine argument. This proves the entropy ceiling and the multiplicative lower bound for any nonempty fiber.

The all-distinct squares occur with asymptotic fraction 3/32 among square orbits, as the typical repair enumerator proves. There is only one scalar evaluation slot per such orbit, so their evaluation rank is at most (3/32+o_P(1))q²/(4m). Comparing to d_s proves the separate ceiling for this proof method. The two cutoffs in the z variable are approximately −0.978 and −1.318, respectively. Neither closes the gap to the linearly lower sufficient degree-test window; a useful next target is the rank of tests on the union of the free two-bit slots and the constrained one-bit ties.

## Sources that changed the move

- [Nearest radial affine multiplicity atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/14104bdfb207fe6cd1213b95308d5361469226dd/abstract-concepts/witt-radial-repair-degree-affine-multiplicity.md): treat the nearest-repair list as an affine domain before counting test conditions.
- [Two-star entropy measures](https://github.com/eliottcassidy2000/math/blob/76f004621187f5e58ad5be4cf7d7207139f30a47/research/riemann-two-star-verifier-fiber-entropy-two-measures.md) distinguish the reference law on possible reports from the cardinality of a compatible fiber. This is why the ceiling uses the actual nearest count, not the count of all repairs.
- [Guarded XOR Gaussian crossover](https://github.com/eliottcassidy2000/math/blob/76f004621187f5e58ad5be4cf7d7207139f30a47/research/guarded-xor-gaussian-resonance-crossover.md) gives a model for the binomial central-window normalization, not for dependencies among radial squares.
- [Restored Gilbreath color width](https://github.com/eliottcassidy2000/math/blob/76f004621187f5e58ad5be4cf7d7207139f30a47/research/gilbreath_restored_color_width_exact_count_fluctuations.md) separates exact conditional mixtures from a Gaussian limit. Here the Gaussian concerns only the degree dimension; it provides no constraint on actual consecutive prime gaps.
