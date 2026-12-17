# A one-sided critical split-prime window at perfect squares characterizes Dedekind GRH

Fix a finite Galois field L/Q of degree n. For any fixed lambda>1 put

    D(x) = sum_{x<p<=x^lambda, p splits completely} 1/p − (log lambda)/n.

Dedekind GRH for L is equivalent to D(x)>=−C_L,lambda log(x)/sqrt(x) at every sufficiently large perfect square x, for some finite C_L,lambda. Take lambda=exp(n) for the unit-mass threshold. At that exact threshold the uncorrected discrepancy has arbitrarily large normalized deficits on squares unconditionally, and arbitrarily large normalized excesses on squares under Dedekind GRH. For L=Q the two signs on squares are unconditional. We make no uniform discriminant claim and no Lean replay.

## From one window to the retained endpoint

By the fixed-field prime ideal theorem, or by telescoping the O(1/a) hard-window estimate in [the local-germ source](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a087f2b9c9761d1f28473172b98922d4a2c3ca0/research/erh-split-prime-window-logarithmic-error-from-local-analyticity.md), the centered split-prime reciprocal sum R(x)=sum_{p<=x,split}1/p−(log log x)/n−B_L tends to zero. For the latter argument uniformity in the upper endpoint makes the centered sums Cauchy. Use a=log x and r(a)=R(exp a). Then D(exp a)=r(lambda a)−r(a). Along the dilation orbit the exact inverse is −r(a)=sum_{j>=0}D(exp(lambda^j a)), with ordinary telescoping convergence.

A bound at squares implies the same bound for every real x, with a changed constant: between m² and (m+1)², the lower endpoint reciprocal sum changes by O(1/sqrt(x)) by counting *all* integers, and so does the upper endpoint sum since the relative change of x^lambda is O_lambda(1/sqrt(x)). Neither endpoint needs a prime gap theorem. Consequently the one-sided hypothesis gives r(a)<=C' a exp(−a/2), since the sum of lambda^j a exp(−lambda^j a/2) is O_lambda(a exp(−a/2)). The opposite tail of r was not assumed.

## Landau sign test with the Euler factor remainder retained

For Re z>0 let F(z) be the Laplace transform of r restricted to a>=a0>0. Integrate by parts. The Laplace transform of the derivative is the split-prime reciprocal series minus the continuous density 1/(na), plus entire cutoff corrections. The Euler product gives

    z F(z) = (1/n) log [z zeta_L(1+z)] + H(z),

where H is holomorphic for Re z>−1/2. Indeed in log zeta_L(s) all unramified factors other than the first power of a degree-one prime term converge absolutely for Re s>1/2. In a Galois extension degree one means complete splitting away from the finitely many ramified primes, and their logarithms converge for Re s>0. The transform of 1/a on [a0,infinity) is −log z plus an entire function, by differentiation. Branches are continued from the positive real axis.

Suppose there is a zero rho with Re rho>1/2. Take g(a)=C' a exp(−a/2)−r(a), nonnegative beyond a cutoff, and let sigma_c be the abscissa of convergence of its tail Laplace transform. The logarithmic singularity above forces sigma_c>=Re rho−1>−1/2; boundedness of r gives sigma_c<=0. Landau's theorem for a nonnegative Laplace density makes the real point sigma_c singular. The displayed identity is regular at zero (division by z is removable: the numerator extends and r tends to zero, so zF(z) tends to zero on the positive real axis). At any real sigma_c<0 with zeta_L(1+sigma_c) nonzero it continues locally analytically as well. Thus the only candidate is a real zero at beta=1+sigma_c. Approaching from the right, log[z zeta_L(1+z)] tends to minus infinity and the divisor z is negative; F therefore tends to plus infinity. The Laplace transform of g would tend to minus infinity, impossible for a nonnegative tail. This rules out even a real off-line zero, and the functional equation finishes the implication.

Conversely Dedekind GRH gives psi_L(x)=x+O_L(sqrt(x) log²x) by the prime ideal explicit formula; see §2 of [Hathi–Lee](https://arxiv.org/abs/2112.02166). Removing higher powers and higher residue degrees costs O_L(sqrt(x) log²x) or less. Partial summation against 1/(x log x) yields R(x)=O_L(log(x)/sqrt(x)), hence the desired lower window bound.

## The exact threshold actually oscillates under GRH

Let P_L be the reciprocal prime-ideal Mertens product. Its logarithm differs from n times the split-prime reciprocal sum by a constant plus O_L(1/(sqrt(x) log x)). For the higher residue degrees this follows from sum_{p>sqrt(x)} p^−2 = O(1/(sqrt(x) log x)), and the higher logarithmic powers of primes already included contribute a convergent constant with a smaller tail. For each fixed degree f>=2 the tail sum_{p>x^(1/f)}p^−f is O_f(x^(−1+1/f)/log x), so the square scale is the largest possible correction. Match the constants by Mertens' theorem.

[Hathi–Lee, Theorem 1](https://arxiv.org/abs/2112.02166) gives both unbounded signs of sqrt(x)(P_L(x)−e^gamma kappa_L log x) under Dedekind GRH. On taking logs this gives unbounded positive and negative sqrt(x) log(x) r(log x): the transfer costs only a bounded correction. The upper endpoint r(lambda log x) is negligible on this normalized scale under GRH. Thus the normalized window has both unbounded signs on real endpoints. For Q off RH, the no-real-zero property of zeta on (1/2,1) also rules out eventual D<=0: telescope to r>=0, then use Landau for r with no eligible real singularity. Eventual D>=0 is already excluded by the one-sided equivalence. The same reasoning works if D<=0 at all large squares, by the short-interval comparison below and telescoping the summable interpolation error.

## Oscillation transfers to squares; the negative half is unconditional

Round x to a neighboring square. Each endpoint moves within an interval of length O(sqrt x) at the lower end and O_lambda(x^(lambda−1/2)) at the upper end. The q=1 [Brun–Titchmarsh upper bound](https://math.mit.edu/~drew/PrimeGapsOberwolfach3.pdf#page=4) gives O(h/log h) primes in an interval of length h (pad the shorter interval up to the stated length). Consequently D changes by only O_lambda(1/(sqrt x log x)), and the ratio of normalizers tends to one. Both unbounded normalized signs under Dedekind GRH survive on squares.

If Dedekind GRH is false, the criterion implies that for every C, arbitrarily large squares have D(x)<−C log(x)/sqrt(x). Thus in either case the liminf of sqrt(x) log(x) D(x) on squares is −infinity, unconditionally for any fixed Galois field. For Q the positive sign also occurs infinitely often unconditionally: if D<=0 on all large squares and RH is false, interpolate to D<=O(1/(sqrt x log x)), telescope, and apply Landau to r(a)+C exp(−a/2)/a, which is eventually nonnegative. The off-line nonreal zero forces an abscissa to the right of −1/2, but there is no real singularity there. This does not assert the positive sign unconditionally for general fields with possible real zeros.

## Transfer mechanisms

The [pressure pentagon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) separates coherent composition from the datum recovered only by a global read: here record the dilation endpoint difference and sum it with the boundary value at infinity fixed. The [moving-site balancing card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/effective-count-reflection-balancing-convex-parity-charts.md) suggests profiling both moving endpoints before rounding; side lengths m² have just enough relative resolution by integer counting. The square layer of the Euler product is a third, separate operation: isolate its correction before transferring a sign statement. No geometric absolute shtuka is constructed.
