# The named support cost of an integral Witt split is a prime multicover

A common integral frame allows the [unit Smith factors](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md) to count split regular copies. That does not bound how many *named input directions* must be supported by the witnessing vectors. The named-support restriction is natural if a comparison transports only the columns indexed by a selected weight bank. Here is its exact algebraic cost, including a separation already at rational top rank one.

Let B be the fixed integral truncated-polynomial coefficient algebra and S its top monomial. On a finite free integral B-module M, let v_j be the named input vectors. For an index set J, the maximum number of regular summands whose marked generators can be integer combinations of the selected v_j is
```
min_p rank over F_p of the matrix with columns S v_j (j∈J).
```
The matrix is rectangular if the number of names differs from the ambient dimension. Unit invariant factors give integral combinations with primitive independent top images, by the input Smith operations, and the original unimodular top pairing supplies the split. Conversely a split regular family has independent top images at every prime. Rational rank or the separate availability of several local marks does not imply a small common support.

## Rank-one specialization realizes every prime cover instance

Use B=Z[t]/(t²), an integral basis e_0,e_1,…,e_n, and t(e_0)=0, t(e_j)=a_j e_0 for j≥1. The T-invariant-factor condition for a nonempty supported combination is exactly gcd(a_j:j∈J)=1. If it holds, Bézout gives a supported combination with t-image e_0, and the original splitting argument applies.

Given any finite universe of constraints U and nonempty list of test sets E_j⊆U whose union is U, assign a distinct prime p_i to each i∈U and take
```
a_j = product of p_i over the elements i not in E_j.
```
At p_i a named column is nonzero exactly when its test covers i. At every other prime all named columns are nonzero. Thus the smallest common support for even one regular copy is precisely the minimum set-cover size of the given instance. With arbitrary erasure of at most f selected names and a fresh allowed linear combination from the survivors, it is precisely the minimum (f+1)-multicover by distinct selected names. One bad prime can erase the entire top image exactly if it has at most f surviving eligible choices before the fault. This is the same combinatorial constraint as [marked noisy verification](https://github.com/eliottcassidy2000/abstract-structures/blob/db96819cfbecd4bb46fba89ba2b63a33444b99fc/concepts/exact-vs-noisy-traces/marked-read-adaptive-multicover-asymmetric-faults.md), but here it arises from the support of an integral algebraic witness, not from a decision tree.

In particular take E_j={j}. Every prime has a one-column local witness, the unconstrained integral module splits off exactly one regular copy, and **all n names** are necessary for any single integral marked generator. A rank-one operator can therefore have unbounded support cost. At n=3 and primes 2,3,5 its three coefficients are 15,10,6: no pair has primitive image, but 15−2·10+6=1. The arbitrary-incidence construction also reduces finite set cover to the minimum-support problem even for square-zero operators of rank one. Generating the first |U| primes by a sieve to a polynomial bound and writing the products both take polynomial bit cost. If the data are already given as the rank-one integer row, membership in the decision version can be checked by a gcd.

## What this checks in a source reconstruction

The [original coefficient operators](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L108) give named directions and a bounded realization, but not a common integral frame with these support properties. Given a candidate frame, compute the Smith units *after* restricting its named columns, not before, and check separately that the common supported submodule really transports with the weight and Frobenius comparators. This construction neither extracts that frame from Lean nor proves cross-prime descent.
