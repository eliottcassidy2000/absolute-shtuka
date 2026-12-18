# Exact count of affine Frobenius cancellation packets in every degree

The [cubic cancellation at thickness p−1](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1585646269c9a4a6e28041165509e8f9d1681a6/sources/witt-square-zero-cubic-monic-divisors-exact-affine-triples.md) has a uniform higher-degree census without classifying every affine shape.

Let q be a power of an odd prime p, and 2≤d<p. The number of centered monic degree-d polynomials f over F_q that divide X^p−UX−V for some U≠0 is

    (q−1)/(p−1) × [ binom(p,d)/p
       + Σ_(e|p−1, e>1) φ(e) Σ_(δ=0,1; e|d−δ)
                                     binom((p−1)/e,(d−δ)/e) ].

Here centered means the coefficient of X^(d−1) is zero. The formula includes vanishing intermediate coefficients. It does not count all possible higher-degree valuation patterns.

**Proof.** The roots of X^p−UX−V are an affine F_p line. A centered nonempty d-subset lies on a line through zero: averaging d roots on the affine line gives zero, since d is invertible in F_p. Because d≥2 its linear line a F_p is unique, as the difference of any two roots spans it. Rationality of the polynomial means the q-power Frobenius sends this line and its marked subset to themselves. Thus a^(q−1)=λ∈F_p^×, and in units of a the subset is invariant under multiplication by λ. For each λ there are q−1 solutions for a in the algebraic closure, giving (q−1)/(p−1) distinct lines. Changing a inside the same line just changes coordinates on the subsets. For λ=1, translation acts freely on d-element subsets of F_p, and each orbit has exactly one centered member: translating by t changes the sum by dt. For λ of order e>1, nonzero elements form (p−1)/e cycles of length e, each with sum zero. One can add the zero element independently. This proves the count.

**Thin-box application.** Use a monic centered polynomial over F_q[y]/(y^w) of the form X^d+Σ_(i=2)^d A_i X^(d−i), with v_y(A_i)≥i. Write a_i for the residue of A_i/y^i, assuming w=p−1 and d≤p−2 so all these first digits are present. The remainder coefficient at X^j in X^p is weighted homogeneous of weight p−j. At thickness p−1, it vanishes for j=0,1 automatically and for j≥2 iff the corresponding remainder coefficient of the residue polynomial vanishes. Therefore the condition is exactly that the residue polynomial divide X^p−UX−V. If U=0, the centered polynomial can only be X^d, since the sole geometric root must have d times that root zero. This adds exactly one packet. Every additional digit of the A_i is free: there are q^(Σ_(i=2)^d (p−2−i)) lifts per residue packet. At thickness p, the coefficient at X is now forced to vanish too, and the only residue packet is X^d. Translation, if allowed, gives the independent factor q^(w−1).

Example p=11,d=3: there are 15 centered triples when λ=1, five more for λ=−1, and none otherwise. The formula gives 2(q−1) nonzero packets, plus the zero packet. The arithmetic-progressions account for q−1: they are the centered triples {0,a,−a}, with their unordered factor determining a up to sign. This leaves exactly q−1 exceptional packets with both depressed coefficients nonzero, as in the cubic computation. At p=11,d=4 the same formula gives 4(q−1): 30 identity packets and ten order-two packets. These are rational marked subsets, not necessarily individually rational roots.

The divisor tests separate a Frobenius permutation from its fixed-point count, as in the [quinary corner base-change table](https://github.com/eliottcassidy2000/math/blob/0281ab6cffd0e5c451c53aa2e4b29258b819d91b/research/witt-quinary-graded-corner-base-change-spectrum.md). Here the residue parameter is an affine line, not a projective subline. This is a finite local census, not cross-prime descent.
