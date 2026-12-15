# An even ramified clock must double under exact-order polarization

This extends the [odd prime determinant-one clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ce92bf00429a2801634a587b6d41fce17e82e8a/notes/polarized-ramified-scalar-seam-20261215.md) and the [simultaneous Smith floor](https://github.com/eliottcassidy2000/math/blob/19f3a253f9eff3255712bd611f05ff0b02f8beda/research/absolute_shtuka_simultaneous_ramified_seams_sharp_smith_budget_20261215.md). The obstruction here concerns **existence** of polarized carriers with prescribed powers, not whether a scalar repair of an existing carrier is integral.

Let K be a characteristic-zero local field containing a primitive eth root ζ, a its uniformizer, and L=K(π), π^e=a, θ(π)=ζπ. Let F be a genuine semilinear cyclic action with coefficient automorphism θ and F^e=I, and let G_i be integral linear automorphisms with
\[
FG_i=\zeta^{j_i}G_iF,\qquad G_i^{d_i}=I,\qquad
d_i=e/\gcd(e,j_i).
\]
Use j_i between 0 and e−1. Put g=gcd(e,j_1,…,j_n), m=e/g=lcm_i d_i. There is a lattice carrier with coefficient determinant det(F)=1 and det G_i=1 for all i precisely when the positive rank is a multiple of **m if m is odd, and 2m if m is even**. This condition does not require the G_i to commute for necessity, and the attaining witnesses can all commute.

## Universal determinant sign

By [semilinear field descent](https://kconrad.math.uconn.edu/blurbs/galoistheory/galoisdescent.pdf), the fixed space W is a K-form of the L-space. Then T_i=π^(-j_i)G_i commutes with F and acts linearly over K on W. For j_i≠0, write b_i=j_i/gcd(e,j_i), so gcd(b_i,d_i)=1. The power relation says (T_i⁻¹)^(d_i)=a^(b_i). The polynomial X^(d_i)−a^(b_i) is irreducible: all roots have valuation b_i/d_i, so the constant term of a monic proper factor over K would have nonintegral valuation. Consequently W is a vector space over its degree-d_i field, and the characteristic polynomial of T_i⁻¹ is exactly (X^(d_i)−a^(b_i))^(r/d_i). Rescale determinants back, using π^(j_i r)=a^(b_i r/d_i). This gives
\[
\det G_i=(-1)^{(d_i-1)r/d_i}.
\]
The case j_i=0 has G_i=I and agrees with the formula. Thus m divides r. If m is even, some d_i contains the full 2-primary part of m, and its sign forces r/m even. Conversely that doubling makes every sign positive. There is no choice of Hilbert-90 representative or integral basis that can change this sign.

## Attainment and fixed sections

In rank m take the coefficient matrix of F to have diagonal ζ^(gt), t=0,…,m−1, followed by θ. Let S be the forward cyclic permutation of this basis. Take G_i=S^(j_i/g). The wrap gives exactly the same scalar comparison as all other steps, all power marks hold, and the linear arms commute. The fixed integral sections have coordinate generator π^(-gt mod e), where the exponent is the least nonnegative representative, so the base-change Smith list is 0,g,…,e−g. The coefficient determinant of F is (−1)^(m−1), and the signs of G_i are those above. Use one block when m is odd, and two identical blocks when m is even; larger allowed ranks are obtained by sums. The fixed-section floor is attained in every allowed rank. For the faithful class j=1 at even e, this says precisely that rank e can carry the integral commutator and its exact order, but cannot be polarized; rank 2e attains all three requirements.

One can instead keep rank d_i in the one-arm even case if willing to change the order mark. More generally replace G_i^(d_i)=I by G_i^(d_i)=λI for a base-field unit λ. The same valuation proof, with a^(b_i)/λ in the binomial, gives
\[
\det G_i=(-1)^{(d_i-1)r/d_i}\lambda^{r/d_i}.
\]
In particular λ=−1 cancels the linear-arm sign at rank d_i when d_i is even; the shift with wrap −1 realizes this for that arm, with order 2d_i, not d_i. This observation does not assert that the active coefficient determinant has simultaneously become one at this smaller rank.

## Reconstruction boundary

The [registered relative-frame archive](https://github.com/eliottcassidy2000/math/blob/3f16122297f2c9d8f24028551dca28a068506a01/research/tournament_ramified_relative_frame_two_mixed_traces.md) already separates individual orbit data from frame comparison. Here the scalar seam only forces a Smith orbit of length m, whereas the actual power equation forces a degree-d_i field action on the same fixed section space. Its determinant recovers a further parity bit. This is an explicit ramified Kummer control, not evidence that the verified Lean proof supplies such a chart. The same calculation applies in towers to each Kummer subextension only after carrying its **actual** power mark through restriction. An aggregate Smith length cannot supply that mark.
