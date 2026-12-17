# Every positive square is an exact arithmetic gap in marked packing

The [marked hexagonal floor](https://github.com/eliottcassidy2000/math/blob/c7fb2e8f9134c314214eeb20be5c1c62e37bb5c9/research/erh-anisotropic-three-ledger-hexagonal-one-collision-vector.md) is not within any absolute additive constant of the exact optimum. For each integer m≥1 there is a fixed d>m² and an arithmetic progression of odd Q for which all sufficiently large Q give the marked optimum

    w_min = Q² − d² + m²,
    A=B=(Q−1)/2,  C=Q−1−d.

Up to swapping the two short coordinates, the only optimum deficits (w−a,w−b) are (Q,d−m) and (Q,d+m). Thus every square gap occurs infinitely often. This extends the [small explicit gap-four family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89e5985d7681b07b1ea5865666e99d4bf06d02c5/research/erh-marked-hexagonal-packing-exact-gap-four-family.md). As there, the theorem assigns the largest weight to C.

## Reduce all near-floor candidates to two boundary types

Consider e in [0,m²], w=Q²−d²+e, and put K=Q−d. The one-displacement lemma gives a carry with short differences (Q−s,Q−t), positive s,t, s+t≤2d and st≥d²−e. If s+t≤2d−1 then st≤d(d−1)<d²−m², impossible. After interchanging the two short coordinates, put s=d+j, t=d−j, with 0≤j≤m and j²≤e. The carry quotient is exactly 2C+1, because the sum of the short displacements is 2C+2. For deficits u,v, S=u+v and T=v−u, the exact carry reads

    (K−j)u+(K+j)v=w,
    K S+j T=K²+2dK+e.

At j=0 the last equation forces K|e, so e=0 for Q sufficiently large. For j>0, divide the first equation by K±j to bound S. With d,m fixed and K arbitrarily large, the lower and upper bounds approach K+2d−j and K+2d+j up to O(1/K). By integrality, h=S−(K+2d) lies in [−j,j]. If |h|<j then u and v are both <Q for large Q: after dividing by K their leading ratios are (1±h/j)/2, strictly less than one. They fail the collision test below.

For the two boundary values of h, integrality forces e=j²+2jz for an integer z≥0, and the candidate deficits are

    h=−j: (d−j−z, Q+z),
    h=+j: (Q−z, d+j+z).

The second branch fails automatically for z>0 because both deficits are below Q when Q is large. If g=gcd(u,v) and both u/g,v/g are less than Q, there is a genuine forbidden short displacement (−v/g,u/g), with weighted carry (u−v)/g. This last integer has magnitude at most Q−2, less than 2C for sufficiently large Q. Hence the long coordinate absorbs it.

## Choose the congruences once

Use distinct odd primes all greater than 2(m²+m+1) for the following finite list of conditions:

* One prime P_0 has d≡Q≡0 modulo P_0. This bars e=0 by the equality rule.
* For each pair 1≤j<m, z≥0 with j²+2jz≤m² use a private prime P_(j,z) and prescribe d≡j+z and Q≡−z there. Then gcd(d−j−z,Q+z) is at least that prime. It vetoes the whole negative-h boundary, since division by a fixed integer >1 makes both reduced deficits <Q for large Q.
* For each 1≤j<m use another private prime P'_j and prescribe d≡−j and Q≡0 there. This vetoes the positive-h boundary with z=0.

First choose d by CRT, then increase it in its progression to exceed m²+m+1. Now also require gcd(Q,(d−m)(d+m))=1. This is compatible with every prior requirement. At P_(j,z) for z>0, the Q residue is nonzero. At each prime where Q is forced to zero, the d residue lies in {0,±1,...,±(m−1)}, and the modulus is too large for that value to be ±m. At every remaining prime factor of (d−m)(d+m), choose Q≡1 if it was not already prescribed. Impose odd parity. This leaves an infinite arithmetic progression of eligible Q, and we take Q large enough for the finitely many preceding inequalities.

All cases with e<m² are now excluded. At e=m², all j<m are still excluded by the same congruences. The only remaining j is m and hence z=0, giving precisely the two stated boundary deficits, plus their swaps. The [general corner construction](https://github.com/eliottcassidy2000/math/blob/c7fb2e8f9134c314214eeb20be5c1c62e37bb5c9/research/erh-anisotropic-three-ledger-hexagonal-one-collision-vector.md) at (s,t)=(d+m,d−m) attains both: the required gcd tests are exactly gcd(Q,d±m)=1.

This uses CRT preblocking in a different carrier from [composite guard plans](https://github.com/eliottcassidy2000/math/blob/8eee370ee704f5d071d1461508a870b432b24ee8/research/weil-gilbreath-min-span-eight-cycle-exact-26-crt-guards.md). The objects being blocked here are a finite list of competing carry directions, not prime positions. The congruences leave the chosen extremal directions primitive. There is no unmarked conclusion or analytic zero claim.
