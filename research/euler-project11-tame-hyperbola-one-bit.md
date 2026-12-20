# One hyperbola parity detects the last degree in a line-even binary register

The [affine-line OR criterion](https://github.com/eliottcassidy2000/math/blob/a7d5ef287c63b3dfe07d2fb83fecbfe2132f5721/research/project11-tame-line-parity-exact-orbit-syndrome.md) detects degree 30 inside the degree-31 F₃₂ register. Once all the line parities vanish, a different single bit detects degree 30 even inside degree **32**. This works uniformly for q=2^g.

Let f be binary-valued, invariant under simultaneous squaring on F_q², of reduced total degree at most q. Suppose every affine F_q-line has even f-support. Then there is a unique decomposition

    f(X,Y) = f_low(X,Y) + ε Tr_(F_q/F₂)(XY),
    deg f_low ≤ q−2,   ε∈F₂.

For every t with Tr(t)=1 the last bit is read by

    ε = f(0,0) + Σ_(x∈F_q×) f(x,t/x).

Both sums are in F₂. Thus the hyperbola read uses an actual incidence set of points, not a coefficient extraction that presumes access to symbolic polynomials.

## Why only one extra orbit survives

Reduced exponent support is constant along the simultaneous rotation orbits of the two binary exponent words. If a,b have a common set bit, rotate that bit to the highest position. Both exponents then have that position set, accounting for total degree q by itself. The degree cap permits no other set bits in either exponent. Hence among overlapping pairs the only possible orbit is (2^j,2^j), and its sum is Tr(XY). If a,b have disjoint bits, their sum is their OR. The affine-line criterion removes OR=q−1, so these disjoint pairs have degree at most q−2. For q>2 the trace orbit itself is line-even, since its OR consists of just one set bit. The assertion uses g≥2; for q=2 the line-even criterion leaves only constants.

To read the bit, sum over (x,t/x) with t≠0. A monomial X^aY^b contributes t^b if a−b=0 mod q−1, and zero otherwise. The line condition rules out the two exceptional endpoint pairs (q−1,0) and (0,q−1), and the cap rules out (q−1,q−1) for q>2. The low-degree part has no positive equal exponents, since they overlap. Its only contribution is therefore the constant f(0,0). The trace term has constant value Tr(t) along the hyperbola and q−1 is odd. This yields the formula.

In the F₃₂ four-fiber problem, after verifying degree ≤32 and line-evenness, two hyperbola bits from the output functions F,G and one from their product FG certify the entire degree-30 target register. Equivalently use the three independent fiber indicators. Separate traces have zero bits for F and G but a nonzero bit for FG, since the trace-product expansion has exactly this diagonal orbit. Thus this single seam detects precisely why the separate traces do not reach degree 30. The criterion does not construct or exclude every nonlinear F₃₂ solution.
