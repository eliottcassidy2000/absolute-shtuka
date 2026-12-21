# Even the complete pencil can miss a scalar digit on a nonsplit square-zero update

This extends [Gauss's unequal-scale pencil visibility](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4e8fc03fcbc9bc9fcf091943f2ab77d6ba3df1b/research/gauss-wild-pencil-nonsplit-perturbation-exact-smith-visibility.md) from one minor size to the simultaneous sequence of all determinantal ideals. It is a local test for an integral comparison object, not a Skolem or absolute-shtuka theorem.

Let R=Z/p^h, with p odd, n≥3, 1≤k≤floor(n/2) and 0≤s<h. Take the update C to be the direct sum of k copies of the 2 by 2 matrix with p^s in the upper-right position and zeros elsewhere, padded by zero singleton blocks. Its image has a named saturation although the map is nonsplit at s>0. For b=a−X the r-minor ideal of bI+C is exactly
```
 I_r = (p^(sj) b^(r−j) : 0≤j≤min(k,r,n−r)).
```
Indeed, after block decomposition, every nonzero minor is a product of square subminors from individual blocks. A 2-block contributes either no entry, a one-entry factor b or p^s, or determinant b². To use j scale factors one must reserve j different pairs, consuming one row and one column from each and preventing a second selected row or column in that pair. The remaining capacity is n−2j, so r−j≤n−2j is necessary and sufficient; every listed monomial is realized.

**Simultaneous translation law.** Replacing a by a+δ with C fixed preserves every I_r if and only if
```
 v_p(δ) ≥ max(s, h−s, h−v_p(n)).
```
For necessity I_1=(b,p^s) forces d=v_p(δ)≥s. The coefficient of b^(n−1) in the translated determinant (b+δ)^n forces d+v_p(n)≥h. If p does not divide n this already forces δ=0. Otherwise consider I_(n−1)=(b^(n−1),p^s b^(n−2)). Every element has zero b^(n−3) coefficient, so translating the second generator forces s+d+v_p(n−2)≥h. Oddness of p and p|n imply that n−2 is a unit, giving s+d≥h.

For sufficiency, any translated generator with j≥1 has each new coefficient divisible by p^(s+d), hence zero. For the pure generator b^r every term of order at least two in δ vanishes because 2d≥s+d≥h. When 1≤r<n the remaining linear term belongs to I_r using p^s b^(r−1). At r=n it vanishes because p^h divides nδ. The conditions are unchanged by replacing δ with −δ, proving equality in both directions.

In particular, take h=2s and let n be any multiple of p^s with n≥max(3,2k). The nonzero shift δ=p^s preserves the *entire determinantal-ideal pencil*, not just the characteristic polynomial and unmarked Smith list. It also preserves ordinary trace. But on the quotient by the marked saturated image, the induced scalar changes by p^s; the fixed comparison frame sees it immediately. This is the place where the stronger unmarked pencil still cannot substitute for the marked integral lift. The odd-prime hypothesis is used only in the simultaneous necessity step; the displayed minor formula itself holds at p=2.
