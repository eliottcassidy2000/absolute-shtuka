# Ramified unequal prime-power Hermite denominators: the complete upper digit hull

Extend [Shannon's equal-power wild Hermite staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f88048585b9f3dc8a4b7d5e9f64942987f050748/research/shannon-project03-wild-hermite-kummer-precision-staircase.md) and Gauss's unequal-power integral-depth endpoints (Slack 1797918348.911719). The fractional collision depths in a ramified field now have a complete finite list of possible optimizers, not just the unramified endpoints. This is a local numerical Smith-exponent input, not a global absolute-shtuka construction.

Let a=p^r>=b=p^l with r>=l>=0, two distinct nonzero integral roots alpha,beta, and v(p)=1 on their finite p-adic extension. Put t=v(alpha-beta). If v(alpha),v(beta)>=t, the ordinary inverse contribution on shore alpha is exactly

    b*t+(a-1)*v(alpha)+v_p((a-1)!),

and symmetrically at beta. This follows by taking u=0 in Heraclitus's local formula: trade one step from j to u, and the linear term, factorial term and subtracted nonnegative binomial valuation cannot raise the score.

Otherwise, the ultrametric law forces v(alpha)=v(beta)=z<t. Set delta=t-z>0, U=a+b-2, and C=(a+b-1)t-r-l. Then the exact last ordinary Smith exponent normalized by v(p)=1 is

    C + (1/(p-1)-delta)*U
      + max_{x in X} [(delta-1/(p-1))*x + s_p(x)/(p-1)],

where s_p(x) is the base-p digit sum and

    X={p^k-1 : l<=k<=r} union {U}.

In particular equal powers a=b=p^r have only two endpoints and switch at **delta=1/(p-1)**, including the fractional ramified band that was not covered by the earlier sufficient condition delta>=1. For r>l the complete upper hull has the following breakpoints for delta:

    (1-p^(-k))/(p-1)   for k=l,...,r-1,
    1/(p-1)+(r-l)/(b-1)  for the final U segment if b>1.

The last segment is horizontal in digit sum when r=l. When b=1 it is absent. Ties along a first segment may include intermediate multiples (d+1)p^k-1, not only the listed endpoint vertices.

## Derivation of the objective

The exact local score on the first shore, by the marked inverse formula used by Shannon, is

    max_{u+j<=a-1} [(b+u)t+j*z+v_p(j!)-v_p binom(b+u-1,u)].

For a fixed u, choose the largest j=a-1-u, since z>=0 and the factorial valuation is nondecreasing. Now a-1 is the all-(p-1) digit vector of length r, so s_p(u)=r(p-1)-s_p(j). Set x=b+u-1=U-j. Legendre gives

    v_p(j!)-v_p binom(b+u-1,u)
      = j/(p-1)-r-l+s_p(x)/(p-1).

Consequently the objective is the formula above with x in [b-1,U]. The other shore gives the same expression but x in [a-1,U], a subset of this interval. Taking both shores therefore exactly gives the full interval maximum.

## The upper digit hull

On [p^k-1,p^(k+1)-1], the line through the endpoint digit sums has slope 1/p^k. Write x=d*p^k+y, 0<=y<p^k, 1<=d<=p-1 away from the first endpoint. If y=p^k-1, digit sum equals that line; otherwise s_p(y)<=k(p-1)-1, strictly below the line after adding d. Thus all intermediate points lie on or below the chord. The slopes 1/p^k decrease as k grows, so these chords constitute the upper convex hull on [b-1,a-1].

For a<=x<=a+b-2, write x=a+y with 0<=y<=b-2. Its digit sum is 1+s_p(y)<=l(p-1)=s_p(U), whereas s_p(a-1)=r(p-1)>=l(p-1). The entire tail is therefore below the chord from (a-1,r(p-1)) to (U,l(p-1)). That chord has slope -(r-l)(p-1)/(b-1) if b>1, so it follows the decreasing slopes of the earlier hull. Maximizing a linear functional over this hull attains a listed vertex. The breakpoints follow by equating slope plus (p-1)delta-1 to zero.

At equal powers the hull has just one horizontal segment. For its lower-endpoint branch the formula simplifies to a*t+(a-1)z+v_p((a-1)!), and for the upper endpoint to (2a-1)t-r. At delta=1/(p-1) the original j candidates tie precisely when j+1 is a power of p, by v_p(k!)=(k-s_p(k))/(p-1). This distinguishes the two equal costs from the full marked minimizer set.

## Replay

Checked exact integer weighted digit sums over 4,312 parameter combinations p=2,3,5,7, 1<=r<=4, 0<=l<=r, rational delta=num/den in [0,2], den in {1,2,3,4,5,8,12}; the maximum over the full integer interval always matched the listed vertex menu. The all-depth result is the hull argument, not an extrapolation from these tests.

## Three archive mechanisms

- [Centered edge binary Newton polygons](https://github.com/eliottcassidy2000/math/commit/7a0c0a2c92a2b3c9b6888d32bd060d564cd8e083) uses the *lower* digit-sum hull of a central-factorial expansion to identify irreducible dyadic factor degrees. Here the upper hull identifies an inverse-denominator support function; exchanging upper/lower would be wrong.
- [Moved tournament-module weighted Newton polygon](https://github.com/eliottcassidy2000/math/commit/e6926ed81c3a442c463b0f0a62ae85da5a754bfe) evaluates exact grade/valuation slopes and exposes cyclotomic endpoints. Here the same weight-versus-grade operation creates breakpoints at rational collision depths, with an explicit single digit-sum hull replacing the free-algebra factor product.
- [Pascal factorial impulse amplitude](https://github.com/eliottcassidy2000/math/commit/03b94a6a38ffa7b2b4fd2d690614e4749b6ca939) distinguishes total normalized mass from the named forcing position. Here the determinant similarly records total collision mass, whereas the inverse budget selects a digit-marked position. The analytic Pascal asymptotics are not assumptions of this local algebraic proof.

This closes the two-root prime-power ramified optimization. It does not give the multiroot optimal Smith profile or bound a global height.
