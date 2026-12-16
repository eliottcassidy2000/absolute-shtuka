# Feedback saves t separate Project 04 reports under a global t-fault budget

For a nonzero witness in a fixed coefficient chart of degree d, recover both its least ground denominator D and its removable numerator factor U. Each probe gives only the numerator or only the denominator of a scalar projection. The [fixed bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca4317658bc37ed4588b43aca0afd0b720c869d7/sources/project04-ground-scalar-two-sided-report-budget.md) needs 2d+4t reports with t arbitrary corruptions globally and no erasures. **With feedback, 2d+3t+h suffice** when h flagged erasures are also allowed. Start with d+t unerased reads per side and, if necessary, extend only **one** of those two banks by at most t. The one-fault [order-layer rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1508ebd77b266e019b6d72cdb2647c2ce7c5938/sources/project04-adaptive-one-sided-one-fault-all-degrees.md) is a factorization-free implementation for t=1. No general adaptive lower bound is claimed.

## The cost of explaining an extremal exponent

For each ground irreducible f, use denominator orders on the D side and **negated numerator orders** on the U side (zero report gives minus infinity there). The actual target on both sides is the maximum of the corresponding true orders. In a full-spark bank of n=d+u probes, any d rows span over the residue field. Hence that maximum is attained at least u+1 times in a faultless report list. This uses the same marked residue argument as the [atlas valuation card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/extension-trace-split-prime-valuation-and-residue-compression.md); the maximum is clipped at zero by taking numerator and denominator parts of each projection.

For observed values and a possible finite maximum x, let A(x) count the values above x, and B(x) count the entries equal to x. A necessary number of corrupted reports on that side is
```
c_f(x) = max(A(x), u+1−B(x)).
```
These are edits needed to bring observations above x down and to have at least u+1 entries attaining x; the same edits can do both. For x<y, c_f(x)≥B(y) and c_f(y)≥u+1−B(y), so two distinct candidate explanations have total cost at least u+1. Define c_i as the maximum, over f, of the cheapest explanation on side i. It is a lower bound on the number of errors actually spent on that side. This is deliberately a maximum, not a sum: one corrupted polynomial can affect many exponents.

Because u≥t, any feasible target occurs in at least one retained value, so the computation uses only finite observed levels, plus implicit zero for factors outside the reported list. On the numerator side at least one honest reported numerator is nonzero, by the same full-spark argument applied to the nonzero witness, so it suffices to factor the nonzero reports.

## Why only one side can need another read

After d+t valid reports per side, the actual exponent on side i costs at most t−c_j for the other side j. A cheapest candidate at any factor on side i costs at most c_i. If c_i≤c_j, that candidate must equal the actual exponent: otherwise the two costs sum to at most c_i+t−c_j≤t, contradicting the separation of t+1. Thus the lower-cost side is fully certified; if the two costs tie, both are certified. Retain that result permanently. Take at most t additional reports on the other side; once it has d+2t, its ordinary one-sided robust decoder works. One can stop sooner after s extra reads if the updated c_i satisfies s≥c_i−c_j, by the identical argument with u=t+s. A flagged erasure is discarded and replaced by a fresh row, costing at most h additional reports over the whole protocol. An infinite ground field gives independently full-spark rows for each side throughout.

For t=1 this argument specializes to a difference of the first two extremal layers as the error certificate. For general t it pools *evidence that a fault occurred*, not the exponents themselves. The argument neither identifies the coefficient frame nor establishes its height.
