# The full signed quartet register has exact distance binomial(g−2,2)

This extends the [two-anchor clean register](https://github.com/eliottcassidy2000/abstract-structures/blob/c554d755e24207db032c31597363c4740ae534c0/abstract-concepts/split-witt-quartet-height-power-decay.md). For g>=4 named marks at a fixed finite place, one symbol per unordered quartet means the **two signed valuations** (v(lambda),v(1−lambda)), in a fixed ordering. A wrong symbol may replace both readings. The whole bank of binomial(g,4) symbols distinguishes all split depth data even with t arbitrary wrong symbols and e marked erasures whenever
```
2t+e < binomial(g−2,2).
```
This is sharp at every prime p>=g. In particular the 15-symbol six-mark bank corrects two wrong symbols or five erasures, with the displayed mixed-budget rule. The proof needs neither an ambient absolute shtuka nor reconstruction of the rational coordinates.

## A linear code behind the signed valuations

Use arbitrary rational pair weights W_ij=W_ji on distinct names. For each quartet take the differences, relative to one fixed baseline, of the three pairing sums W_ij+W_kl, W_ik+W_jl, W_il+W_jk. Bracket valuations produce exactly these differences (up to order and signs), since lambda and 1−lambda use a common paired bracket denominator. The kernel is the set of vertex gauges W_ij=u_i+u_j. One direction is immediate. For the other, fix a,b; equality of two cross-pairing sums shows that W_ai−W_bi=c independent of i outside a,b. Set u_a=(W_ab+c)/2, u_b=(W_ab−c)/2, u_i=W_ai−u_a. Equality with the remaining pairing sum then gives W_ij=u_i+u_j.

The minimum nonzero support of this linear code is binomial(g−2,2). The base g=4 has just one symbol. For g>=5, if restriction after deleting one vertex v is a zero codeword, subtract its gauge extended to v. All remaining possible nonzero entries of W are then star weights w_i=W_vi. A quartet containing v is detected exactly when its other three names do not all have equal w_i. If the weights are nonconstant, the number of monochromatic triples on g−1 names is at most binomial(g−2,3), with equality only for a partition of sizes g−2 and 1. This follows by merging groups until two remain and concentrating mass into the larger: shifting one item from a smaller group of size at least 2 to the larger never decreases the sum of the binomial coefficients, and the extremal value for g−1>=4 is attained only at g−2,1. The detected count is consequently at least binomial(g−2,2).

If no deletion is zero, apply induction to all g deletions. Each detected quartet appears in exactly g−4 of them, so the total support is at least g binomial(g−3,2)/(g−4)=g(g−3)/2, strictly above the claimed minimum. Thus at g>=5 the only minimum-support differences, modulo gauges, are a single nonzero pair: subtract the common star weight as a gauge at v. Conversely that pair is detected in exactly the quartets containing it.

## Sharpness in the split model, not merely the ambient code

For p>=g compare a fully residue-separated affine bank with a bank in which just one named pair shares a residue and then splits at any positive depth. The bracket weights of the separated bank vanish; those of the second bank are supported on the single pair. The induced split depths and their Euler charges differ. Their two report words achieve the distance. When 2t+e reaches the distance, erase up to e differing symbols and split the rest between the two reports to produce a common corrupted word. Conversely two words both consistent with t errors and e erasures could differ in at most 2t+e symbols.

This threshold uses signed reports: equality of an unsigned quartet depth discards which pairing was selected. It also concerns the complete report bank, not the smallest fault-tolerant sub-bank or the reconstruction of the rational marks.
