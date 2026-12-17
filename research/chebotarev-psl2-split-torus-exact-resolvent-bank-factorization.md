# Split prime-order PSL₂ resolvent banks are priced by the prime powers of the residual torus

Let G=PSL₂(F_p), with p≥23 prime and a prime ℓ≥7 that divides T=(p−1)/2 exactly once. Let M=T/ℓ. Distinguish all contributing cyclic and Borel (D,I) rows from the split order-ℓ Frobenius calculation: d|T with ℓ|d and k|d/ℓ, with pairs (C_d,C_k) and (U⋊C_d,U⋊C_k), U=C_p. This is an abstract local-pair read, retaining neither the individual Frobenius generator nor a claim that all pairs occur globally.

* The smallest single transitive resolvent has degree (p+1)M.
* If M>1, an optimal bank's largest degree is exactly **(p+1) max(q^a)**, and its least possible total degree is **(p+1) Σ q^a**, indexed by the distinct prime powers q^a exactly dividing M. One bank attains both, by using degree (p+1)q^a for each q. If M=1 a single projective resolvent of degree p+1 suffices.

For p=331 and ℓ=11, M=15: one resolvent needs degree 4,980. Degrees 996 and 1,660 jointly work and achieve both the minimum maximum degree and the minimum total 2,656. The original [p=23 and p=89](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc71eb8dd8e6c6a2b5ba4ff4fa4981744ba90987/research/chebotarev-23-89-minimal-resolvent-order-eleven-local-pairs.md) have M=1 and M=4; there is no split saving there.

## Exact bank condition

Write B_h=U⋊C_h, h|T. Its coset action has degree (p+1)T/h. The projective-fiber calculation in the cited result works here without change. In a Borel pair, each factor above the fixed eigenline has orbit size d'=d/gcd(d,h), inertia size k'=k/gcd(k,h); each affine factor has orbit and inertia sizes multiplied by p. Thus the observer reads precisely (d',k') for that row. In a cyclic pair the off-eigenline orbits have size d and inertia size k, and no ramification is divisible by p; every one of these B_h actions already separates the cyclic rows from one another and from the Borel list.

For a set of such actions the exact criterion is
```
gcd(M,h₁,…,h_b)=1.
```
If some q|M divides every h_i, the two Borel rows d=ℓ and d=ℓq, both k=1, have the same projected labels everywhere. Conversely, for each q|M an h_i indivisible by q gives the full q-adic parts of d and k from that observer alone. The ℓ-part of d is known to be ℓ, and the ℓ-part of k is trivial. This recovers the pair. It uses the relative labels from the same physical row, not a match assembled from independently chosen pairs.

## Optimality of the degrees

By the [prime-field subgroup classification used in the original proof](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n2-p11-p.pdf), every proper subgroup of order at least pℓ is Borel-contained: the possible dihedral and exceptional orders are at most max(p+1,60)<pℓ, and there are no proper subfield groups. In this size range a Borel-contained subgroup contains U (otherwise its projection into C_T is injective), hence is one of the B_h. No competing action of degree at most (p+1)M is therefore omitted, and trivial degree-one actions never help. Actions larger than this cannot improve the maximum or total, because one degree-(p+1)M action already works.

In a bank, clearing q from h_i costs an index T/h_i divisible by the whole prime power q^a. For a single action every q must be cleared, giving the factor M, attained at h=ℓ. In any bank assign each q to one action that clears it. An action that clears several assigned prime powers pays at least their product, which is at least their sum. Summing yields the total-degree lower bound, and the largest assigned prime power gives the maximum-degree lower bound. Separate actions h=T/q^a attain both. The trivial residual case M=1 follows from the smallest Borel index p+1.

The source problem has a genuine marked multiplier beyond these reads. The structural bridge here is exact CRT decomposition of the torus mark: a single quotient has to preserve all prime-power parts, while a bank can cover those parts separately without losing a shared local address. This is not a stronger analytic Chebotarev estimate.
