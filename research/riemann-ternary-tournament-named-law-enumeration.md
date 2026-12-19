# Enumerating named ternary shifted tournament laws

Let T(z)=sum_(n≥1) 2^binom(n,2) z^n/n! count nonempty labeled tournaments, and let L(z) count the distinct **named** ternary shifted joint laws on n labels (n≥1). The exact exponential generating series is

    L(z) = (1/2) log(1+T(z)) - T(z)^3/12 + z/2 + z^2/4 + z^3/12.

The first values for n=1,…,10 are

    1, 1, 2, 13, 294, 12332, 911736, 125027032, 33097938816, 17241225453248.

The first six were independently counted by enumerating all labeled orientations and using the complete anchored gain vector modulo sign as the key.

## Derivation

The [gauge-fiber classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d81544482e6b34d777b56611e7732b8b1d8eb960/research/riemann-ternary-tournament-gauge-classes-strong-components.md) and [independent fiber replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48a2b86b03c244e6e5ef5ff6181f3b9d4b883989/research/hadamard-oriented-triangle-square-gain-reconstruction.md) give 2k for a tournament with k≥2 strong components, 2 for an ordinary strong tournament, and 4 for a strong tournament with a directed three-part quotient, at size n≥4.

Let S(z) count strong tournaments. The ordered strong components give 1+T=1/(1-S). Weight by 1/(2k) for each ordered sequence of k strong components, including k=1 as a provisional weight for all strong tournaments. The sum is -(1/2) log(1-S)=(1/2)log(1+T).

The directed three-part quotient is unique and its parts are arbitrary nonempty tournaments. Ordered triples of parts describe it three times, by cyclic choice of first part. Such tournaments therefore have generating series T^3/3. Their intended weight is 1/4 rather than the provisional 1/2, so subtract T^3/12. At n=1,2,3 the exact numbers exceed the provisional numbers by 1/2, giving the last three terms.

The [all-pass scalar count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da30a92cc507436b9200dd167199750756ae0385/research/ternary-oriented-forest-law-tournament-scc-and-cyclic-quotient.md) collapses far more boards; this series counts full labeled probability laws. It also differs from A000568, which removes labels rather than identifying gauges. The [triangle-only marked reconstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/c5820d2edbce9cf84537b6ca74eb3b0a2aa93e1d/abstract-concepts/tournament-two-ternary-markings-triangle-tomography.md) changes the marking and so counts a different experiment.
