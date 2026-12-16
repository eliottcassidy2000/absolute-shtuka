# Exact odd ramification of the global even octavic return family

This extends the [even-return dyadic classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md) to every odd place. Let beta be an even integer, W+2/W=beta, K=Q(W), and take the full comparison field F=K(u,v) with
`u²=1−4/W,quad v²=1−2W,quad Δ=beta²−8,quad δ=9−2beta=u²v².`
The cited construction gives the global Galois degree D=4 or 8. This note classifies the field term in the octavic height inequality for this family; it is not a global height estimate with bounded field discriminant.

At any odd prime W is an integral unit: it and 2/W are roots of a monic integral polynomial and have product 2. Thus both radicands are integral. Since F/K is obtained by two square roots, it is ramified at an odd prime over K iff at least one radicand has odd valuation there; in that case the relative ramification degree is 2. This follows from the squareclass of a unit at odd residue characteristic (the quadratic extension it defines is unramified or trivial), applied also to the ratio if both valuations are odd.

## Away from 7

`4Δ = 49−δ(2beta+9).`
An odd prime l≠7 dividing δ never divides Δ. Over such an l, K is unramified and at most one of the two radicands can be nonunit: simultaneous vanishing requires W≡4≡1/2, hence l=7. The nonzero valuation is precisely the valuation of δ over Q. If l∤δ the relative extension is unramified, and K itself is ramified iff the valuation of Δ is odd. Therefore away from 2 and 7, the absolute ramification degree is 2 exactly at l dividing the odd squarefree part of Δδ, and is otherwise 1. The corresponding discriminant exponent is D/2 or zero.

## The collision at 7

Put m=v_7(δ). If m=0, the same test on Δ works. If m≥1 then both radicands vanish at all primes of K over 7, since beta≡9/2 gives the double residue W≡4≡1/2. Their valuations are the valuations of W−4 and W−1/2, whose difference has valuation e(K/Q_7). Their sum is e(K/Q_7)·m.

* **m=1.** The displayed identity gives v_7(Δ)=1. Hence K is ramified and the two positive valuations sum to 2, so both equal 1. The absolute ramification degree is 4.
* **m=2.** If K is split or unramified, the two positive valuations sum to 2, so both equal 1 and the relative extension has ramification degree 2. If K is ramified, the valuations sum to 4 and the two differences differ by an element of valuation 2. One cannot be <2 without both being equal to 1, so both are 2, and the relative extension is unramified. Either way the absolute ramification degree is 2.
* **m≥3.** The identity gives Δ=(49/4)(1+7·z) with z integral at 7, so Δ is a local square. Thus K splits. The valuations sum to m and their terms differ by valuation 1. Exactly one valuation is 1 (if both were greater than 1, so would the difference). Therefore the absolute ramification degree is again 2.

These extensions at 7 are tame (their ramification degrees are powers of 2). The exact exponent of 7 in the absolute discriminant of F is therefore 3D/4 when m=1, D/2 when m≥2, or when m=0 and v_7(Δ) is odd, and zero in the remaining case. Together with the cited dyadic exponents 8, 16, or 12, this gives the full absolute discriminant from ordinary prime factorizations of Δ and δ.

Examples: beta=4 gives discriminant 2^8. Beta=8 has δ=−7 and discriminant 2^16·7^6. Beta=−20 has δ=49, D=4 and discriminant 2^8·7². Beta=2 has discriminant 2^12·5^4. The prime 7 demonstrates why a single squarefree product cannot stand in for the two marked radicands: its overlapping zeros have a different ramification law.
