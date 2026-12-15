# Which raw head and lower-digit reads already fit the original Roth window?

The [full outer-multiplier window](https://github.com/eliottcassidy2000/math/blob/deb074f83b79a0b0c8addc7af737a3dab3bd13b6/research/absolute_shtuka_roth_original_terminal_full_multiplier_window_20261215.md) comes from the two named outer branch expressions in [M46983](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M46983.lean#L165-L276). Its admitted multiplier A gives an original row P₀A, not a new factor in the terminal ideal. This note checks what that already admits before considering a compensated move or a carry jet.

## Exact homogeneous raw-head portion of the window

At Witt length n≥2 put P=p^(n−1), and write x₀,y₀ for the **raw**, rather than powered, input heads. Their ordinary normalized digit weights are 1/P, and their weighted prices are τ_X/P and τ_Y/P. The outer-multiplier window has ordinary allowance B₁=k−(5h+e) and weighted allowance B_τ=4h(1+s)λ−2h(τ_X+τ_Y). Its degree-E homogeneous raw-head portion is exactly the span of

    x₀^j y₀^(E−j),  0≤j≤E,
    E≤P B₁ and j τ_X+(E−j) τ_Y≤P B_τ.

This follows monomial by monomial, so unequal marked weights give an interval of j, not a cap on an anonymous rank. It describes the specified sufficient window only, not the full original terminal space. In the large-height source range B_τ≥3hsλ, τ_X,τ_Y≤(1+s/4)λ and hs≥d, s≤1. Thus at E=P **all** E+1 monomials fit: their ordinary weight is one and their weighted price is at most (1+s/4)λ. We can use degree E=P−1 or P without changing the prime, point or original caps. The [original terminal definition](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L52) gives the two separate bounds; the prime selection excludes p dividing xy.

On the formal unit chart t=x₀/y₀, take E=P−1. The common denominator row P₀y₀^E is a unit at the specified point. Dividing the E+1 named row functions by that denominator gives exactly 1,t,…,t^(P−1). These functions form an integral basis over k[[t^P−a^P]] in the formal slope chart at any finite marked unit slope a: expansion at a takes the basis to 1,t−a,…,(t−a)^(P−1) by a unit triangular matrix. The thin-graph chart eliminates output coordinates freely, and multiplying by the same unit does not change this calculation. For a projective packet including infinity, use the homogeneous block of degree E and its x₀-chart at infinity instead of imposing one denominator. Any prescribed complete jets of total length L≤E+1 at distinct projective centers are independent: the homogeneous kernel is divisibility by the product of the defining linear forms to the marked orders. Thus all p+1 prime-field projective **values** fit using E=p≤P, and a complete length-P jet at one finite unit center fits using E=P−1.

## A separate larger relative packet in the lower digits

In the unrestricted formal input chart let X_i,Y_i be the raw digits for 0≤i<n−1. The product monomials in those digits with exponents in {0,…,p−1}, independently for each digit, have total ordinary weight at most

    2 Σ_(i=0)^(n−2) (p−1)p^i/P = 2(P−1)/P < 2.

Their weighted price is at most (τ_X+τ_Y)(P−1)/P < 2(1+s/4)λ. The same source inequalities put every one in the multiplier window. After division by P₀ these monomials are a free basis of the formal input chart over the subring retaining the p-th powers of these lower digits and the two top digits. This comparison base is explicitly **coordinatewise p-th powers**, not the original Lean head-only subspace and not a claimed prime-independent integral chart. After choosing actual centers the same proof uses the basis of powers of the centered digits, by unit triangular changes. This is a relative coefficient statement, not the number of equally cheap Taylor measurements on an unmarked residue value.

## Scope of the distinction

The [first carry and its transverse jets in the original rows](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26b3ad05867960da73e0d038eda322dbc094b777/sources/project11-roth-first-carry-mark-fits-actual-terminal-rows.md) compare *graphic higher marks*, not just ordinary raw coordinates. This packet shows that local expressibility of a raw formal slope basis is not by itself the missing source gate. The open issue is a comparison that intertwines the actual bounded branches, their higher-digit operations and arithmetic heights. Evaluating the named rows at the selected prime gives only their scalar values, does not observe derivatives of the moving point, and does not prove that the considered formal deformation satisfies the actual thickened relation or the same arithmetic selection inequalities. No new uniform bound or cross-prime reconstruction follows.
