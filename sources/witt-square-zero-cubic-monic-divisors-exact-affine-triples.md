# Cubic monic divisors: exact optimal-ideal count at every odd prime p≥7

Extend the [monic-divisor dictionary and quadratic counts](https://github.com/eliottcassidy2000/math/blob/c8cfb89a456f78b1b9360e37ad67f1a504d79fbb/research/witt-square-zero-optimal-two-digit-monic-divisor-classification.md) to cubic factors and, by complement, degree p−3 factors. For a two-digit square-zero collision, put w=b+1 (2≤w≤p), R=F_q[y]/(y^w) with q a power of p, and d=3. The marked optima are the monic cubics dividing x^p in R[x] and reducing to x³ mod y. Their count is an elementary valuation sum, with one explicitly counted cancellation layer at w=p−1.

## Exact formula

Translate x by one third of its quadratic coefficient. The translation parameter is arbitrary in yR, contributing q^(w−1); its pth power vanishes, so count depressed cubics u³−Au−B with A,B∈yR and u^p=0 in the quotient. For j=0,1,2 let S_j be the monomial support of the coefficient C_j in the remainder of u^p on division by u³−Au−B. Compute the support with the recurrence of remainders F_i=AF_(i−2)+BF_(i−3), starting at 1,u,u², using characteristic p. Define W(a)=(q−1)q^(w−a−1) for 1≤a<w and W(w)=1 (the zero coefficient).

Then the number of optimal marked ideals is

    q^(w−1) * sum W(a)W(b)
     + [w=p−1] (q−1) ((p−5−2[p≡1 mod 3])/6) q^(3w−8),

where the sum runs over 1≤a,b≤w such that ia+jb≥w for every A^i B^j in all three supports. It is valid over every F_q, with no need to extend the coefficient field.

## Why only one exceptional layer occurs

Give A weight 2 and B weight 3. C_j is homogeneous of weight p−j. If 3v(A)≠2v(B), its distinct monomials have distinct valuations, so no cancellation occurs. If either coefficient is zero the same test applies to the surviving monomials. In the other case v(A)=2t and v(B)=3t, and t≥2 makes every coefficient vanish modulo y^w. At t=1 the three coefficient valuations before cancellation are p, p−1, p−2. Thus w≤p−2 passes and w=p−1 needs only C₂(a,b)=0 on the two leading units. At w=p, C₁ and C₂ would both have to vanish on those units. Then the depressed cubic would divide a polynomial u^p−constant, which over the closure is a pure pth power; a depressed cube of a line in characteristic p≥7 has A=B=0. This excludes simultaneous cancellation on the units.

## The exceptional residue count is finite affine geometry

For a,b nonzero in F_q, C₂(a,b)=0 means that the cubic divides a polynomial u^p−c₁u−c₀. It cannot have repeated roots: a repeated root forces c₁=0, which again forces a pure power and a=b=0. For distinct roots r₁,r₂,r₃, C₂=0 is equivalent to

    ((r₃−r₁)/(r₂−r₁))^p = (r₃−r₁)/(r₂−r₁),

by subtracting the two affine Frobenius equations. Thus up to affine change the triple is {0,1,t} with t∈F_p\{0,1}. After centering, A and B are both nonzero exactly when this triple is outside the arithmetic-progression orbit (three t-values, B=0) and the equilateral-ratio orbit (two t-values if p≡1 mod 3, A=0). Indeed the centered roots are r_i−(r₁+r₂+r₃)/3, giving A=(t²−t+1)/3 and B=−(1+t)(2−t)(2t−1)/27 for the normalized triple. The remaining unordered affine classes have six t-values each: the two involutions t↦1−t, t↦1/t generate the usual six transforms, with stabilizers precisely at the excluded values. So their count is (p−5−2[p≡1 mod 3])/6.

For a,b nonzero, the invariant z=b²/a³ uniquely determines the centered scale class; every z∈F_q^× comes from q−1 pairs (a,b), since the powers 2 and 3 are coprime. All exceptional z already lie in F_p from the normalized triples. At w=p−1 each such residue pair lifts to q^(w−3+w−4) possible pairs A,B with valuations 2,3. Multiplying by the translation freedom yields the second term of the formula. This is an affine three-point dictionary, not a statement that a marked tournament triangle is itself an arithmetic root packet.

At p=7 there are no exceptional classes. The counts for w=2,3,4,5,6,7 are q³, q⁵, q⁷, q⁹, 2q¹¹−q¹⁰, q¹³. At p=11 there is one exceptional invariant z=7, giving the extra (q−1)q²² optima at w=10. The two coefficient tests therefore cannot be replaced by just a common lower bound on coefficient valuations. This remains a count of marked finite quotient ideals, not the source absolute comparison.
