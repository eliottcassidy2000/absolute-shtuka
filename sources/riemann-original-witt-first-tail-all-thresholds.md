# Exact simultaneous first-tail counts at arbitrary thresholds

This extends the [small-threshold three-sector slice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee8024b46efd4ea8bc2de6cfc03d20d8ef27661f/sources/riemann-original-witt-simultaneous-first-tail-three-sector.md) and includes [Gauss's integer g=1 slice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ef1197257655b9b909d976a26cd10d49f8c23c3/sources/witt-local-vanishing-three-sector-first-weight-strip.md). Keep p odd, 1<=e<=r<p, arbitrary common raw thresholds G_e=p^m g_e across the three sectors, and weighted degree n<2p in integral source weights. Slot caps are assumed nonbinding. There may be any source depth m+1>=2, since only the first two digits enter this weight window.

Define

    beta  = max(0, max_e ceil(G_e/e)),
    alpha = max(0, max_e ceil((G_e-(e-1)*p)/e)).

Then the exact simultaneous three-sector dimension in degree n is

    max(0,n-3*beta+1) + max(0,2*(n-p)-3*(alpha+beta)+2).

The first term is the head-only kernel. The second is the dimension of the joint tail receipts that can be lifted to a head polynomial. The shear carry can change which head polynomial lifts them, but does not cut the dimension further in this weight window.

## Reduction to two univariate congruences

Write H+X1 A+Y1 B, with the heads X,Y of weight one and the tails X1,Y1 of weight p. If n<p omit the tails. The [pinned monomial valuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md) restricted to these four variables requires the head and unchanged-tail coefficients to be divisible by the shrinking head to order beta, and the shrinking-tail coefficient to order alpha.

Let U=X+Y. In the inverse shear X1=U1−Y1+C(X,Y), the carry C is divisible by U because over odd p Witt negation is coordinatewise ordinary negation. Sector 2 applies the divisibility tests to H+C A and B−A at order beta, and A at order alpha. Together with identity and swap this gives the common divisor (XYU)^alpha for H,A,B (for H use C A and alpha<=beta). Remove it. With b=beta−alpha, write H'=X^bY^b L, A'=Y^b a and B'=X^b b_0. The homogeneous degrees of a,b_0 are d=n-p−3*alpha−b. If d<0 no nonzero tail is possible. For d>=0 one has b<p. Dehomogenize at Y=1 with t=X and u=t+1. The two remaining tests are

    t^b b_0 − a = 0 mod u^b,
    t^b L + C a = 0 mod u^b,

with a,b_0 of degree <=d and L of degree <=p+d-b.

If b=0, both tests vanish and there are 2(d+1) tail directions, as in the formula. For b>0 put k=p-b. Since t^p=−1 mod u^b, the first test is b_0+t^k a=0. The bound n<2p gives d<k, hence the two coefficient sets span disjoint exponent intervals [0,d] and [k,k+d]. If d>=b−1, the first interval alone gives all b jets. Otherwise k+d<p and the exponents are distinct mod p. The first b jet rows have the maximal possible rank min(b,2d+2): up to signs their entries are binomial coefficients of the exponents, with falling factorial polynomials of successive degrees and invertible factorial denominators. The first min(b,2d+2) rows thus give a Vandermonde rank witness. The tail-pair kernel has dimension max(0,2d+2−b).

If the compatible-pair kernel is nonzero then 2d+2>b. Since d<k, this implies k+d>=b−1. This is exactly the degree allowance on L, so every b-jet in the second congruence is attainable by L, independently of what the carry is. If the tail kernel is zero, no lift is needed. The remaining head space is the homogeneous multiples of (XYU)^beta, proving the result.

For p=5, a single e=2 test at raw cutoff 5 gives alpha=0,beta=3. Degree 8 has no survivors; degree 9 has one head direction and one lifted tail direction, agreeing with the integer first-strip replay. The formula does not assert anything about higher degrees, binding slot caps, or the full Lean certificate.
