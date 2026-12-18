# A sharp many-port threshold and the unavoidable pair read

Continue the [three-port full-turn notch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/33c788e4b3bcdfdd1193fe2792716a1debcbc589/sources/artin-three-port-sharp-two-frequency-notch.md) with r ports and fixed total duration. Write u_j≥0 for their phases at the named frequency v>0, and t=Σ_j u_j=Nv. Suppose every singleton transform E exp(iu_j) is zero. There is a sharp mean certificate, not just a bound on marginal support:

    f(u) := u+sin(u)−(π/2)(1−cos(u)) ≥ 0, u≥0,

with equality exactly at 0 and π. On [0,2π] the derivative is 2 cos(u/2)(cos(u/2)−(π/2)sin(u/2)). It is positive, then negative until π, then positive again; f(0)=f(π)=0. Beyond this interval use f(u+2π)=f(u)+2π. Since the sine and cosine expectations both vanish, E f(u_j)=E u_j−π/2. Summing yields t≥rπ/2.

For r even, the bound is achieved: choose a uniformly random half of the ports and put phase π in each, zero elsewhere. Moreover every extremizer, not merely a symmetric one, has exactly r/2 occupied ports and unbiased singleton membership, by equality in the certificate. For r odd the lower bound is strict even as an infimum by weak compactness on a bounded simplex. A binary-grid upper bound is (r+1)π/2 for r≥3: choose a high layer of (r+1)/2 occupied ports with probability 3/4 or a low layer of (r−3)/2 occupied ports with probability 1/4, selecting subsets uniformly. In the low layer add 2π to any one port to keep the total constant; no character changes. For r=3 these are the exact bounds from the full-turn theorem, whose stronger lower bound is special to that proof.

## The exact hidden pair mode at the singleton optimum

Let r≥4 be even and ask for pair reads as well, still at t=rπ/2 with exact singleton notches. Put s_j=exp(iu_j)=±1. Every outcome has sum s_j=0, so its pair sum is −r/2. In particular

    [1/binom(r,2)] Σ_(j<k) E exp(i(u_j+u_k)) = −1/(r−1).

It follows that the best possible worst pair leakage is exactly 1/(r−1): exchangeable half-sets achieve it simultaneously at every pair. The same law gives every k-subset character explicitly. Expand ∏_j(1+z s_j)=(1−z²)^(r/2) on each outcome; hence the average across k-subsets is zero for odd k and (−1)^m binom(r/2,m)/binom(r,2m) for k=2m. The symmetric law attains every lower bound simultaneously. Among nonempty proper subsets the worst magnitude is exactly 1/(r−1): consecutive even coefficients in magnitude have ratio (2m+1)/(r−2m−1), so the maximum over proper even sizes occurs at 2 and r−2.

At four ports there are six marked pair reads, the edges of the tournament tetrahedron. A state splits the tetrahedron into two pairs, one positive and one negative. Their product labels are + on the two matching edges and − on the four cross edges. The three possible matchings therefore deposit −1/3 on each marked edge when pooled uniformly, although all vertex reads vanish. This is the same distinction as keeping the named partners when projecting a tournament to shore counts. It is an exact model result about phase readout, not Artin divisor location. The nearby [all-subset integrated budget](https://github.com/eliottcassidy2000/math/blob/72fcdfc919d33b8339a080596377f067eb6ff414/research/integer-valued-triangle-artin-all-subset-seam-clock.md) addresses bands rather than this sharp singleton horizon.
