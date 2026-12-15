# All high-axis mixed-fault plateaus for checkerboard canonical reads

This generalizes the [radix-nine cutoff at 24](https://github.com/eliottcassidy2000/math/blob/b075cb6e7cea5a32e6a6547a27af4b5cddbb772a/research/absolute_shtuka_radix9_checkerboard_mixed_fault_rank_threshold_20261215.md) and the radix-nine 25-slot construction. Let the middle digit have g+1 values (g≥2), with a trusted first read of checkerboard color. Each axis partitions a subset of N fixed additional read slots into g labeled cut classes. For distance four, two adjacent cut classes on one axis or any two cut classes on different axes must have union size at least four. These conditions suffice: a nonzero even-color displacement either crosses at least two consecutive cuts on one axis or crosses a cut on each of two axes. This prices one wrong returned label plus one erasure, not raw faults or a released source implementation.

**Theorem.** For 3g≤N<4g the greatest number of axes is
```
d_max = floor(binomial(N,3)/(4g−N)).
```
At N≥4g there is no dimension ceiling. At d_max in the finite range let R=4g−N and s=binomial(N,3) mod R. Every extremizer uses only cuts of size at least three. Across all axes, the total number of unused slots plus the sum of (cut size−4) over all cuts of size at least four is at most s. In particular, when R divides the triple count, every axis uses exactly R triples and N−3g four-sets, no slots go unused, and every triple occurs exactly once in the bank. This is rigidity of the slot inventory, not uniqueness of the partitions.

## Upper bound

An empty cut would require every cut of every other axis to have size ≥4, impossible in N<4g. If there is a singleton at u, all cuts of every other axis have size ≥3, and their triples must avoid u. Each such axis has at least R triples. Consequently (d−1)R≤binomial(N−1,3), strictly below d_max axes: binomial(N−1,2)≥2R for g≥2 and N≥3g.

Otherwise all cuts have size at least two. Let l_i count size-two cuts on axis i and L=Σl_i; they are disjoint globally because overlapping pairs violate distance four (and classes on the same axis are disjoint). Axis i must use at least R−2l_i triples, by bounding the remaining cut sizes below by four. Each pair of slots excludes exactly N−2 triples, with no duplication between these forbidden families since pairs are disjoint. No allowed triple can occur on two axes. This proves
```
R d − 2L ≤ binomial(N,3) − (N−2)L.
```
It implies the upper bound and forces L=0 at capacity, since N−4≥R>s. With all cuts at least three, if t_i is the number of triples, then t_i−R equals the number of unused slots plus the summed excess over size four. Counting triples gives the claimed slack bound.

## Attainment

Use [Baranyai's almost-regular partition theorem, Theorem 4](https://ir.cwi.nl/pub/10105/10105D.pdf#page=18) to partition the triples of the N read slots into groups of size R and one remainder of size s if needed. Every full group is a matching because 3R≤N and the degrees differ by at most one. Place these R triples on one axis. Its remaining N−3R=4(N−3g) slots partition into N−3g four-sets. This gives exactly g cut classes on each axis. No triple recurs, and any union touching a four-set automatically has size at least four. The partitions can be realized independently in the different coordinates as translation threshold choices per slot. For N≥4g, use any fixed disjoint allocation of four slots per cut and reuse it on all axes.

For middle radix nine (g=8) the capacities at N=24,…,31 are 253, 328, 433, 585, 819, 1218, 2030, 4495. For radix seven (g=6) the corresponding sequence at N=18,…,23 is 136, 193, 285, 443, 770, 1771. With radix nine, at N=25 the only irregularity budget is four: at most four axes can have an unused slot or a cut larger than four.
