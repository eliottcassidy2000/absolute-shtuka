# Exact nonlinear Frobenius agreement one monomial below full read

Take a relative field extension F_(q^p)/F_q of prime degree p, any number of Witt lanes and depths, and denote the source and target point sets by A and B, with M=|B| (assume at least one nonempty lane). The relative Frobenius σ has order p, with fixed points exactly B. Give all source coordinates positive weights and let W be the weight of the highest reduced monomial (all exponents Q−1, Q=q^p). At the strict cutoff W, exactly this monomial is excluded; no restriction besides that one exclusion is imposed here.

Among *all* set retractions r:A→B that retain the complete target point register below this cutoff, the best Frobenius agreement is exactly

    Pr[r(σx)=r(x)] = 1 − 2(p−1)M/(p|A|).

Full invariance is possible at strict cutoff W+1, but impossible at W. This quantifies the nonlinear boundary and is separate from the much smaller agreement for additive maps.

## Lower bound on mismatches

The coefficient of the highest reduced monomial of any function on A is, up to a nonzero factor, the sum of its values. This follows by summing monomials over each coordinate finite field. Therefore the point-fiber indicators are admissible at cutoff W iff each fiber cardinality is divisible by p. Each fiber contains exactly one fixed point. A nonfixed orbit on which r is constant contributes either p points or zero to a fiber. Consequently each label must receive at least p−1 points from nonconstant orbits, since its contribution from those orbits is −1 mod p. There are at least (p−1)M/p nonconstant orbits, and each gives at least two disagreements around its cyclic order.

## Exact construction

Group the M target labels into blocks of p and mark a center in each block. For each of the p−1 other labels pick a distinct nonfixed source orbit. Assign p−1 consecutive positions to that leaf label and the one extra position to the center. Each block label receives p−1 points this way, in addition to its fixed point, and each marked orbit makes exactly two disagreements. Assign all other nonfixed orbits constantly to any label. There are enough orbits: |A|=M^p and M^p−M≥(p−1)M. Every fiber is divisible by p and hence every target point indicator is readable with the single top monomial omitted. At the full cutoff assign *all* nonfixed orbits constantly to obtain full invariance.

With two F₂ lanes in F₄ at common depth d, M=4^d and |A|=16^d. At the cutoff just below full, nonlinear agreement is 1−4^(−d), whereas [additive agreement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/becb103d82cb2644ad35281a64b657f8966d1e46/research/project11-witt-packing-exact-frobenius-defect.md) is 4^(−d). These are finite point assignments. This does not claim the same agreement at the cheaper packed cutoff or assert integral descent.
