# At 23 the sharp fully split wild minimum is 415

At the first wild cutoff a=23e+1, every cluster depth e≥1 has the same exact minimum **415=23·18+1 nonzero roots**, in the fully split fixed-product comparison against the all-zero base transcript with all powered base residues available. The extra root has normalized residue zero. The 460-root no-spare construction is real, but not optimal. This is not a claim about the terminal auxiliary-polynomial step.

The [p=19 result of Euler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58696a35afc9d23895334bac37950fb668e97396/sources/project11-split-wild-collision-nineteen-no-spare.md) needed no spare. Here the sharp counts are:
```
packet budget       higher moments pass    also pass linear moment
0 through 17        0                      0
18                  22                     0
19                  0                      0
20                  352                    44
```
Inventories are counted with labeled residue positions; the count permits one spare in the second column. The third column forbids it. The 22 optimal inventories form one dilation orbit: the listed representative has exactly one doubled residue, so there can be no nonidentity dilation stabilizer. The zero at budget 19 is a genuine gap, not an at-most budget statement.

## Explicit moment witness

Take holes H={2,11,20,21,22}. Every other nonzero residue has one packet except 8, which has two. On the increasing occupied set (1,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19), take displacement sums
```
S = (21,11,21,22,21,10,6,20,7,2,16,15,21,13,22,22,9).
```
The top mark is g=1, and the [finite-log hole charge](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md) is 7 at all holes. Thus the spare first displacement is S_0=−7≡16. Direct field substitution gives Σ_u(m_u u^j+j S_u u^(j−1))+1_{j=1}S_0=0 for j=1,…,22. The [named-pair lifting theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) then supplies actual split integer roots at each e. The determinant is 1−23^(23e)(z^23−z) mod 23^(23e+1); its base evaluations miss the jump from scalar 1 to 23.

## Why the combined search is exhaustive

- Support size s≤10: impossible by the confluent test; for a nonzero g, a low-support square test with the marked x term forces g=0. Equivalently the canonical primitive has ≤22 degree and ≥24 roots with multiplicity after subtracting the common charge.
- s=11: the closed half-support chart needs at least 35 nonzero packets; see the [exact least-residue calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f122e1d045a6adaf640e588a48fef64a2a191096/sources/project11-hole-flow-antiderivative-and-root-budget.md).
- s=12,13,14: the primitive-chart information set has rank 3,5,7 respectively. Select a basis of its population rows; iterate every positive assignment whose total leaves at least one for each remaining row. Completing via the unique polynomial and testing its least residues gives zero candidates through packet budget 20.
- s=15,…,20: the hole-flow meet-in-the-middle enumerates all extra occupancies on one dilation representative of each support, with orbit sizes accounted. This gives exactly the three top rows shown above. No support above 20 can cost at most 20 packets.

[Executable two-chart replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c9a916c205a0f885e1745421835a61694e533c3/research/split-wild-prime23-two-chart-certificate.js). Both enumeration methods were also calibrated on Euler's p=19 counts independently (126 and 18). The conclusions at p=23 require their disjoint support bands plus the proven half-support bound, not an inference from the first examples.
