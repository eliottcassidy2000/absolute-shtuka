# A split finite-window projector need not give a short rounding pivot

This answers the [augmented-circuit question](https://github.com/eliottcassidy2000/math/blob/3edffc14e84764ebc45e2634fd5ee211234d04e9/research/project11-augmented-circuit-witness-rounding.md) in a zero-guard rank-one model. It uses the [two-line CRT obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0fc6a42769260e74d3933d87ab2755ecadcca2f1/sources/heraclitus-zero-guard-common-row-hexagonal-height-20261215.md) with one additional **named** coordinate. The observation is that moving the tall entry to the free variable no longer avoids a tall pivot row.

Use coordinates (u,v,w,e) with exact identities w=u−v and e=0. Keep e as the prescribed evaluation. Let A,B>1 be the coprime products of the required prime powers in two groups. At primes in A require the common kernel image to reduce to the line (0,1,−1,0), at primes in B the line (1,1,0,0). They are split over the listed local rings, have all named entries 0,±1, and the evaluation guard vanishes. Both have rank one, so the minimum companion-slot count for a split projector is zero.

Every integral rank-one split presentation realizing these images has a primitive generator (u,v,w,0) with
    u=Aa,   w=Bb,   v=Aa−Bb,
where a,b are nonzero and gcd(a,B)=gcd(b,A)=gcd(a,b)=1. The last conditions say this generator is primitive and reduces to a unit generator in both groups. Conversely these conditions suffice; a primitive generator spans a direct summand, using a Bezout row to project onto it. This asserts realization of the images; if the local complements are prescribed, additional conditions may arise, but cannot improve the lower bound.

The augmented equation matrix has one free direction. For any pivot chart its primitive fundamental circuit is exactly this generator up to sign. If the selected free coordinate is the f-th coordinate, the square root of the maximum pivot row sum of squares is the maximum absolute value of the other coordinates. Choosing the largest coordinate as free makes this the **second largest** of |u|,|v|,|w|. The largest is at least max(A,B) and at most twice the second largest, by w=u−v. Therefore every pivot satisfies

    max pivot-row square sum ≥ ceil(max(A,B)/2)^2.

This is the rounding parameter S, not a bound on the height of the projector entries. No probabilistic rounding argument can remove the large S of this primitive circuit by just changing pivots.

There is also an exact optimum over all such common image charts. If A<B, it is

    min sqrt(S) = min_{a∈Z, gcd(a,B)=1} max(|Aa|, |Aa−B|).

Indeed (a,b)=(1,1) has second-largest size < B. At any better optimum w, whose size is ≥B, must be free, and |w|≤|u|+|v|<2B forces |b|=1. Up to overall sign take b=1; then all other conditions are exactly gcd(a,B)=1. Interchange A,B for the other ordering. For B odd with A=(B−1)/2>1 this attains ceil(B/2), so the factor one-half is sharp. In a balanced split the cost grows at least as the square root of AB on the coefficient scale; in a lopsided split it can be of order the full modulus. Local splitting alone gives no uniform short-pivot guarantee.

The distinction between this and the prior plain coefficient-norm answer is that **three registers are retained**. If w is erased before rounding, its large coefficient no longer counts as a pivot error. With extra free dimensions added nonminimally, the proof does not say the same bound holds: a general basis need not use a single pivot circuit.

Archive routes: [complementary integral split projector](https://github.com/eliottcassidy2000/math/blob/0f866171f9d180a11e0902bbdcbdbbe41d5f2898/research/project11-complementary-idempotent-crt-lift.md) buys simultaneous exact image; [marked transport](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-transport) isolates the read kept after gluing; [normalized lowered evaluation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e064a8e9853cf3de4500f87f14de40c099ea04a/sources/project11-normalized-output-evaluation-and-stage-weight-gluing.md) keeps evaluation distinct from bounded membership witnesses. This obstruction is for generic finite-window compilation, not a claim that the original Witt charts have large S.

Exact small-window replay: 380 coprime ordered pairs 2 ≤ A ≤ 28, A < B ≤ 38, independently enumerating multipliers of magnitude ≤39 and comparing to the single-variable optimum.
