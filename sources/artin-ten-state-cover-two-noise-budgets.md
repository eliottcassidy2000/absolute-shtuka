# Two sharp noise scales for inherited three-tone covers

The [minimal boundary bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc274066e68abfc30d38888e34f51695c0bea460/sources/artin-ten-state-cover-minimal-boundary-bank.md) excludes deleting a site at boundary error o(1/m), assuming exact old readings. If the old readings are noisy too, they have a different cost. Let ε be the maximum modulus error of the complex old H_(2m−1) moments, and δ the maximum absolute error of the 3m added real reports. For arbitrary real weights on the inherited addresses, each physical mass error is at most

    C ( ε + δ/m ).

For a probability law, deleting a site therefore forces

    m² ε + m δ ≥ c.

Both scalings are sharp separately: with the old bank exact there is a deletion with δ=O(1/m), as in the linked result, and **with every new report exact** there is a deletion with ε=O(1/m²). Constants are absolute for this fixed base clock; the sharpness statement about old noise is asymptotic in m.

## Packet inverses with both banks noisy

Write the original weight at base name j and physical sheet s as w_j/m², and let f(j,s) be the real error in this mass. Fourier-transform in s without normalization. A character in residue r reads only that packet, with a diagonal unit gauge at the ten base sites. Off the three collision lines the [asymmetric ten-row minor](https://github.com/eliottcassidy2000/math/blob/0006b2358b839c9969e5c99049ae0d4c41b6d6e3/research/artin-ten-state-cover-exact-rigidity-order.md) recovers all ten amplitudes with norm O(ε). On the open lines, completing the nine independent rows with the new boundary report gives norm O(ε+δ), including conjugate pairing. For a self-conjugate packet, use the chosen real/imaginary component and its slope on the one-dimensional real kernel: it is bounded away from zero, so first correct the noisy old equations on a uniformly bounded complementary subspace and then use that slope. At zero use the fixed ten-by-ten real matrix. All choices come from finitely many base matrices and unitary diagonal gauges; their constants are uniform in m. The inverse sheet transform divides by m². There are at most m² off-line packets and exactly 3m−2 packets on the union of the lines, yielding the displayed physical error bound.

## Old-only noise can hide a missing physical address

Choose one particular base site j and sheet s₀. For every residue off the collision lines, set the base-j packet amplitude to −exp(2πi r·s₀/m) in the convention with inverse transform exp(−2πi r·s/m); set all other base components to zero. This obeys conjugate symmetry, including any self-conjugate modes, and has zero total mass since residue zero is omitted. Every new report remains exactly unchanged because those reports live exclusively on the collision lines, including their intersection. Every old complex character reads at most one base component of modulus one, so its perturbation is at most one. The physical perturbation at (j,s₀) is exactly −(m²−3m+2)/m². It has maximal negative magnitude there by the triangle inequality. All other base fibers are unchanged. Scale the perturbation so this site reaches zero; all remaining weights are nonnegative and the scale is w_j/(m²−3m+2)=O(1/m²). For m≥3 there are off-line modes and the construction works.

So an old reading and a boundary reading cannot be priced solely by the nominal number of samples. Each old-bulk error may align across a two-dimensional sheet while the boundary errors align only across three one-dimensional lines. This theorem concerns inherited addresses; it neither assumes nor proves any arithmetic divisor location.
