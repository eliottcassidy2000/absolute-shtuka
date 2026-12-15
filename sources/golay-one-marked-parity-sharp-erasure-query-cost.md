# One marked Golay parity: exact cost after a lost octad report

The [full-label Golay analysis](https://github.com/eliottcassidy2000/math/blob/1f753ecf860703583abdd35c8f49b88f2113f238/research/heraclitus_golay_octad_report_fault_thresholds_20261215.md) needs twelve successful independent reports. Suppose instead the terminal read is *one* named binary linear functional on the coset, as in a marked-output test, and at most one queried octad is erased with its support known. Queries must be distinct. The exact costs are:
 
| Weight of the dual word \(w\) representing the desired read | No erasure | One erasure, fixed | One erasure, adaptive |
|---:|---:|---:|---:|
| 8 | 1 | 3 | 3 |
| 12 | 2 | 4 | 4 |
| 16 | 2 | 4 | 4 |
| 24 | 3 | 6 | 5 |

These are octad-histogram costs in the [finite code model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ab415fd9d633496c43fe9fc1b776721908ada7c/sources/golay-partial-projector-signatures-padding.md), not information assumed available from a Witt cut. A live transcript resolves the desired parity iff its successfully read octad words span \(w\). Even for adaptive queries, any two cosets agreeing on all successful reports in a transcript can follow that same transcript, including the same erasure pattern.

## Count the alternative decompositions

The octads form a \(5\)-\((24,8,1)\) design: no two share a five-set by minimum distance eight, and counting five-sets gives equality. The numbers of octads containing a marked singleton, four-set, and five-set are respectively 253, 5, and 1. All intersections of a codeword with an octad are even by self-duality.

An unordered pair of octads with XOR \(w\) corresponds to octads \(A\) meeting the support of \(w\) in \(|w|/2\) points; each pair is counted twice. For weight eight, intersection sizes can only be \(0,2,4,8\). The number with intersection four is \(5\binom84-\binom84=280\), so there are 140 pairs. For weight twelve the possible sizes are \(0,2,4,6\) by the minimum code distance. Five-set counting gives \(6N_6=\binom{12}5\), hence 66 pairs. For weight sixteen, the desired octads avoid the complementary octad. For a fixed octad the first-moment identity \(2N_2+4\cdot280+8=8\cdot253\) gives \(N_2=448\), so \(N_0=759-1-280-448=30\). Hence weight sixteen has 15 pairs. Different pairs for a fixed \(w\) share no octad because a partner is uniquely \(A+w\).

The all-ones word of weight 24 cannot be written as a pair. Any three-octad representation is a partition into three disjoint octads, since their total support size counted with multiplicity is 24. After one octad is chosen, its complement is weight sixteen and has 15 pair decompositions. This also gives exactly \(759\cdot15/3=3795\) unordered partitions. A complete enumeration of all 4095 nonzero dual words confirms the pair counts, with no exceptions in any weight class.

## Sharp erasure costs

For an octad target, take its own report plus a pair encoding the same parity. Two reports cannot work with an erasure, since each would have to be the target. The adaptive lower bound is identical: if the first query is the target, erase it, and if it is not the target, erase the second.

For weights twelve and sixteen, take two distinct pair decompositions, which are disjoint. To rule out a three-query adaptive strategy, let the first report succeed. If the second query is the unique partner of the first, erase it; no other one query can now finish. Otherwise let the second report succeed and erase the third, leaving two nonpartners.

For weight 24, the adaptive five-query scheme starts with a trio. If the first query is erased, start a fresh trio avoiding it. If query two or three is erased, keep one successfully read octad from the trio and finish by reading another pair for its weight-sixteen complement, avoiding the other original queries. There are 15 disjoint options for that complement. To rule out four adaptive queries, let the first two succeed. If query three completes their trio, erase it; there is no other completion for those two octads. Otherwise let it succeed and erase query four.

For the fixed bank, two disjoint sets of three queries suffice. To produce the second trio, choose any octad outside the first trio and avoid at most three of the fifteen complement pairs. Conversely a fixed bank of five can contain at most one four-term representation of \(w\): two distinct four-subsets of five would differ by two distinct queries and could not have equal XOR. If there is at most one three-term representation, erasing a query common to all available three- and four-term representations defeats the bank (or there is no representation at all). If there are at least two three-term representations, their partitions share exactly one octad: two shared octads would force the third equal. All other four queries then avoid that shared octad. Erasing the shared one makes the all-ones report impossible. This proves the fixed cost six.

The difference between five and six is a recovery advantage for one *named* read, not a shortcut to identifying all cosets.
