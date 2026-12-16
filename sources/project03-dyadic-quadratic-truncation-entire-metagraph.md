# The entire dyadic quadratic truncation metagraph

The [sharp depth for the different](project03-bad-prime-norm-sharp-different-depth.md) is smaller than the depth for the full local field. For ramified quadratic extensions of Q₂ the actual equivalence partitions by integral multiplication tables modulo 2^m are:

| m | Classes of squareclass representatives u for Q₂(√u) |
|---|---|
| 1 | {3,7,2,6,10,14} |
| 2 | {3,7}, {2,6,10,14} |
| 3 | {3}, {7}, {2,10}, {6,14} |
| 4 and higher | six singletons |

Here 1 is the trivial class and 5 is the unramified quadratic. These eight squareclasses follow by reducing the valuation modulo two and the odd unit modulo eight (the odd squares are exactly units congruent to one modulo eight).

For u=3,7, the uniformizer √u−1 has Eisenstein polynomial X²+2X+1−u and different exponent 2. For u=2,6,10,14, the uniformizer √u has polynomial X²−u and different exponent 3. Thus all six match at m=1 (dual numbers over F₂), and the index-2 and index-3 different classes separate at m=2. The Eisenstein presentations are identical within each class at m=2. At m=3 the even classes still match in the displayed pairs by equality of their polynomials modulo eight.

To prove no other mergers, write the image of √v in the u-chart as a+b√u. Since √u and √v are integral bases with 1, b must be odd under an isomorphism. Squaring and comparing coefficients gives 2ab=0 modulo 2^m, hence 2^(m−1)|a. For m≥2 this makes a²=0 modulo 2^m, and b²≡1 mod8. At m=3 a merger requires u≡v mod8; at m=4 for even u, b²u≡u mod16, so the remaining pairs separate. Separations persist under further truncation.

This is the complete finite fiber diagram sitting behind the scalar Project 03 norm at this local branch: norm, different, and multiplication table separate at different depths. It agrees with the general reconstruction bound for e=p=2 in [A note on isomorphism types of complete discretely valued fields](https://arxiv.org/abs/2609.29936), but additionally identifies each fiber and the exact named split at intermediate depths. It makes no assertion about gluing rational charts across primes.
