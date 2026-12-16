# Fixed-reserve two-anchor gluing by multiplicative shortest paths

The [continued-fraction frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/391f97d3c05fd509b21344751f62b8df3652b4cb/sources/two-anchor-multiplier-frontier-continued-fractions.md) minimizes with all bad primes allowed away from the marked anchors. With a prescribed reserve, simply filtering its candidates can lose every feasible answer. Here is an exact algorithm for that remaining sector, with no integer-height cutoff or enumeration of the full box of prime exponents.

Use the [primitive two-anchor coordinates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md). The anchors are 0,D; the modulus is M=DN, with N supported on the primes of D; the mark is the unit τ=1+κD mod M. The reserve Q consists of primes not dividing D. Write a=σA and d=B, where σ=±1 and A,B are positive coprime Q-smooth integers. The whole admissibility test is A ≡ σ τ B mod M. Then c=(a−d)/D is integral and the costs are H=max(A,B), J=AB. In particular c has absolute value at most H for D≥2.

## Determinant alone: one finite graph, no support partitions

Work in (Z/M)^×/{±1}. From any residue class x put edges to qx and q⁻¹x for q in Q, both of multiplicative cost q. Start at 1 and use shortest paths with integer products, not rounded logarithms. The least path product to [τ] is exactly the least determinant. Indeed every frame gives a path by its signed prime exponents. Conversely, a least-cost path never uses both signs of the same prime: delete one of each, preserving the final class and strictly reducing its product. Thus its path product is the determinant of a primitive frame. If [τ] is unreachable, there is no frame. Dijkstra works because multiplying by q>1 increases every positive cost.

## Whole frontier: one residue table per reserve subset

For each subset S⊆Q store f_S(x), the least S-smooth positive integer of unsigned residue x modulo M. It is the multiplicative shortest path on (Z/M)^× using only edges x→qx with q∈S. An unreachable entry is infinity. For every partition S,Q\S, every residue y reached in the second table, and both signs σ, pair
```
B = f_(Q\S)(y),  A = f_S(σ τ y).
```
Keep the finite pairs, compute (H,J), and remove dominated costs. This gives the exact full frontier. All pairs constructed this way are coprime since the prime supports are disjoint. Conversely every frame distributes its primes across some such partition (arbitrarily assign unused primes). Replacing its two parts by the least products in their own residues keeps the mark and primitivity and lowers both costs unless the parts were already minimal. That proves both directions and explains why unsigned residues must be kept in these two tables even though the determinant-only graph can quotient by sign.

With s=|Q| and V=φ(M), there are at most 2^s V stored entries, at most 2^(s+1)V candidate pairs, and each table or the determinant-only graph can be computed on reachable vertices only. For example a binary heap uses O(sV log V) integer operations per table, counting product comparisons but not their bit complexity. A shortest path is simple, so the integer labels have at most V log₂(max Q) bits for nonempty Q. This improves the dependence on the reserve orders compared with their full product, not the dependence on a very large modulus. Traversing the graph is exact even when a globally dominated frame becomes nondominated under the reserve.

## Example: filtering the unrestricted frontier gives nothing

Take D=N=11, κ=2 and Q={2,3}. The unrestricted continued-fraction list has only its two endpoint costs (6,30) and (21,21); both fail this reserve. The **fixed-reserve** frontier is instead:
```
(H,J)       (a,c,d)
(27,432)   (16,-1,27)
(144,144)  (144,13,1)
```
Here even the same-sign frame is essential. Its replacement in the unrestricted dominance proof has |a|=142 and d=1, with determinant 142: the prime 71 is forbidden, so that argument cannot discard the reserve optimum. With Q={2,5} the complete frontier has just (16,80), at (a,c,d)=(5,−1,16).

The residue algorithm was independently compared against literal coprime smooth numerator/denominator enumeration through height 750 in 270 instances with 3≤D≤31, N∈{1,D}, κ∈{1,2,3}, and reserves drawn from {2,3,5}. The [bounded-lift card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md) supplies the analogous distinction between a residue path and its integer cost. Here coprimality is a separation of prime supports, so the two paths can be minimized independently only *after* that separation. These algorithms glue two fixed rational anchors and their finite mark, not general shtuka data.
