# A valuation fence survives every degree window of the Lean carry gate

The [two-term spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7d0afc57acbbb92bf39d37c24de99e4a6ae8c52/sources/bombieri-lang-coefficient-gate-rational-spectrum-multiplication-table.md) applies when D≤g<2D for X=t, Y=ct^D. There is a different obstruction for **any** degree g≥D, including windows where three or more equal-exponent monomials can cancel. For a rational nonzero c and H=2^g, every prime ℓ must satisfy
```
|v_ℓ(c)| ≤ 2 floor(log_ℓ(H−1)).
```
In particular no prime ℓ≥H may appear in its reduced numerator or denominator, regardless of the number of terms in the relation. These bounds are sharp on single-prime powers: for c=±ℓ^j, the ℓ-fence is also sufficient. They are necessary, not asserted sufficient for a general rational c.

Fix an algebraic closure of the ℓ-adic field and one embedding of the coefficient number field. For a nonzero gate-admissible coefficient α, choose its bounded integer witness and strip off any power of the variable, so its leading and constant terms are both nonzero and each has size ≤H−1. Put k=floor(log_ℓ(H−1)). If v_ℓ(α)>k, the constant term of the witness has valuation at most k and every nonconstant term has strictly higher valuation. If v_ℓ(α)<−k, the leading term is the unique term of least valuation. Both contradict vanishing. Therefore every α has valuation in [−k,k] in this same embedding.

After evaluation, collect the purported relation by the exponent of t. A nonzero block is a sum of terms α_j c^j at distinct j. If v_ℓ(c)>2k, their valuation intervals [jv_ℓ(c)−k,jv_ℓ(c)+k] are disjoint and strictly increasing with j; the first term cannot cancel. The negative case is identical with reversed order. This works for any size of block. For a single prime power with |j|≤2k, split its exponent into two parts of size at most k and use the corresponding two rational coefficients in the ordinary carry binomial (swap them for negative j, and allow signs). This is the actual individual-coefficient model, not a bound on mixed carries or the global source height.
