# Pooled Frobenius profiles can require an arbitrarily large simultaneous trade

The [two-wing collision criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/085e6fd6272052bef6bbe5592c25262ff3bb7396/sources/project11-pooled-two-binomial-wings-sharp-collision-criterion.md) has no label-exchange analogue for all banks. Even when distinct degrees have no pairwise collision, three or more wings can have the same extension counts. The obstruction is particularly explicit when the multiplier is an identity on every wing, not on just one.

## Identity-multiplier reduction

Let the known degrees be t_i and let each divide p−1. In the normalized binomial model, Frobenius on wing i is then a translation on Z/t_i. If its shortest root extension degree is u_i, its cycles all have length u_i, and its extension-k fixed-point count is t_i times the indicator of u_i dividing k. Thus the pooled observations at all k recover exactly the **weighted histogram**
    
    W_d = sum of t_i over the wings with u_i=d.

Indeed the observed count is the sum of W_d over d|k, and ordinary Möbius inversion recovers W_d. This is not the unweighted multiset of the shortest lengths.

Already at p=13 with distinct degrees (2,4,6), take the two length assignments
    
    (1,1,2) and (2,2,1).

Each produces six fixed points and three transpositions. They differ on three labels; no pair of those degrees can collide at all, even if other allowed lengths are considered. For two distinct positive weights, their weighted histogram always separates two distinct labels' allocations: a bucket receiving one weight names that weight, and a bucket receiving their sum names both. For explicit affine offsets choose either 0 or t_i/2.

## Unbounded support with no smaller move

For any m≥2 use degrees 2,4,…,2^m and one last degree 2^(m+1)−2. Choose p congruent to 1 modulo the lcm of these degrees. Such primes exist: a prime divisor of a sufficiently large value of the cyclotomic polynomial at an input divisible by that lcm is coprime to it and sees an element of order exactly the lcm. All m+1 degrees are distinct and even. The last degree is the sum of the first m. Give all first m wings length 1 and the last length 2, or vice versa. The complete pooled data are equal.

No collision, even using other allowed lengths, can be supported on a proper subset of this bank. Such a collision would change the subset of labels in some bucket W_d. The resulting equality of distinct subset sums requires a signed relation among the changed degrees. The powers of two admit none by their unique binary expansion. If the last degree participates, then it equals the sum of all the positive smaller degrees and the absolute value of every proper signed sum of these smaller degrees is strictly less. This forces all m+1 labels to move together. In particular the two-wing swap mechanism cannot generate this collision by any sequence of smaller profile-preserving moves.

## Exact fixed read criterion in the binary sector

Assume more generally that each wing can independently take a common pair of lengths u,v, with u≠v. With every pooled extension count known, a fixed set of named first-extension reads recovers all labels **iff the unread degrees have distinct subset sums**. Sufficiency follows by subtracting the read weights from W_v and identifying uniquely the subset of unread wings assigned v. Necessity follows by assigning v to two different unread subsets of the same weight, giving identical named and pooled observations.

This is a weight-sensitive read test, not a count of possible cycle types or a terminal Witt certificate. It applies to separated or formally marked wings, so repeated geometric roots in different packets are not silently identified. Compare the [two-shore trace-loss example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca24e21ec97bbb567728d454e9cee0685d1b96c/sources/project11-trace-ideal-marked-three-sheet-tournament.md), where pooling instead changes the local precision even before reconstructing a label.
