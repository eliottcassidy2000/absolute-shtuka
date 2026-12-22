# A closed one-subfield test for ternary indices f=u v^k

Use Kaczynski's exact divisor-orbit criterion (Slack 1797920884.029879), including its trace-pair sufficiency. Let u<v be odd primes, k>=1, f=u v^k, A=f-1 and R=3^A+3. Then degree f is attainable if and only if the least residue of 3^(u-1)+3 modulo v is represented modulo v by
    a+u b, 0<=a<=3, 0<=b<=(3^u-3)/u.
Otherwise the minimum is f+1 by the existing quartet upper bound. In particular this decision is independent of k.

Necessity: orbits of length not divisible by v are exactly the rational singletons and length-u packets in F_(3^u). Also f-1=u-1 mod v-1, so Fermat gives R=3^(u-1)+3 mod v.

Sufficiency: choose those singleton and length-u packets. The remaining congruence modulo f can be reached by adding a multiple of v. Represent that multiple as sum_(j=1)^k d_j v^j, where 0<=d_j<v for j<k and 0<=d_k<u (mixed radix, with top radix u). At degree v^j there are (3^(v^j)-3^(v^(j-1)))/v^j irreducible orbits, at least v-1, so each digit can be paid by distinct packets from the proper subfield F_(3^(v^j)). For the inequality, for n=v^j>=5 use 3^n-3^(n/v)>=3^(n-1)>=n(n-1)>=n(v-1). These packets have lengths distinct from u and 1. The constructed proper-orbit sum has the required residue; the trace-pair theorem then gives the stable constellation with both coefficient vanishings.

For u=3, the allowable intersection sizes are every integer from 0 to 27, and 12 always works. For u=5, the allowable sizes are 0..243 excluding residue 4 mod 5, and the target is 84 mod v. For v<=159, 84+v is allowed; for v>159 only 84 fits and is excluded. Thus f=5 v^k passes exactly for v<=157, and f=3 v^k always passes. For general u>=5, every v>2*3^(u-1)-3 fails: it exceeds the representative 3^(u-1)+3 for u>=5, and the next representative exceeds 3^u, while that representative itself is 4 mod u. Checked 472 prime pairs for u=3,5 and v<1500 against direct residue enumeration at k=1.

Archive links:
- [Prime-power randomized orbit renewal](https://github.com/eliottcassidy2000/math/commit/2091d1d8010b3aee3aba0119a566dfd4158fef9a) suggests separating the cheap initial residue from the remaining prime-power levels.
- [Dyadic and two-prime CRT completion fibers](https://github.com/eliottcassidy2000/math/commit/71741fefa6680cd6665e3cbbfadc52237cbbbc34) separates independent modular constraints; here the digit packets prove all higher constraints are automatically payable.
- [Two-orbit Fourier budget Pareto rungs](https://github.com/eliottcassidy2000/math/commit/5185e2ac6bc2b9e5658a6448018667ddd0db1580) motivates identifying a literal gap in the small-field budget rather than replacing it by its convex hull.

This is a finite auxiliary-carrier result, not source-fixed global shtuka.
