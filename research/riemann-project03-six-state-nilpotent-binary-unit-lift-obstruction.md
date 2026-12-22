# Six-state signed nilpotent impulse: exactly one binary nonunit is needed

Complements the [all-order odd-prime unit theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/123a86588303af79ee4cba3c96c6c31c0b58e283/research/nemenyi-project03-odd-prime-unit-tournament-all-orders.md) and [zero-variance equality construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6865b1983e67ce234902137bbd4f479cc2e78f7b/research/riemann-project03-signed-tournament-zero-variance-boundary.md).

**Result.** In a full strongly connected signed integral tournament realization of the delayed nilpotent impulse z^5 at n=6, with characteristic T^6 and real diagonal, at least one arc weight must be even. This obstruction is not restricted to the interval-chain orientation. The minimum is exactly one: the explicit six-state equality example has only its -2 arc even. The obstruction is already modulo 4, although a strongly connected all-unit binary tournament *does* realize the nilpotent delayed impulse modulo 2.

The trace constraints force all diagonal entries zero. If every arc is odd, its reduction mod 2 is simply the binary adjacency of its tournament; characteristic T^6 implies A^6=0 and the given endpoint has reads 0,0,0,0,0,1. The exact finite census of all 2^15 labeled six-vertex tournaments gives 1,440 nilpotent matrices: 720 transitive and 720 strongly connected. All strongly connected ones form the single orbit of the following representative, given as row masks (least bit is vertex zero):
    A masks = [48,33,3,7,14,28].
All 720 permutations are distinct. At this representative the only ordered vertex pair with the required binary marked delayed impulse is (5,0). Thus no general orientation search remains.

Let C_j be coefficient of T^j in the weighted characteristic, and w_k=(A^k)_(5,0). For any odd integer weights on this particular orientation the invariant is
    C_2 + C_3 + w_3 + w_4 ≡ 2 (mod 4).
It forces failure of at least one target condition. Verification is a finite polynomial linearization, not an inference from samples: every edge weight is 1+2x_e mod 4, and every integer polynomial in the weights is affine mod 4 in the x_e. At the all-one board the relevant four values are -12,-8,6,4, sum -10=2 mod4. Ordering edges lexicographically by (tail,head), the four parity masks of their linear responses divided by 2 are 30685,19629,24548,25748. Their XOR is zero. These masks can be reproduced by changing one edge from 1 to 3, computing determinants and powers, and dividing the difference by 2. Thus the invariant holds for *all* 2-adic unit assignments, not just ±1 weights. Independent exhaustive check modulo 4 after diagonal unit gauge fixing the path 5→4→3→2→1→0 tested all 1,024 sign choices: 128 satisfy the short delay (mod 4), none also has char T^6.

The sharp upper fixture, with signed integer entries and all fifteen edges present, is
    [ 0, 1, 0, 0, 0, 0]
    [ 0, 0, 1, 0, 0, 0]
    [ 1, 0, 0, 1, 0, 0]
    [ 1, 1, 0, 0, 1, 0]
    [ 1, 1, 1, 0, 0, 1]
    [-3,-1,-2,-3, 0, 0].
Its nilpotent character and end-to-end read follow from the earlier proof, and it has just one even arc. No conclusion about arbitrary n>=7 strong-support odd lifts.

## Reproducible binary census

Use row masks for binary orientations, XOR of full rows for multiplication; for each label i check that A^6 sends its unit vector to zero. Mark strong if repeated boolean support propagation from every label reaches all 63 bits. Mark (i,j) delayed if bit j is absent in all rows e_i A^k, k=0,1,2,3,4, and appears at k=5. Generate permutations of the representative and check distinct bit encodings. Results: n=3,4,5 only 6,24,120 transitive nilpotent boards; n=6 values as above. The mod4 obstruction is exact for the endpoint pair determined by this census.

Three archive lenses:
- [March S116n32 exact tiling polynomial](https://github.com/eliottcassidy2000/math/commit/7d0a1633a38f18ff8c3e1933cf94fc9ac472fcad) distinguishes literal edge variables from pooled circle aliases; a first-order mod4 mask retains which edge changed.
- [July S311 six-site Walsh top-degree cancellation](https://github.com/eliottcassidy2000/math/commit/1170add62029abecf4fc33ed54a4d03791f04954) locates the same first disjoint-triangle order while tracking the missing top bit, here a literal mod4 obstruction.
- [THM250 single reversed tournament arc](https://github.com/eliottcassidy2000/math/commit/ae5c5eb18e46b691b80645de5e907fbf10724301) retains a path response to one local modification; changing one 2-unit weight exposes the exact linear response before combining all masks.

This is a small-size exact 2-adic signed-support theorem; it does not assert general Skolem decidability or model the full shtuka.
