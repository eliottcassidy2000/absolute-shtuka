# Two-anchor Pareto frontier for arbitrary unit marks and partial precision

Let p be odd, N=p^e | D=p^k, and prescribe the multiplier 1+Dκ mod DN for κ a unit mod N. Retain the exact rational anchors 0 and D and allow all bad primes other than p. Put r=−κ^(-1) mod N in [1,N−1], and R=||r||_N. There is one complete list:

1. First retain **all D/N points** from d=r mod N in 0<d<D, with costs (max(d,D−d),d(D−d)).
2. Next scan the continued-fraction denominators c of r/N with 2≤c≤R. Put s=||cr||_N; reject c divisible by p or gcd(c,s)>1. Retain (cD−s, s(cD−s)) only if its determinant is a new strict record.

In particular there are D/N + O(log N) points, and this combines the [partial-precision progression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26aaa503066ae448b139697521aaad3982c5ec62/sources/two-anchor-prime-power-complete-height-determinant-frontier.md) with the [full-precision exceptional-shell sieve](https://github.com/eliottcassidy2000/absolute-shtuka/blob/391f97d3c05fd509b21344751f62b8df3652b4cb/sources/two-anchor-multiplier-frontier-continued-fractions.md), without a small-multiplier assumption.

**Proof.** Normalize to a=d+Db, d>0 and gcd(b,d)=1. Then b≡κd mod N and p∤ad. A same-sign frame can be replaced by an opposite-sign one at smaller height and determinant: set c=|b|, set b′=−c and choose the representative 0<d′<cD of −d mod cD if b>0 and of d mod cD if b<0. Its congruence and primitivity are unchanged in the required sense, and it has height <cD; comparing with the smallest positive same-sign representative of its original class gives a strictly smaller product of magnitudes. Equivalently, if original d is congruent to u in (0,cD), the new product is u(cD−u), whereas the original is at least u(cD+u).

For b=−1 the heights are all below D, are pairwise distinct (otherwise 2r=0 mod N), and the determinant strictly decreases with height. The best determinant in that shell is R(D−R). For b=−c with c≥2, all heights are ≥D. A possible frontier point must beat that first-shell determinant. If x is its smaller magnitude then x(cD−x)<R(D−R) implies x<R/c by monotonicity on [0,cD/2]. Thus x<N/2, forcing x=s and selecting the unique candidate in the shell. The determinant lower bound cD−1 excludes c>R. Primitivity becomes gcd(c,s)=1, and good reduction means p∤c. The heights of the surviving candidates strictly increase with c.

Write s=|cr−hN| for the nearest numerator h. Primitivity implies gcd(c,h)=1. Since cs<R≤N/2, the error |r/N−h/c|<1/(2c²) makes h/c a convergent by the Legendre criterion used in the linked full-precision proof. This leaves logarithmically many late candidates; keeping strict records is exact.

**Example.** D=729, N=243, r=100 yields three ordinary points (386,132398), (486,118098), (629,62900) and three extra shells c=2,5,17 with points (1415,60845), (3631,50834), (12392,12392). The extra shells are obtained by the stated residue test. The scope is unchanged: restricting the bad-prime reserve may resurrect unrestricted dominated points; no claim is made about general absolute shtuka gluing.
