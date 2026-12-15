# Exact graph discounts for donor-linear Roth lanes

The [cheap named vertical lane](https://github.com/eliottcassidy2000/math/blob/20ce449d0584d2cb4510f373303ece2f54abdeb9/research/roth_binomial_lowest_weight_vertical_lane_named_clearance.md) avoids multiplying all split-branch factors. Can that substantially lower the cost of a marked axis factor at the terminal graph? For the clean binomial, **all donor-linear lanes** admit an exact ceiling, even under nonlinear presentations in both output digits. This extends the separate [ceiling for the split-branch product](https://github.com/eliottcassidy2000/math/blob/48964849e0fca1d425b9fb3762d81f05266a11f6/research/absolute_shtuka_roth_marked_first_witt_product_exact_discount_ceiling_20261215.md).

## Statement and exact criterion

Work over a field of odd characteristic p>d, with F=x^d−y^d. Let G be the first higher output in the [released length-two graph](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116). Write z=F,w=G, use balanced weights a,a,pa,pa for x,y,u,v and c,pc for z,w, and let Δ=da−c>0. For an input-homogeneous, nonzero donor-linear expression Q=A(x,y)u+B(x,y)v, let k be the largest common power of F in A and B and set Q₀=Q/F^k. The exact maximum discount relative to the visible input degree times a is

    (k+1)Δ if Q₀ belongs to (F,G),
    kΔ otherwise.

In particular every primitive donor-linear lane can spend **at most one** output discount. For the named lanes x^s y^t H_b in the cheap-lane calculation, k=0; their first discount is attained exactly at its published axis-clearance cutoff. Even above that cutoff they cannot buy a second discount.

## Proof through the full higher-donor fiber

Use a splitting field, set y=1 and write T=x. Near any root ρ of f(T)=T^d−1 the coefficient f'(T)^p of u is a unit; hence G=0 expresses u as U(T,v). At T=ρ the mixed carry vanishes, so U(ρ,v)=ρ^(p mod d)v. Differentiating the first-Witt formula gives U'(ρ,v)=−ρ^(p−1)≠0: the powered-head terms are derivative constants, and the carry derivative there is ρ^(p−1) f'(ρ)^p. In particular the derivative is **independent of v**, not identically zero after eliminating u.

Because Q₀ is primitive, its two head coefficients cannot both vanish at every branch. Pick one branch where at least one is nonzero. If the graph restriction of Q₀ there is not identically zero in v, its normal order is zero. If it is zero then its u coefficient must be nonzero (otherwise both would vanish). Differentiating Q₀(T,1,U(T,v),v), its constant term in v is A₀(ρ,1)U'(ρ,v)≠0. Thus its normal order is exactly one. Since F has a simple root there, Q has order at most k+1 on G=0. In particular it is not in (F^(k+2),G).

Any homogeneous presentation with discount at least (k+2)Δ would substitute to (F^(k+2),G): monomials using w already belong to (G), and every other monomial would need at least k+2 copies of z. This gives the universal upper bound. A presentation with discount at least (k+1)Δ analogously forces F^k Q₀∈(F^(k+1),G). Since gcd(F,G)=1 (every branch of F has a nonzero linear donor coefficient in G), F is a non-zero-divisor modulo G. Cancel F^k there to obtain Q₀∈(F,G). Conversely homogeneous membership Q₀=F P+G R gives z^k(zP+wR), saving at least (k+1)Δ. The literal z^k Q₀ always saves kΔ. These arguments work back over the base field by faithful field extension and homogeneous linear ideal membership.

## Products and actual cap

For any product of m primitive named lanes, with nonnegative marked axis powers, the normal order on G=0 is exactly m at **every** split branch: each lane has a monomial u coefficient nonzero there, and vanishes on the branch. Even arbitrary nonlinear output expressions therefore save at most mΔ. The saving is attained whenever the axis powers can be allocated to the m named factors so each clears its own published cutoff. This does not assert that every allocation above a total threshold works; the two marked axes can carry different costs.

For the exact cheap primitive lane of head degree e the residual price above the marked axis weight is a(p+e)−Δ>0, since Δ≤da and p>d. Attaching it, or such cleared products, to both stage-two factors cannot put that restricted sector below the [released two-factor cap](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L70). This conclusion is for the clean binomial and the indicated expressions. It does not rule out a nonzero stage-one output, expressions mixing nonlinear donor degrees before factoring, or higher Witt levels. In particular it does not test membership in the actual bounded auxiliary spaces.
