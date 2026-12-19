# Exact loss between pairwise and joint gluing of three affine pullback reports

For the [two-report common register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e92db9223476518d3c80c97e10da4ef3b65f1866/research/euler-heterogeneous-pullback-common-information-module.md), two affine reports agree iff their source cosets have a common point. Three pairwise compatible reports need not agree jointly. The exact extra register is

    Ω = ((K₁+K₃) ∩ (K₂+K₃)) / ((K₁∩K₂)+K₃),

where K_i are the given finite-index kernels in a common DVR source lattice A. Although the formula selects the third report, Ω is canonically the quotient of all pairwise-compatible triples by jointly attainable triples, making it symmetric under relabeling. In particular precisely a fraction 1/|Ω| of uniformly sampled pairwise-compatible triples are jointly attainable.

## Proof

First glue reports one and two at a source x, unique modulo K₁∩K₂. Write the third report as y+K₃. Pairwise consistency puts y−x in both K₁+K₃ and K₂+K₃. Changing x or y changes (y−x) by the denominator in Ω, and joint consistency holds exactly when its class vanishes. The obstruction map is additive and onto: take the first two reports to be zero and the third to be any representative of the numerator. Its kernel is the diagonal joint image. This also proves the exact fraction. If the normalized row lattices generate a distributive sublattice in the dual, Ω is zero; a nonzero Ω measures precisely the failed distributivity identity for these three kernels.

## Arbitrarily deep pairwise-invisible examples

Take three reports x, y, x+y modulo p^h on O². Every pair can be independently attained, so all q^(3h) triples are pairwise compatible. The obstruction is cyclic of length h, with class z−x−y mod p^h, and only q^(2h) triples glue. In contrast three independent raw coordinates have Ω=0 with the same visible pairwise behavior. Taking independent direct sums produces any prescribed finite DVR torsion module as Ω, by choosing one such block of depth h for each desired invariant factor.

The [proper-subbank Smith counterexample](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf0cef2d8e525d98d8174dc9945d5319a5061701/research/pullback-jet-defect-arbitrary-minimal-interactions.md) records hidden homogeneous torsion. This affine calculation gives a named obstruction class for actual reported values and a conditional acceptance rate. It is local algebra, not a claim about abstract Lean reduction or Frobenius descent.
