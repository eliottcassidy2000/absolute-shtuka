# The last positive branches cost a half-field in adaptive pencil reads

The [higher-genus pencil decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78020b7b9ad92fdf84592b88f086c8d7d07f1d46/sources/project04-higher-genus-pencil-jets-fixed-versus-adaptive.md) and the [all-genus lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c0452dcb5b2e999879ca489ae4ad75014338ff5/sources/project04-thick-pencil-all-genus-fixed-adaptive-orders.md) leave a second-order gap. For the final unknown digit after an off-canonical residue, the budget is at least q²+floor(q/2) for q≥3 and g≥4. It is not enough to count the branches on the all-negative spine: the late positive branches still need enough time to decode.

Put r=g−1, s=q^(r−2), u=q^(r−3), so s=qu. The unknown digit fills affine F_q^r. Each nonconstant query asks membership in a codimension-two affine flat. This includes the allowed canonical pencils but relaxes the geometric restriction on which flats can be queried. Queries evaluating below the known parent digit have a constant answer. Since this is the final digit, answers that reach it are binary.

On the all-negative spine of a decision tree with B queries, let S_i be the points whose first yes is on query i. They lie within the queried flat, so |S_i|≤s. Conditional on this yes, any later *nonconstant* query intersects that flat in at most u points: if it contained the whole flat, the two flats would coincide and the query would be constant. Follow the all-negative spine of the conditional subtree; its affirmative branches can each remove at most u points, and its terminal negative branch can contain at most one. Therefore |S_i|≤1+(B−i)u. Empty or premature spines can be padded for the count. Thus any working decoder obeys

    q^r ≤ 1 + Σ_(j=0)^(B−1) min(s,1+ju).

The elementary capacity bound alone ensures B≥q²−1, so B≥q. Exactly j=0,...,q−1 have 1+ju≤s. Summing gives

    q²s ≤ 1 + (B−q)s + q + u q(q−1)/2,
    B ≥ q² + ceil((q+1)/2 − (q+1)/(qu)).

For q≥3 and u≥1 this implies q²+floor(q/2); for higher r the explicit rounded bound can be stronger. In particular in the unrestricted affine model at r=3 the lower is exact at q=3,4: the budgets are 10 and 18. The upper construction there reads an ordered pair by q²−1 singleton-pair tests, then the last coordinate with q−1 tests reusing one fixed coordinate. The same upper holds for actual genus-four pencils whenever the anchored valid basis exists; the small-q exact examples concern the unrestricted model only.

This strengthens the final-digit estimate, not the coefficient of every digit in a multi-digit valuation tree, since a yes at an earlier digit may reveal further digits. No global arithmetic comparison is used.
