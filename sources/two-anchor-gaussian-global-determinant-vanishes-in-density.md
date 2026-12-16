# Beyond the fixed Gaussian apertures, the minimum determinant vanishes on its natural scale

Fix the same algebraic mark U²=−4, U≡1 mod 5, and anchors 0 and 5 as in the [Gaussian short-frame calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md). Let J_m be the least determinant at precision 5^m allowing all bad primes away from 5. Let H_m^J be the least height attaining that determinant. Then

* **J_m / 5^m tends to zero in natural density.**
* **H_m^J / 5^(m/2) tends to infinity in natural density.**

Both statements hold on every fixed infinite arithmetic progression of the precision index. In particular this is not a third finite cofactor aperture: no fixed normalized height cap captures more than a zero-density fraction of global determinant optimizers. These are density statements, not claims of pointwise limits.

## Valid primitive cofactors for metric approximation

Write g=1+2i=i(2−i); it has norm 5 and is 1 modulo 2 in Z[i]. Valid real and imaginary coordinates are a+2di=g^m α, after a global sign to make d positive. A sufficient condition for a cofactor α is

```
α = q + 10bi, with q an odd prime different from 5 and gcd(q,b)=1.
```

It is primitive as a pair of Gaussian coordinates. Multiplication by g^m cannot create a common rational prime divisor other than 5, since its norm is a power of 5. The conjugate Gaussian prime above 5 does not divide α because α is the nonzero rational residue q mod 5. The real coordinate stays odd, so dividing the imaginary coordinate by 2 cannot spoil primitivity. Also 5 cannot divide d: the marked congruence a≡Ud mod 5 would force both coordinates divisible by 5. The congruence gives c=(a−d)/5 integral; changing the overall sign is harmless. These cofactors therefore work at every rung, not just on a favorable residue subsequence.

## Almost every angle has arbitrarily cheap primitive cofactors

For Lebesgue-almost every real x and every δ>0 there are infinitely many reduced fractions b/q with q prime away from 2 and 5 and |x−b/q|<δ/q². Apply [Koukoulopoulos–Maynard, On the Duffin–Schaeffer conjecture](https://annals.math.princeton.edu/2020/192-1/p05) with ψ(q)=δ/q on those primes and zero otherwise. Its divergence condition is the divergence of the sum of reciprocals of primes, unchanged by two exceptions. Take a countable intersection over δ=1/n and translate the unit interval by integers.

At t away from vertical, take x=−tan(t)/10. Apart from a null set this permits |q tan(t)+10b|<10δ/q for arbitrarily large q. If X+iY=e^(it)α, then |Y|≤10δ/q, while |X|≤(2+|tan t|)q for sufficiently large q. The normalized determinant of this cofactor is |XY|/2 and can be arbitrarily small. Null sets in x pull back to null sets on the smooth monotone tangent branches; the vertical angles and zero lines are immaterial.

## From angular measure to rungs, without a growing-menu assumption

Let t_m=m arg(g) modulo π. This rotation is irrational: if its angle were rational modulo π, then g/conjugate(g) would be a root of unity in Q(i), contradicted by its unequal valuations at the two Gaussian primes above 5. Its subsequence on any infinite arithmetic progression is likewise equidistributed.

For any η>0 and any fixed finite cofactor list, the angles where at least one of its determinant functions is <η form a finite union of intervals. The preceding metric result says their increasing union, over enumerated admissible cofactors, has full measure. For any ε>0 choose a **finite** list with coverage >1−ε, and then use equidistribution for that list only. At all those rungs J_m/5^m<η. Sending ε to zero proves the first claim; there is no uniform growing-list equidistribution premise.

Under any fixed normalized height cap C the cofactor norm is <=5C². This is a fixed finite set even if we relax all congruence and primitivity constraints. For every nonzero cofactor the product |XY| vanishes at only finitely many angles. Hence the total measure where any capped cofactor has normalized determinant <η tends to zero as η→0. On rungs with an optimal capped frame either J_m/5^m>=η (zero density for fixed η), or an angle belongs to that small union. Equidistribution and η→0 show a zero-density set of rungs with H_m^J below the fixed cap.

The [finite aperture results](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ad8feba8491faf00997fb752d564ac67829426a/sources/two-anchor-gaussian-second-determinant-aperture.md) enumerate exactly what a bounded cofactor norm can buy. Here metric approximation assumes no such bound and separates the two optimum scales. This is a result in the fixed two-anchor comparison sector, not a result about a general absolute shtuka or a fixed finite bad-prime reserve.
