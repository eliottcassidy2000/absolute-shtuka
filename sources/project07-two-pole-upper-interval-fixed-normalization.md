# A fixed-normalization upper interval for two-pole shifts

In the [one-sided sharp interval](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f355282a9c7dc85b0c24420611a67b767c21efd2/sources/project07-split-prime-one-sided-denominator-interval.md), let both normalizing poles now have depths d≥e>0. The [weighted-jet example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa4c250454cbec5922e629f9764553e46f77644d/sources/project07-split-shift-weighted-jet-denominator.md) shows loss can fall below k(d+e). Here the entire upper interval
```
[k(d+e), max(k(d+e),(2k−1)d)]
```
is attainable at fixed marked coefficients and shift, including in one global split family for every d≥e. This is not a sharp lower interval assertion.

Let G0=c(UV)^k+ρ U^(k−1)V^k+ρ' U^k V^(k−1) with c a unit and integral ρ,ρ', and use the actual marked shift b=−ρ/(ck), b'=−ρ'/(ck). Positive pole depth implies the residue characteristic divides k. Evaluated at (b,b'), the three terms factor *exactly* as c b^k b'^k (1−2k); the last factor is a unit. Thus the output loses exactly k(d+e) digits: the constant attains this bill and no other coefficient exceeds it, since the support is in the (k,k) rectangle. This holds even when both correction terms are tied with the leading monomial at the constant.

If (2k−1)d>k(d+e), necessarily d>e. Add a term of valuation t times U^(2k−1) and a conjugate term of the same valuation times V^(2k−1). Whenever 0≤t<(2k−1)d−k(d+e), its constant contribution of valuation t−(2k−1)d strictly beats both the base constant and the other pure-power term. No shifted coefficient exceeds this loss, which therefore traverses the entire strict upper part of the interval.

For example realize this simultaneously at the two primes over 7 in Q(sqrt(2)): take k=7^d, c=1 and ρ=(3+sqrt(2))^(d−e). At the place sqrt(2)≡3, ρ is a unit and ρ' has valuation d−e, so the two pole depths are (d,e). Add the symmetric term 7^t(U^(2k−1)+V^(2k−1)). Conjugation interchanges the two computations, so they give the same loss. All original coefficients and the marked normalization are integral before shifting; the opposite slopes of the conjugate coordinates have unit difference at 7.

The lower side still calls for the full marked weighted jet. This result separates an algebraic baseline (the tied triple gives a unit) from genuine cancellation caused by additional lower-degree terms.
