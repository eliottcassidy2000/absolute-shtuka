# The rational coatom fiber cap exactly at rank m

In the [rational coatom-erasure model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bec87e52ae4e66a72f1e864b8eb16ec20c959c4f/sources/artin-rational-coatom-all-suborder-multiway-thresholds.md), erase the traces m/p for p in a nonempty set S of s primes and retain the rank and every other divisor trace. At rank **equal to m**, the largest common fiber has size
```
               s+2  if 2∈S,
               s+1  if 2∉S.
```
Here rank m is the size of the operator, not a requirement that its order be exactly m. In particular the first (s+2)-way rational collision is exactly at rank m when the prime 2 is erased. For comparison, the [permutation coatom model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md) has maximum s+1 at its first ambiguous rank m.

## Upper bound

Use the independent random variables X_p=p·Bernoulli(1/p)−1 and integral labels t from the rank-cost formula. Under normalized rank at most 1 the coordinate span is at most one at every odd prime and at most two at 2. If every span is at most one, the preceding Boolean compression proof still applies at equality: a two-coordinate face costs strictly more than 1. Hence there are at most s+1 labels.

It remains to study a span-two axis at 2. Translate its coordinates to 0,1,2, and choose one 0-endpoint and one 2-endpoint. Since X₂ is a fair ±1, choosing the 0-endpoint on X₂=−1 and the 2-endpoint on X₂=+1 gives expectation 1 by itself. Equality of the family cost forces those choices to be pointwise maximizing for *every* value of the odd coordinates (their finite product distribution has full support). Each endpoint is unique: comparing two labels at the same end would require their mean-zero difference on the remaining variables to have one sign everywhere.

Translate to make the odd coordinates of the 0-endpoint zero, and let v denote those of the 2-endpoint. The two endpoint comparisons require |v·X|≤2 on the odd product space. Its full range has length Σ_(p∈S−{2}) p|v_p|, so v is either zero or ±e₃, the latter only if 3∈S. A middle label with odd-coordinate vector z must satisfy both
```
         max z·X ≤ 1,          max (z−v)·X ≤ 1.
```
For any odd-coordinate integer vector, the maximum is the sum of (p−1) times each positive entry and the absolute values of the negative entries. The vectors with maximum at most one are precisely M={0}∪{−e_p:p odd in S}, of size s. Thus middle labels lie in M∩(v+M), with at most s labels. Including the endpoints gives at most s+2. This also gives a rigidity statement: a span-two fiber with full s+2 size has v=0 whenever s≥2, since a nonzero translation cannot preserve the finite set M. Its middle coordinate vectors are then exactly M.

## Witnesses

When 2∈S use labels 0 and 2e₂ as the two endpoints and all labels e₂+z, z∈M, in the middle. They meet the pointwise-max inequalities, so the rank-cost formula realizes them at rank m. When 2∉S, the sub-order (s+1)-way star at rank m−m/∏S can be padded by common trivial cyclotomic blocks to rank m without breaking the collision. For example S={2,3}, m=6 gives a four-way fiber at rank 6, after the first rational triple at rank 5. The result only concerns local rational factors, not global realization.
