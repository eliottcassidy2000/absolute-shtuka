# A quadratic needs genuine fixed-axis multipliers, and degree three is sharp

Let F=X²+XY+Y², f=t²+t+1, D=t∂/∂t, and H=H_p the first carry. This is an exact support test for the [prime-independent fixed-axis repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97d3a7736da138f24e136d40dffc21aafc5c37b7/sources/project11-roth-prime-independent-fixed-axis-carry-repair.md). No finite bank of constant integer combinations of Euler jets is asserted impossible; the obstruction below is to **one scalar fixed combination** repairing every unit slope at all sufficiently large good primes. Allowing polynomials in the powered head suffices. In the order-two bank their minimal common degree is exactly three, and this concrete combined mark fits the known outer multiplier window.

## The degree-three repair

Set L=tf′/f and define

    N1 = f·(t²+4t+1)       = 1+5t+6t²+5t³+t⁴,
    N2 = 1+7t−7t³−t⁴.
    A  = 50+13t−54t²−8t³,
    B  = −32−39t−38t²−8t³.

Then DL=tN1/f³, D²L=tN2/f³, and A N1+B N2=18. Define

    J=H+A(t)^p DH+B(t)^p D²H.

The Euler derivative satisfies DJ=−18a/f(a)² at each rational unit nonroot a, by DH=f^p(L^p−L) and D^(j+1)H=−f^p D^jL. At a simple unit root, the corrections to DJ have factors f^(p−2) and f^(p−3) respectively, so both vanish for p>3. The uncorrected derivative is (a f′(a))^p, nonzero. One fixed repair works at all unit slopes for every p>3. This also shows why requiring each multiplier to be visibly divisible by f is unnecessary when p exceeds the pole order of the differentiated log derivative.

## No degree-two multipliers for the same order-two bank

Even allowing any coefficient C(t)^p on H does not help at nonroots, because DH vanishes there. The effective numerator, after removing t and the fixed denominator f³, is A N1+B N2. If deg A,deg B≤2, its degree is at most six. For a repair good at all sufficiently large primes this polynomial must be a nonzero scalar times t^a f^b: any other irreducible factor has roots not at the axis or f=0 and gives a bad rational residue slope at infinitely many good primes.

Here and below the last assertion only needs Schur's elementary observation. If a nonconstant integral factor g had only finitely many prime divisors of all its values, take P to be their product and an m with g(m)≠0. The integer polynomial g(m+g(m)P n)/g(m) is 1 modulo every prime dividing P, and eventually takes values of absolute value greater than one. This contradicts the supposition. Finitely many primes dividing resultants with t and f can be discarded.

The coefficient functional (8,−2,1,−1,1,−2,8), on degree ≤6, kills N1,N2 and each of their shifts by t,t². On the possible outputs t^a f^b (a increasing from zero) it takes the following values:
    
    b=0:  8,−2,1,−1,1,−2,8
    b=1:  7,−2,1,−2,7
    b=2:  6,−3,6
    b=3:  9

None vanishes. This proves the sharp lower bound for the two-jet bank. It does not assert that degree three is minimal if higher orders with nonconstant multipliers are also admitted.

## Constant coefficients fail even with unbounded fixed order

For one fixed scalar combination of Euler jets, let P(D)=Σ_(j≥1) b_j D^j be its nonzero positive-order part, of degree m. At a rational nonroot the derivative of that combination is −f^p P(D)L. Each of the two roots of f is simple and nonzero; L has a simple pole there, and the highest Euler derivative gives pole order m+1 at each, with no cancellation from lower derivatives. At 0,
    
    L=t/(1−t)−3t³/(1−t³),

so every positive Taylor coefficient is nonzero. At infinity L(t)=2−L(1/t), with the same property. If P(D)L has orders a,b at 0 and infinity, then P has the distinct roots 0,1,…,a−1,−1,…,−(b−1). Hence a+b≤m+1. The two poles have total degree 2(m+1), so at least one zero lies on the nonroot torus, giving infinitely many bad reductions by the previous argument. If P is zero the entire nonroot derivative is already zero. This separates selecting one constant combination after p from choosing it once for all p.

## The explicit combined mark fits the quadratic source window

Use the [original outer multiplier window](https://github.com/eliottcassidy2000/math/blob/deb074f83b79a0b0c8addc7af737a3dab3bd13b6/research/absolute_shtuka_roth_original_terminal_full_multiplier_window_20261215.md). Homogenize all coefficients at degree three: the coefficient on H is Y³ and the other two are the homogenizations of A,B. At Witt depth n the coefficients are evaluated in the same powered heads as the named carry jets (the pth powers in the length-two formula become the matching higher Frobenius powers). Use D²=E₁+2E₂, where E_j are the diagonal Hasse operations. The normalized ordinary charge of the combined mark is at most 5+2/p<6, not the sum over the three terms. Since the actual τ_X,τ_Y≤(1+s/4)λ and τ_Z≤2(1+s)λ in this quadratic case, its discounted charge is at most 12(1+s)λ≤24λ. The ordinary window is h+8(d+2). Its discounted window is at least 3hsλ; using e=32nd²(t+1), n≥2, h≥e² and K+e≤d(n+2)(e+1) gives hs≥16 at d=2. Both charges fit. Multiplication by the existing unit denominator, in the two original outer branches, therefore admits the **one** combined mark with the same prime and caps for these parameters. Its coefficient list is fixed before selection. This is not a claim that the value of the mark itself is always nonzero, or that the quadratic example supplies global descent for arbitrary F.
