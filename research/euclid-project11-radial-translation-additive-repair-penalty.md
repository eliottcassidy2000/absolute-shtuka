# Exact additive repair penalty for radial two-lane Witt maps

The [radial workload and two-translation repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) separates arbitrary repairs from additive ones. The source operation is the [observation/gluing atlas, B02 and A06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): retaining compatibility on individual orbits does not enforce a common linear gluing. Here projective incidence prices that extra constraint exactly.

Let q=2^m with m odd, K=F_q, B=F_2², and P:K²→B radial, with P(0)=0 and the four pins P|_B=id. Let n₀ be the number of projective directions of color 0. Among **all additive pinned repairs**, even without requiring Frobenius invariance, the minimum number of changed output labels is

    3q²/4 − q − 1 + n₀.

It is attained by coordinatewise absolute trace. An additive pinned repair automatically commutes with both unit translations. Adding an affine constant cannot improve the pinned problem because the origin is pinned.

## Projective proof

Write each nonzero binary functional composed with a candidate additive repair R as Tr(aX+bY), uniquely, using the nondegenerate trace pairing. The coefficients are not both zero because R fixes B. Among the projective K-lines in K² there is exactly one on which that character vanishes identically: the line aX+bY=0. On each line L let r(L) be the binary rank of R|_L. The number of binary characters annihilating its image, including the zero character, is 2^(2−r(L)). Hence the sum of these numbers over the q+1 lines is q+4, including multiplicities when character kernels coincide. On L there are either q·2^(−r(L)) or zero points mapping to its named color, counting the line origin temporarily. The total agreement is therefore at most 1+q(q+4)/4−n₀: subtract each temporarily counted zero for a zero-colored line and then restore the origin once. More precisely, subtract q·2^(−r(L)) for every incompatible color to get the exact agreement.

Coordinatewise trace has rank two except on the three binary directions: the horizontal, vertical and diagonal. On each of those its rank-one image contains the pinned color. It therefore attains equality independently of all nonbinary colors. It fixes the pins exactly because m is odd. It is also the **unique** additive pinned Frobenius-invariant repair: each of its scalar coefficients in the trace pairing must be fixed by squaring and therefore binary, and the pins determine those coefficients.

The same character count gives a universal bound for d binary lanes: additive agreement is at most

    1 + (q/2^d) ( |P^(d−1)(K)| + (2^d−1)|P^(d−2)(K)| ) − n₀.

For d>2, rank-deficient lines need not be among the pinned lines. Equality must be checked on the remaining colors, not assumed.

## F₃₂ replay

For the 480 Frobenius-radial degree-31 registers, there are 360 with n₀=5 and 120 with n₀=15 (color 0 gets one or three of the six free orbits). Direct replay of all 1,024 labels per map and all coset majorities gives exactly these pairs (best additive cost, unrestricted equivariant cost):

| Maps | Additive | Unrestricted |
| ---: | ---: | ---: |
| 360 | 740 | 500 |
| 120 | 750 | 510 |

Thus every map in this census pays **exactly 240** extra labels for additivity, not just the global minimizer. To replay, use the six slope orbits and field polynomial in the linked repair note. For every retained color assignment compare P with (Tr X,Tr Y) pointwise, then for even bit encodings x,y take the majority of P(x XOR (d&1), y XOR (d>>1)) XOR d for d=0,1,2,3.

## Scope

An exact finite-field label repair cost, not an unrestricted polynomial degree bound, not an interpretation of all integral Witt operators, and not an absolute-shtuka proof. The next question is how much of the 240-label gain is available when the corrected label bits are allowed low *nonadditive* degree.
