# Two shared names cannot improve an untagged Newton bank

Extend the [two-read untagged subset-sum model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5f6efa4bc01fdb6931ff2fa9a464a50800d48b54/notes/project04-named-newton-two-untagged-reads-zonotope-budget.md) to any number M of numbered reads, still untagged and at equal native block rank d. A name is shared if its multiplicity vector has more than one nonzero coordinate. If **at most two names are shared**, the best total rank is exactly the best disjoint binary partition, for every g and M. The same lower bound holds coordinate by coordinate against some disjoint assignment: it therefore also proves the optimal peak rank under the same restriction.

## Statement

Write g=Mq+b with 0≤b<M. The optimum total rank is
```
d [ (M−b)(2^q−1) + b(2^(q+1)−1) ].
```
The minimum largest read is d(2^ceil(g/M)−1). In particular a genuine coded saving of any kind against the balanced partition needs at least three shared names. These statements use the Newton polygon model with equal-rank blocks, not fractional tags or different comparisons.

## Proof: separate four translations of a product

Let S_j be the total multiplicity in read j and let p_j be the number of its unshared names. Their subset sums form a Cartesian product A_1×⋯×A_M with |A_j|=2^p_j, since otherwise the full register is not injective. Each subset of the shared names gives a translate of this product. Injectivity is precisely pairwise disjointness of these translates. Two products are disjoint if and only if **some** coordinate projections are disjoint.

For one shared name u, the zero and u translates must have disjoint projections in some read j. Its coordinate interval of S_j+1 integer sites therefore holds 2|A_j| sites from these two copies. Assign that name to read j in the disjoint comparison. With two names u,v, consider the two nonempty sets of reads that distinguish the zero translate from the u or v translate, respectively.

- If they have distinct representatives, charge one extra subset bit to each of those two reads.
- If they do not, both sets equal the same singleton, say j. In read j the four product projections are translates of A_j by 0, u_j, v_j and u_j+v_j. If all four are pairwise disjoint, charge two additional subset bits to read j. Otherwise pick a pair overlapping in read j. That pair is disjoint in some other read h by injectivity. Read h has room for two whole copies of A_h, while read j has room for two whole copies of A_j using the zero and u projections. Charge one bit to each.

In every case the charges e_j sum to the number of shared names and give S_j+1≥2^(p_j+e_j) individually. Thus a disjoint binary bank assigning p_j+e_j names to read j is no larger in any coordinate. Balance those counts to minimize either sum or peak, and realize them directly with powers of two. This does not use positivity beyond keeping every projection in its [0,S_j] integer interval, and it works with arbitrary overlap supports of the two shared columns.

The theorem leaves the case with three or more shared names open. It is a necessary structural barrier for beating the disjoint partition by coding, not a claim that such a saving exists.
