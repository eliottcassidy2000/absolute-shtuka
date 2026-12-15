# Two full inhomogeneous free-factor stages need no Witt padding

[Shannon’s addressed recursion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d2ffd8c026d241f75ceefa2fe900af1ba7bbb1a/sources/project11-inhomogeneous-free-factor-sector-recursion.md) gives exact sectors and a padded ordinary outer test. [Euler’s unpadded result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a36750e731be051bcc4ba530b7cbc6dc06c72c69/notes/project11-homogeneous-multistage-sector-descent.md) uses total homogeneity. For **the first two fresh stages**, no padding is needed even with inhomogeneous factors depending on arbitrarily many free variables, provided the triangular split is filtered and the factors are independent of the relation variables. The proof moves some head carries onto the *old* factor using the two weight budgets separately.

Project the relation coordinates to zero as in the addressed recursion. Write T_i=X_(i,0)^B with B=p^(n−1). For an address s with residual head exponents r_i, the normalized unit head weight is Σr_i/B, and the τ contribution is Στ_i r_i/B; higher-digit weights are nonnegative. Denote the first ordinary stage by O₁ and the projected Witt stage-one coefficient spaces by V₁(s). The first-stage ring is relation-free after projection. Apart from the zero-factor case, there is one ordinary LCM L of all first-stage factors, and
```
F in V₁(s)  iff  L divides F,
     deg F + w(s) ≤ k,
     deg_τ F + w_τ(s) ≤ γ₀.
```
The only point needed from the [first-stage LCM theorem](https://github.com/eliottcassidy2000/translations/blob/075bffe51c07aaebc3581633a1f7c7f3c268ee9b/sources/project11_relation_free_first_stage_exact_evaluation.md) is that divisibility plus the two output cuts suffice: each factor quotient automatically has unit degree at most k. The same criterion at address zero describes O₁.

## Exact payment for one old-product term

Take an old coefficient F in V₁(s) and an ordinary multiplier A at address t. Put m=deg A and assume A is nonzero, so m+w(t)≤k. Let C be the coordinates with a carry in s+t, writing r_i/B=α_i and r'_i/B=β_i on heads. The coefficient product after stripping its output address is T^C F A. If it were all charged to A the excess would be the nonnegative integer
```
b = max(0,m+|C|−k).
```
For every i in C, α_i+β_i≥1; hence
```
b ≤ Σ_(i∈C) α_i ≤ w(s).
```
Indeed if b>0 use k−m≥w(t)≥Σ_(i∈C)β_i; otherwise it is immediate. Move the b carries with the smallest τ_i onto F, choosing their set D⊂C. Since 0≤α_i<1 and Σα_i≥b, the integral cost of the b cheapest carries is at most the fractional cost Σ_(i∈C)τ_i α_i, and therefore at most w_τ(s). This follows by filling the cheapest capacities of size one first; any fractional choice of mass at least b has no smaller cost.

Now T^D F is still a multiple of L and satisfies both original ordinary output bounds, so it belongs to O₁. The multiplier T^(C\D) A has ordinary degree at most k. Thus
```
T^C F A ∈ O₁ · P_k
```
term by term, including terms that individually exceed the second fresh output cut and cancel later. Nothing was thrown out of the separate branch equations.

## The second-stage conclusion

Fixed-factor terms in each branch already strip to a factor times a multiplier of degree at most k. Every contribution from the old stage is covered by the preceding payment, and stripping only reduces the fresh output weights. Therefore **every coefficient of every second-stage sector** lies in the unpadded ordinary recursion. Conversely the ordinary second-stage recursion embeds as the zero address using exactly the original stage-one and factor witnesses. Evaluating all sectors at the named Witt point gives the same vanishing test as depth one. No irreducible-ideal assertion is made for the second ordinary stage: that loss of the simple LCM description is exactly why this proof does not continue automatically at stage three.

One small general improvement at all later stages survives: the forgetful outer budget k+d from the addressed recursion can always be tightened to k+d−1 for d≥1 free variables. If any carry occurs, the multiplier address has strictly positive head weight, so its ordinary degree is at most k−1, while at most d heads carry. This is still only an outer test beyond the two-stage theorem.

The result keeps all original free factors and their bounded memberships. It neither handles pivot-dependent old overflow nor shows that the source initially supplies a filtered triangular split or an admissible simultaneous prime window.
