# Exact tame discriminant for rational octavic return addresses

Extends the [integral-address computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b2581f1ae3403b9644815799714af5c382b18ac/sources/octavic-even-return-exact-odd-ramification-discriminant-20261216.md). Write beta=a/b in lowest terms, b>0; exclude beta=9/2, where a radicand vanishes. Put D0=a²−8b² and D1=9b−2a. The marked field is F=Q(W,u,v) with W+2/W=beta, u²=1−4/W, v²=1−2W. It is normal: exchanging W and 2/W exchanges u² and v². Let D=[F:Q].

For every odd prime l other than 7, the ramification degree is 2 iff v_l(b D0 D1) is odd, and otherwise 1. At 7, use that same rule when 7 divides b or does not divide D1. If 7 divides D1 and v_7(D1)=1, the degree is 4; for v_7(D1)>=2, the degree is 2. The tame discriminant exponent is D(1−1/e_l).

Away from b, the integral argument applies verbatim over Z_l: W and 2/W are units, their two square-root radicands have product 9−2 beta, and the quadratic discriminant is beta²−8. Away from 7 their zero loci are disjoint by the identity 4D0=49b²−D1(2a+9b). At 7 and 7|D1, b is a unit and the cited collision argument applies with the same valuations.

At an odd prime l|b, write m=v_l(b). The discriminant beta²−8 is beta² times 1−8/beta², a square in Q_l by Hensel. The two W roots have valuations −m and m (their sum has valuation −m and their product is the unit 2). On the first branch u² is a unit congruent to 1 and v² has valuation −m; on the other, the roles reverse. Over an odd local field, adjoining a square root ramifies precisely when its radicand has odd valuation; a unit cannot change this inertia. This proves the new denominator rule, including l=7. Since b is coprime at odd primes to both D0 and D1, it contributes an entirely separate tame register.

Consequently the one-pole sequences beta=(−l^m+2)/l^m at odd l alternate: the very same pole contributes discriminant exponent D/2 at odd m and zero at even m. A bound that only counts pole support misses this alternation, and a bound that only keeps the pole parity misses the moving numerator primes. This does not control the dyadic place or give a global height bound.
