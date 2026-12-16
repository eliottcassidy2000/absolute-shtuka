# How many closest complex Frobenius pairs remain after insisting on exact order?

Use the named Galois-orbit trace metric with trusted rank. In the [jump-rank rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/120509e02ef77b60d3006420bfe9a42646f0d8dc/sources/ramanujan_artin_complex_arbitrary_orbit_distance_all_ranks.md#rigidity-at-a-jump-rank-including-the-even-rank-two-exception), every closest pair at rank 2^(t−1) is supported on a two-point tensor over t axes of largest prime exponents; ties are allowed. Counting those tensors gives the exact number of closest unordered pairs, and a simple unit filter answers the exact-order version. In particular the **minimum distance never changes under exact order** for m>2, though the number of pairs can drop sharply. At order 30 ranks 1,2,4 give 105,150,60 closest pairs without the exact-order filter and **16,78,60** with it. These count pairs, not fibers: a multiway fiber contributes several pairs.

## Product census

Write m=∏p^e. Sum the following products over every optimal t-axis set J, i.e. every set obtained by taking the t largest exponents with ties. On an inactive axis there are p^e choices of the fixed coordinate. On an active axis there are p^(e−1) binom(p,2) unordered choices of two coordinates separated by an element of order p: pick a common class mod p^(e−1), then two labels in that class. Each rectangle has one ordinary parity pair. If J contains the size-two axis and t≥2, there is one **additional** pair for the same rectangle, using the sum rather than the difference on that axis. Different rectangles or different exceptional signs give different unordered pairs because the total support and the two halves recover those data.

For the exact-order filter replace the counts as follows, separately for the ordinary and exceptional products:

1. **Inactive axis:** φ(p^e) choices, since the fixed coordinate must be a unit.
2. **Active axis with e≥2:** φ(p^(e−1)) binom(p,2) choices, since both labels agree modulo p and their common residue has to be nonzero.
3. **Active axis with e=1:** ordinarily binom(p,2). Replace this by binom(p−1,2) precisely when a half has a fixed coordinate on this axis, namely t=1 on its lone axis, or t=2 on the odd axis in the exceptional binary-sum tensor. The binary-sum axis itself keeps both labels in both factors and has its usual single choice.

To see the rule, the order reaches p^e iff that factor includes any eigenvalue index nonzero mod p. In an ordinary rectangle with at least two active axes each parity half uses each label on every active axis, so one unit label is enough. For the binary-sum rectangle the same is true except when only one other axis remains, and then each half takes one fixed label on that odd axis. The definitions of prime-power conductor and CRT coordinate are those of the pinned rigidity proof, using the [original trace interface](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43301.lean#L161-L166).

For m>2 the exact-order ordinary product is always nonzero at every jump. The only possible obstruction at rank one is an active size-two axis, but if it is eligible alone (exponent one is maximal), then an odd prime axis is tied and can be used. At order two and rank one there is only one exact-order spectrum; at rank ≥2 adding a common primitive eigenvalue to the unrestricted pair achieves distance one. At other ranks add exact-preserving common padding to the most recent jump witness; the unrestricted lower bound still applies. This proves the stated distance invariance.

## Exact small checks

An independent integer cyclotomic census, grouping all words by each retained set of orbit slots at the known minimum distance, gives:
```
order   rank   unrestricted pairs   both exact order
  6       1            9                    1
  6       2            6                    4
 12       1            6                    2
 12       2            6                    3
 30       1          105                   16
 30       2          150                   78
 30       4           60                   60
```
For example at order 30, rank two, the active axes {2,3} contribute 12 ordinary and 4 binary-sum exact pairs, {2,5} contribute 20 and 12, and {3,5} contribute 30 ordinary; the sum is 78. At order 6, rank two, the three standard binary fibers remain binary, while the exceptional triple loses its one factor of order three and contributes just one pair. This comparison concerns local spectra and named Galois-orbit reads only.

The parallel [fiber census and local unit filter](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3987fd944a4b86331e4fe36e3d9d5408d217f23/sources/artin-complex-all-ranks-arbitrary-orbit-noise-exact-distance.md#exact-order-filter-and-order-30-census) independently gives the same rank-two counts. Our pair-count replay also checks the adjacent jumps and makes the all-rank distance consequence explicit.
