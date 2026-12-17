# A carry threshold for pooled prime-power Frobenius wings

The [valuation-two relation lattice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03129a0bb3a5a80114c1e57bb7c35f00b92acadf/sources/project11-pooled-prime-power-wings-non-swap-relation-lattice.md) gives a q+1-wing collision threshold. The sharp threshold survives **all** higher valuations, without computing a new relation basis. When the valuation is one, the odd-prime sector behaves differently: pooled counts identify the profile counts at every degree for arbitrarily many wings.

Fix a prime q and a characteristic p with s=v_q(p−1)≥1. Assume q odd, or q=2 and s≥2, so that v_q(p^k−1)=s+v_q(k). The wing degrees are q^n, n≥1, and the degree inventory is fixed.

**Theorem.**
- If fewer than q wings are present **at each degree separately**, pooled counts identify the multiset of shortest lengths at each degree, even if the total number of wings is arbitrarily large.
- If s≥2, the least total number of wings in an ambiguity beyond equal-degree label permutations is **q+1**.
- For s=1 (q odd), there is no such ambiguity, with no inventory cap.

## Why it is a digit carry, not a pair swap

Write the shortest length as q^h. The possible h are 0, and the positive exponents max(1,n−s+1),…,n. To see this, if b has q-valuation ℓ, then the offset after k iterates has valuation ℓ+v_q(k), since its geometric sum is (p^k−1)/(p−1). The iterate has a fixed point exactly when that valuation reaches min(n,s+v_q(k)). For ℓ≥min(n,s) this already holds at k=1; otherwise the threshold is v_q(k)≥n−ℓ.

Let T_n count active wings (h>0), and let A_n(j) count wings of degree q^n with h>j. The fixed-point deficit relative to the all-inactive inventory in an extension with j=v_q(k) is

    D_j = Σ_(n<s+j) q^n A_n(j) + q^(s+j) Σ_(n≥s+j) T_n.

The cutoff is exact: at n≥s+j every positive h exceeds j, so all active wings in the upper sum contribute. The remaining counts are the lower base-q digits of D_j provided the degree inventories are all <q. The upper coefficient, possibly larger than q−1, is the quotient by q^(s+j). Taking consecutive differences of those quotients recovers T_n for n≥s, and the j=0 lower digits give T_n for n<s. For every j and n this now recovers A_n(j), either from a lower digit or from T_n. Differences of A_n(j) give all shortest-length multiplicities. In particular a failure to recover the multiset at some degree requires at least q wings of some one degree.

For at most q total wings, either every degree inventory is <q, or all q wings are at a single degree. In the latter case, dividing that degree's deficit by its known positive strength at each j directly recovers A_n(j). This proves the total lower bound q+1. To attain it when s≥2, take q wings of degree q and one of degree q². Give the q small wings shortest length q and the big one length one, or give the small wings length one and the big one length q. Because both degrees divide p−1, the two assignments give the same fixed-point counts at every extension: at q∤k both give q², and at q|k both give 2q². The shortest-length multisets differ. This is the first base-q carry in the [weighted-histogram sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb42b6b767ab03195c6fa69542515849478b5fbf/sources/project11-pooled-binomial-wings-unbounded-support-and-named-reads.md), not an inference from the number of observable labels.

If s=1, each degree q^n has just one active profile, with h=n. Then D_j=q^(j+1)Σ_(n≥j+1)T_n for every j, even when q-adic digits carry. The normalized quantities are exactly the tails of T, so consecutive differences recover all profiles without any cap.

**Scope.** Separate or formally marked geometric root packets; no claim about the terminal Witt witness. In the omitted dyadic case p≡3 mod 4 the simple lifting identity fails, and indeed [two unequal degrees already have a swap collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/085e6fd6272052bef6bbe5592c25262ff3bb7396/sources/project11-pooled-two-binomial-wings-sharp-collision-criterion.md).
