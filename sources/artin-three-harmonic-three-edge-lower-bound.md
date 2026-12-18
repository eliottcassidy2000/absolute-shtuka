# A continuous three-edge obstruction for the named three-tone clock

For spectrum {0,δ,2δ}, let T=δN be the time horizon in phase units. The best correlated horizon satisfies

    T ≥ 2π + η₀,  η₀ ≈ 0.6486630584,
    16 sin(η₀) sin(η₀/2) cos²(η₀/4) = 3,

where η₀ is the unique solution in (0,1). This improves the continuous lower bound 2π+2 arcsin(1/16) from the [one-edge obstruction](https://github.com/eliottcassidy2000/math/blob/ac841f5b1dc8ef44fe0d0da7b7a446948b88e274/research/riemann-artin-named-harmonics-shared-clock-exact-obstruction.md). It does not close the gap to the [seven-atom upper bound 18π/7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de011ed72253e4d547a4829592e18ba7c3487ddb/sources/artin-three-harmonics-seven-atom-cyclic-clock.md).

Put x+y+z=T by giving the unused time to z. The named character tests are invariant under permuting the three ports, up to deterministic factors of modulus one: subtracting the coefficient of the slack port preserves the range of the three frequency indices. For each port pair (a,b), set s=a+b and

    S = 4 sin(a/2) sin(b/2) sin(s/2).

The existing six-term identities give E S=0 and E[e^(is) S]=−i/2 under exact cancellation. The first follows from S=sin a+sin b−sin s; the second follows by expanding (exp(ia)−1)(exp(ib)−1)(exp(is)−1)=−2i exp(is) S. All nonconstant terms have admitted indices.

Assume T=2π+η, 0≤η≤1 (smaller T already fails the two-tone condition). Set A=E max(0,−S) for one edge. The signed means of exp(is), normalized separately on positive and negative S, are two unit-disk points; their difference is −i/(2A). The negative mean is in the convex hull of the phase arc [0,η], since negative S is possible only for s>2π and a,b≤2π. The means therefore share real part at least cos η, and their imaginary parts differ by at most 2 sin η. Hence every edge needs A≥1/(4 sin η). At η=0 this requirement is impossible.

But the three edges must share the same negative mass. Pointwise, if only one pair crosses 2π, its negative part is at most 4 sin(η/2) cos²(η/4): at fixed s the two half-angle factors are maximized at a=b, and sin(u/2)cos²(u/4) increases for 0≤u≤1. If two pairs cross, they share a port a>2π−η and b+c≤2η. Negative parts vanish if a>2π. Otherwise sin(a/2)≤sin(η/2), and sin(b/2)+sin(c/2)≤η, so their combined negative part is at most 4 sin(η/2)·η sin(η/2), below the one-edge bound for η≤1. Three crossings are impossible since then 2T>6π. Thus the sum of the three A's is at most 4 sin(η/2)cos²(η/4), whereas the signed moment forces at least 3/(4 sin η). This yields the stated bound. No grid, independent input assumption, or restricted atom count appears in the certificate.

This is a mixed continuous horizon bound, not a statement about where actual Artin zeros lie.
