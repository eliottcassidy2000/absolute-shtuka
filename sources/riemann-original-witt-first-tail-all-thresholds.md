# Exact simultaneous first-tail counts at arbitrary thresholds

Extend the [small-threshold three-sector slice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee8024b46efd4ea8bc2de6cfc03d20d8ef27661f/sources/riemann-original-witt-simultaneous-first-tail-three-sector.md). Keep p odd, 1<=e<=r<p, raw thresholds G_e=p^m g_e, and total integral source degree n<2p. The full three-sector intersection in this homogeneous component is computed below, with slot cutoffs nonbinding. The argument uses only the first two digits, even if the source has more.

Set

    beta  = max(0, max_e ceil(G_e/e)),
    alpha = max(0, max_e ceil((G_e-(e-1)*p)/e)),
    b     = beta-alpha,
    d     = n-p-3*alpha-b.

In particular beta>=alpha. The head-only contribution is max(0,n-3*beta+1). If d<0 there is no tail contribution. Otherwise b<p, and use the following exact tail dimension:

* b=0: 2(d+1).
* 1<=b<p: put k=p-b and R=max(0,b-k-d-1).
  * If R=0, the tail contribution is 2(d+1)-rho. Here rho=b for d>=b-1; otherwise rho=min(b, |[0,d] ∪ [k,k+d]|), with integer intervals.
  * If R>0, the contribution is max(0,d-k+1-R).

Here tail contribution means the dimension of tail coefficient pairs admitting a compatible head; add the head-only kernel dimension above. Moderate thresholds often give R=0; the R>0 case is an actual carry-induced rank test.

## Reduction to two univariate congruences

Write the polynomial H+X1 A+Y1 B. The monomial value in each adapted sector requires head and unchanged-tail coefficients divisible by its shrinking head to order beta, and the shrinking-tail coefficient divisible to order alpha. Let U=X+Y, and C be the first coordinate carry in the inverse change X1=U1−Y1+C(X,Y). Sector 2 applies the tests to H+C A, B−A and A respectively at U. Since C is divisible by U, these conditions and the identity/swap sector conditions imply H,A,B all have the common divisor (XYU)^alpha. After removing it write H'=X^bY^b L, A'=Y^b a and B'=X^b b_0, where a,b_0 have homogeneous degree d and L has degree n−3*alpha−2b=p+d−b. Work in the chart Y=1, t=X, u=t+1. Polynomial degrees in this chart are upper bounds. The two remaining tests are

    t^b b_0 − a = 0 mod u^b,
    t^b L + C a = 0 mod u^b.

For b=0 there is no remaining test. For b>0, t^p=-1 modulo u^b, so the first congruence is b_0+t^k a=0 and the second can be written L=t^k C a modulo u^b.

If R=0 then deg L=k+d>=b-1, so the second congruence can always be satisfied. The first map has rank b for d>=b-1. Otherwise k+d<p and the available distinct exponents are [0,d]∪[k,k+d]. The first b jet rows on these monomials have full possible rank: after signs and factors r!, the entries are the first b falling factorial polynomials in the exponent, and the exponents are distinct in F_p. This gives rho.

## The nonautomatic carry test

If R>0 then k+d<b-1, so the first congruence is the polynomial equality b_0=−t^k a. It leaves a of degree <=d−k. If that bound is negative there are no tail pairs. Otherwise write a=Σ_i a_i u^i for i=0,...,d−k. The inverse Witt carry in this chart, up to one overall nonzero sign, has coefficients 1/j for u^j, 1<=j<=p−1, by reducing the first Witt binomial divided by p. Hence the second congruence says the coefficients of t^k C a at j=k+d+1,...,b−1 vanish. Its matrix, up to a nonzero scalar, is

    entry(j,i) = k! / product_(l=0)^k (j-i-l).

This is the elementary finite-difference identity for 1/j, applied to (u−1)^k; none of the denominators here vanishes. For an s-by-s minor using the first s columns and any s rows, where s=min(R,d−k+1), multiply each row by product_(l=0)^(k+s−1)(j-l). The numerators in column i become the degree-(s−1) polynomials

    product_(l=0)^(i−1)(j-l) * product_(l=i+k+1)^(k+s−1)(j-l).

They are a basis: evaluation at 0,1,...,s−1 gives a triangular matrix with nonzero diagonal (all differences are strictly less than p). Evaluation at the chosen distinct j's is therefore invertible. Thus the carry matrix has rank min(R,d−k+1), proving the formula. If s=0 the assertion is empty.

Example p=11, alpha=0, beta=9, n=24 is outside the first-tail window and is not covered; the window restriction n<2p is essential. Inside it, for p=11, alpha=0, beta=8, n=21, one has d=2<k=3 so no tail survives. A genuinely nonzero carry constraint occurs at p=13, alpha=0, beta=10, n=26−1=25: d=2<k=3 again gives no tail, while beta=11 at the same n gives d=1<k=2. For an example with available pairs take p=17, alpha=0, beta=14 and n=33: d=2<k=3, so move to beta=12, whence d=4<k=5. In fact the nonautomatic regime can be reduced directly further when n<2p: d=n-p-3alpha-b < p-b=k, so it never has available pairs. The Cauchy calculation above is kept to expose the carry operator in the abstract two-tail-coefficient subspace at larger n; the entire carrier then also has higher-degree tail products and is not evaluated here.

This is a valuation calculation using the pinned source coordinates; no Lean build or full certificate-space dimension is claimed.
