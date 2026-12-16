# Project 07: conjugation forces a parity law in the inverse Smith bill

The [combined affine operator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1caae1629d717c9f768a0460da4f3d9e548a4dc8/sources/project07-combined-affine-frame-smith-spectrum.md) involves (β,β′) and δ, the slope difference. Here impose the actual source symmetry β′=τβ and δ=a−τa. The valuation of β′−β is no longer a freely adjustable parameter at an invariant ramified place.

Let E/F be a ramified quadratic extension of local fields, normalize v_E with value group ℤ, choose a uniformizer π of E, and write r=v_E(τπ−π) (the different exponent). Then O_E=O_F+O_Fπ. In fact the two terms of u+zπ for u,z∈F have opposite valuation parity, so they cannot cancel; the valuation criterion also gives this equality of rings. If d=−v_E(β)>0 and t=v_E(τβ−β)+d, then:

- d odd: t=r−1 exactly.
- d even: t takes precisely r,r+2,r+4,… or ∞.

Indeed η=τβ−β=z(τπ−π). If d is odd, zπ must realize −d, so v_E(z)=−d−1. If d is even, u realizes −d and v_E(z)≥−d, with v_E(z) even or infinity. Conversely choosing u and z with those valuations realizes every stated case. For the source slope, v_E(δ)=s=r+2j for some j≥0, provided a is integral and δ≠0, since the same formula applies to its π-coordinate.

The exact degree-one Smith spectrum from the combined ledger becomes (−d, L, s+d−L) with L=min(d,s,t). In particular, **at odd pole depth the inverse bill is forced**, namely D·(s+d−min(d,r−1)) on all polynomials of degree ≤D. At even pole depth the available middle exponents are exactly the truncations min(d,s,r+2j), j≥0, plus the endpoint min(d,s). Both tame and wild quadratic ramification are covered. For tame ramification r=1, an odd pole gives the full inverse bill D(s+d), whereas an even pole saves at least D. The dyadic different can force a saving even at an odd pole.

These are actual possibilities for the source-style shift in the local chart when the valuation of its integer k is at least d: take the two named coefficients ρ=−ckβ and τρ, with c a base-field unit, and take the leading term c(UV)^k. The hypotheses make both coefficients integral. This prices the integral comparison operator, not the denominator of every marked polynomial and not a global gluing theorem.
