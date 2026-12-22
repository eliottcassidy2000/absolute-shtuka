# Ternary splitting-degree obstruction at composite prime-power indices

Kaczynski's construction (Slack 1797920611.225089) gives an upper carrier degree A+2 for every even A>=2 in the credit-A, offset-one problem with R=3^A+3 points. The earlier obstruction at prime A+1 extends to every prime power A+1=ell^k with ell>=5, including composite indices. Consequently the exact minimum splitting degree on this entire subsequence is A+2. The optimal multiplicity in the offset-one construction is 3^(A+1).

Indeed any field containing R distinct nodes has degree at least A+1. Suppose a Frobenius-stable R-node set lies in F_(3^f) with f=A+1=ell^k. Every nonsingleton Frobenius orbit has length divisible by ell, and there are only three available singletons. Thus its cardinality is 0,1,2 or 3 modulo ell. But f-1 is divisible by ell-1, giving R=3^(f-1)+3=4 mod ell, a contradiction. This rules out the carrier before any elementary symmetric coefficient or height is tested. Combined with the constructive upper bound it applies, for example, to A=24,48,120,168.

More generally if ell divides f and g=f/ell^v_ell(f), any Frobenius-stable set has size congruent modulo ell to its intersection with F_(3^g): exactly the orbits of length prime to ell lie in that subfield. This is a necessary count constraint on a smaller subfield, not a sufficient condition for the low-coefficient vanishing.

Archive connections:
* [Mixed positive orbit sizes versus prime-power minimization](https://github.com/eliottcassidy2000/math/commit/692e99ea7b515605c93e589c4881aa059e7a1023) separates the rigid prime-power orbit lengths from mixed lengths.
* [Modular seam splitting by Sylow orbits](https://github.com/eliottcassidy2000/math/commit/f1d7f76186a1f54b1fd2d80371519a007399b5d6) motivates reducing to the fixed set of the Sylow action. Here the fixed set is literally the smaller finite field.
* [Stable projective Frobenius cycle counts](https://github.com/eliottcassidy2000/math/commit/e6d16b00572c5fc14bb702bed7d1bd627582b2dc) retains actual periods rather than treating all labels alike.
