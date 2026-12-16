# The stabilized local arrow image is a split derivation extension

The [exact different-lag law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7c1ef854846e7993ecefdbb0944303b0b279306b/sources/project03-local-arrow-stabilization-exact-different-law.md) counts the surviving automorphisms at a truncated local ring. At a sufficiently deep base it also determines their group law, not just the cardinality.

Work over the maximal unramified base U in a finite extension K/Q_p, write O=O_K, maximal ideal m, and d for its different exponent in uniformizer units. Put R_n=O/m^n. Choose n≥2d+1 and large enough for the disjoint-ball hypotheses in the linked proof, and N≥n. Set k=min(n,N−d), I=m^k/m^n. Then
```
im(Aut_U(R_N) → Aut_U(R_n))
   ≅ Der_U(R_n,I) ⋊ Aut_U(K).
```
The derivation group is additive, and the action is ordinary conjugation on derivations, (σ·D)(x)=σ(D(σ⁻¹(x))). For a marked uniformizer α, evaluation D↦D(α) identifies the additive group with I. Thus this recovers the q^(n−k) factor per genuine arrow while recording its coordinate-free composition law.

Indeed, compose each surviving automorphism with the inverse of its unique genuine center, as provided by the ball theorem. The resulting maps fix U and send α to α+δ, δ∈I. Since I²=0, the difference from identity is a derivation into I. Conversely any δ∈I is allowed: the linked theorem lifts the corresponding perturbation to R_N. Its perturbation derivation kills I itself. To see this, expand elements of m^k modulo m^n in powers of α of degrees at least k with Teichmüller coefficients in U. Applying D to a term of degree j raises its valuation to at least j−1+k ≥2k−1≥n. So any two such perturbations compose by adding their derivations; the inverse is minus the derivation. Genuine automorphisms restrict injectively and split the projection to their unique centers. This gives the asserted semidirect product without making an additive identification outside the near-identity kernel.

This is local group-level stabilization, not a global gluing or Frobenius theorem.
