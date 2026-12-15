# Disjoint error supports sharpen the Euclidean chart comparison

Use the normalized coordinate from the [unit-B Euclidean chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d7a0f9b061d3ebdad7c9e2618f444f4434d0a547/sources/project11-unit-B-chart-and-slack-height-detection.md): for a fixed integer m>1, write Q=mc+d, 0≤d<m. The normalized coordinate is V=c/Q and the remainder coordinate is U=d/Q=1−mV. Denominators are positive, at most X, and units at every reported prime. Remove erased packets and divide out the loss v_p(m). Let the remaining effective moduli be R_i, powers of distinct primes, with M=∏R_i. A permitted set E of erroneous packets satisfies ∏_{i∈E}R_i≤B.

## Exact pair criterion and a uniform improvement

Take two distinct eligible coordinates V,V', and set N=c'Q−cQ'=(dQ'−d'Q)/m. Since denominators are units, their packet words disagree precisely on S={i:R_i∤N}. The pair can explain a common received word **if and only if** S can be partitioned into two sets, each with product at most B.

For necessity, assign every disagreement coordinate to one candidate that disagrees with the received word there, breaking ties arbitrarily. The two assigned sets are disjoint subsets of the candidates' respective error sets. For sufficiency, on each of the two sets, report the value of the candidate whose error set does not contain that coordinate. Report the common value off S.

Define J to be the largest product of the union of two **disjoint** permitted sets; the empty product is 1. On the remaining packets the two coordinates agree, so M/J is a lower bound on the modulus dividing any nonzero comparison numerator. But |N|≤X(m−1)/m because the two remainder products are nonnegative and each at most X(m−1). Thus
```
J X (m−1) < m M
```
suffices for uniqueness. Here J≤B², and a single large packet cannot be charged twice. This is a uniqueness result for the original compatible coordinates, not a guarantee that the unfiltered rectangle in a lattice decoder has only one slope. Indeed a point in that rectangle need not represent an admissible partition of prime packets. A returned candidate can be checked directly by computing its named error support.

A certified common divisor D of all candidate denominators is a separate saving: compare N/D instead of N, and replace X by floor(X/D). The divisor is a unit at every reported prime and hence changes none of the named disagreement sets. It is essential that D is given independently of the received word.

## An exact small bank

Take m=2, effective moduli 5,7,13 and B=7. Then M=455, J=35. At X=25 the disjoint-product certificate holds (875<910) while the B² certificate does not (1225>910).

In the relaxed denominator model that permits Q=1 the first ambiguity is exactly X=27. Below 26 the improved bound proves uniqueness; at 26 its equality cannot be attained: two odd denominators must differ by at least 26 to agree modulo 13, and an even/odd pair cannot agree modulo 13 since its remainder coordinates are 0 and a unit, respectively. Two even denominators give the same V. At 27 use (Q,c)=(1,0),(27,13). If denominators must be prime powers with positive exponent, the first ambiguity is instead X=29: the odd denominator starts at 3, and (Q,c)=(3,1),(29,14) has comparison numerator 13. On (5,7,13) the resulting residue words are (2,5,9) and (1,0,9). The received word (2,0,9) is within either budget.

This exactly locates the distinction between packet recovery and local-to-global existence at the normalized-coordinate level. It neither produces a common integral lift of the full four-slot chart nor verifies a new Lean theorem.
