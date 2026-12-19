# Common integer combinations that survive two row erasures

The [physical-row theorem](https://github.com/eliottcassidy2000/math/blob/558aadd411abfe80072185efa10386703cdd1066/research/hadamard-primewise-physical-row-bank-sharp-erasure-cost.md) has a different answer if new integer combinations of the available rows are allowed. Let S be a finite set of primes. At each p let Λ_p be the local row lattice of common rank d≥1. The minimum number of common integer combinations that still span every Λ_p after any two deletions is exactly

    n = min { n≥d+2 : n≤(p_min^(n−d)−1)/(p_min−1) },

where p_min is the smallest prime in S. For a single deletion the answer is always d+1. The budget depends on the smallest residue field, not on the number of primes.

## Derivation

For each p, reduce coefficients in an O_p-basis of Λ_p. The n rows give an n×d generator matrix over F_p, and every deletion of two rows preserves full rank iff its column-image code has distance at least three. Equivalently an (n−d)×n parity-check matrix for the code has no zero column and no proportional pair of columns. There are exactly (p^(n−d)−1)/(p−1) projective lines available. This proves necessity. Conversely select any n distinct lines that include the n−d coordinate axes, making the parity-check matrix full rank. Its nullspace has dimension d and distance at least three. For one deletion, a single all-ones parity check gives length d+1 in every field, and the rank lower bound is immediate.

The local codes can be implemented simultaneously. At each p express their prescribed residue rows as combinations of the existing generators in Λ_p/pΛ_p. This supplies one coefficient vector mod p for each named new row. Apply ordinary CRT to each coefficient across p, separately, producing common integer combinations of the original rows. After deleting any two named combinations, the survivors still span mod p at every p; Nakayama gives the local integer span. The projective-line count increases with p, so only p_min sets the budget. With arbitrary e the same reduction says that the exact common cost is the shortest length admitting a linear dimension-d code of distance e+1 over each F_p (with a possibly different local generator).

For d=4, two erasures require n=7 when 2 occurs (six would need six lines but F₂² has only three). When the smallest prime is 5, n=6 works because F₅² has six lines. This is ordinary CRT sharing of **linear combinations**, not sharing the original physical rows and not compatibility of independently prescribed Frobenius actions.

The [affine deadline-ray erasure bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf367581545081e41f5aeff62a7c5e65296c6206/research/fermat-dvr-affine-deadline-erasure-robust-row-bank.md) preserves physical reports rather than introducing new combinations. The [shared-residue line tests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a555c0baf8e5863bda34c7c894ac2be4e9d99028/research/riemann-shared-line-tests-spanning-rank-sharp-floor.md) also distinguish projective directions from their scalar representatives, but the incidence objective is different here.
