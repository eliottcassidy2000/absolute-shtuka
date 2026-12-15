# Boolean-box translation sharing over F7 and the heptagon tensor bound

Extend the [characteristics 2, 3 and 5 classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ec33b1a65407889b56805c524075dd4d73ba43db/sources/project11-boolean-box-translation-sharing-characteristics-2-3-5.md) to characteristic seven. In dimension c, let r_7(c) be the minimum quotient rank whose cosets make every translate of the binary box injective. Then
```
ceil(0.3837013039… c) ≤ r_7(c) ≤ 2 floor(c/5) + ceil((c mod 5)/2).
```
The lower coefficient is exactly log_7(1+1/cos(π/7)), not a rounded constant to use at integer thresholds. These bounds give the exact rank for c≤12. The first gap between these two proofs is c=13 (rank 5 or 6). This is not a computation of the unrestricted Shannon capacity of the heptagon.

## Five bits in two registers

Use the five columns (1,0), (0,1), (2,1), (4,1), (1,3) of a two-row F7 matrix. First ignore the fifth bit. The second coordinate is the number chosen among the three second-coordinate-one columns, from zero through three. The possible first-coordinate base sums are respectively {0}, {0,2,4}, {2,4,6}, {6}; each can receive zero or one from (1,0). Within each second-coordinate row these first-coordinate values are distinct. Switching on the fifth bit adds (1,3), so the two tables overlap in just their row of second-coordinate three. Its first-coordinate sets are {6,0} and {1,2}, disjoint. This proves all 32 images are different. Use direct sums of this gadget plus ordinary pair packing x+2y to handle the leftover bits.

## Odd-cycle spectral obstruction

A kernel K of codimension r must avoid nonzero vectors whose coordinates all lie in {−1,0,1}. Thus distinct kernel vectors have at least one coordinate nonadjacent on the 7-cycle: K is an independent set in the c-th strong power of the cycle. Here is the relevant specialization of [Lovász’s orthogonal representation bound](https://people.orie.cornell.edu/miketodd/cornellonly/or637/lovshannon.pdf#page=5).

Let A be the adjacency of C7 and set G=I+A/(2cos(π/7)). Its circulant eigenvalues are nonnegative, since the least eigenvalue of A is −2cos(π/7). View G as the Gram matrix of seven unit vectors. Nonadjacent vertices give orthogonal vectors. Put λ=1+1/cos(π/7), the common row sum, and normalize the sum of the seven vectors to obtain a handle h. Every vector has squared overlap λ/7 with h. Tensor representations of distinct kernel words are orthonormal because at least one factor is orthogonal. Bessel’s inequality against h tensor c gives |K|(λ/7)^c≤1, hence r≥c log_7 λ.

In particular the maximum number of bits at ranks 1,2,3,4 is 2,5,7,10, respectively. The same bounds are tight at ranks 6 and 8, where direct sums pack 15 and 20 bits. The elementary cardinality bound alone would allow eight bits at rank 3 and eleven at rank 4; the odd-cycle obstruction excludes both.

For a mixed torus of characteristics 2,3,5,7, primary decomposition multiplies this factor 7^r_7(c) by the known 2-, 3-, and 5-primary prices. The odd cycle is an exact representation of which differences must be excluded, not a claim about continuous-plane coloring or the full Project 11 selector.
