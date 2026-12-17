# Four split roots suffice for the wild determinant collision at 3

The [wild depth-four collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/464e31e19545f669790b351a244edbd445f40451/sources/project11-clustered-probes-wild-cutoff-and-all-depths.md) used roots in an unramified extension. The collision against the constant transcript already occurs with four nonzero integer roots, and four is sharp against that transcript.

Fix nominal degree D=81, pad with zero roots, and put F(z)=∏(1−3u_i z) with integral u_i. Compare all zeros with the four nonzero offsets (2,2,6,26). The relevant coefficients are
```
F(z) = 1 − 108z + 2592z² − 20304z³ + 50544z⁴
     ≡ 1 + 27(z³−z) mod 81.
```
Hence the determinant is 1 modulo 81 at every base-ring probe, even without requiring z=x³. The derivative toll is 3 instead of 1: the linear coefficient has valuation 3, while in the cubic coefficient the extra factor 3 kills that digit. This is the fixed-product short-shift scalar, not the terminal witness.

For minimality, suppose there are at most three nonzero offsets, append zeros to get three, and write e_j for their elementary symmetric functions. Evaluating at z=1 and z=−1 and taking sum and difference shows that the constant transcript forces e₂≡0 mod 9 and e₁+9e₃≡0 mod 27. A nontrivial toll requires e₃ nonzero modulo 3, since otherwise all visible coefficients are already zero modulo 81. Thus all three offsets are units. As e₁≡0 mod 3 they all have the same residue a=±1. Write u_i=a+3v_i. The condition e₁≡0 mod 9 implies Σv_i≡−a mod 3. Then e₂≡3a²+6aΣv_i≡−3a² mod 9, a contradiction. The same two values are available with three shores because ±1 are cubes.

Mechanism: the constant transcript discards the cubic relation z³=z. Splitness imposes an extra mixed second-moment constraint, explaining why three physical roots cannot hide the same relation even though the visible polynomial has degree three. For a parallel instance where pair relations survive wall totals, see the [split padding with opposite outliers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b14604bf4d9c46d23fc19910129430c9414db604/sources/project11-two-opposite-outliers-padding-thresholds.md).
