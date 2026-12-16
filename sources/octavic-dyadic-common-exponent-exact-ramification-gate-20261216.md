# The generic common-exponent octavic has a dyadic ramification gate

This refines the dyadic constant in the [generic radical comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cf09d4e3e664cf47c9ee606dae8684203b95d97/sources/heraclitus-octavic-common-exponent-return-address-radical-20261216.md), using the same [original common-exponent calls](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L294-L305). It is a necessary local gate, not a claim that every permitted valuation is realized, and not a proof of an absolute shtuka.

Let v be a normalized additive valuation at a prime above 2 outside the coefficient support S. Put e=v(2)>0 and a=v(W). The curve relations for the nonzero parameters X,Y give
`max(|X|,|X|⁻¹)=max(1,|2/W|)`, `max(|Y|,|Y|⁻¹)=max(1,|W|)`
over the local field. Thus on the joint vector `[X²:X⁻²:−2Y²/W²:−2Y⁻²/W²]` one can write the complete normalized valuation profile (subtract the common minimum). Swapping entries within either reciprocal pair is harmless for this profile.

* If a≤0, the list is `(0,0,e,e−4a)`. Indeed X is a unit and the Y valuations are ±(−a).
* If 0<a<e, both X and Y are units. The profile is `(0,0,|e−2a|,|e−2a|)` up to swapping the two pairs.
* If a≥e, the list is `(e,4a−3e,0,0)` after an optional swap. The minimum before normalization is e−2a.

As all four differences are divisible by the common exponent N outside S, either outer region requires N|e and N|4a. The interior region requires N|(e−2a). Moreover the two return formulas force **a even** and **e even** there: use `a=2v(Y+1)` and `a=e−2v(X+1)`. Consequently if e<N then a must lie in the middle, a=e/2, and 4 divides e. In particular a dyadic prime of ramification degree 1, 2, or 3 cannot be outside S when N≥7. More generally any dyadic prime with e<N and 4∤e must be in the coefficient support.

The generic radical argument already charges primes in S through W(S). Every remaining dyadic prime has e≥4, so its total possible additional radical contribution is bounded by `Σ_{v|2, v∉S} f_v log 2 ≤ (d/4) log 2`, using Σ e_v f_v=d. In both the X and W routes of the cited comparison, the term d log 2 can therefore be replaced by (d/4) log 2, or by the exact weighted sum over the named allowed dyadic primes. No change to the height slope or the coefficient-prime multiplier is asserted.

The connection with marked comparison charts is literal here: each individual dyadic norm only sees the outer envelopes. The signed joint valuations retain an e entry in the outer regions and an e−2a entry in the middle, and those different charges impose the ramification filter.

## The ramification-four threshold is locally sharp

Take W=√2, and X=Y with X+X⁻¹=√2−2. Both return expressions give W, and X is a unit. Over K=Q₂(√2), its discriminant is 2(1−2√2). The factor 2 is already a square. The factor 1−2√2 is not a square even in an unramified extension of K: normalize v_K(√2)=1. If u²=1−2√2, the residue of u must be 1. For t=v_K(u−1)=1 the product (u−1)(u+1) has valuation 2; for t≥2 that product has valuation at least 4. It cannot have the required valuation 3. The quadratic extension giving X is therefore ramified over K, and the resulting field has absolute ramification degree 4. There a=v(W)=2=e/2. All four normalized valuations of the tuple vanish, so the local common-exponent divisibility test passes for every N. Here W is not a root of Lw and X,Y are not eighth roots of unity. This shows that the factor 1/4 cannot be improved from the ramification gate alone; it does not construct a global common-exponent example.
