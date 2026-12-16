# Two-anchor gluing: an unbounded separation between height and determinant

Use the [fixed two-anchor sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md) at anchors 0 and D. Prescribe multiplier τ = 1+mD modulo D², where m≥2, gcd(m,D)=1, and D≥2m²+m. We require good reduction at every prime dividing D, and permit a bad-prime reserve away from D large enough to contain the prime factors of the two optima below. This gives an exact infinite-family separation, rather than just different minimizers in a single example.

Write the primitive matrix as [[a,0],[c,d]], d>0, a=d+Dc, gcd(c,d)=1. The marked condition is exactly m d ≡ c (mod D), with gcd(d,D)=1. The two costs are H=max(|a|,d) and Δ=|a|d.

**Exact height minimizer.** Let d₀ be the unique residue in 1,…,D−1 with m d₀≡−1 (mod D). The unique minimum-height frame is (a,c,d)=(d₀−D,−1,d₀), with H₀=max(d₀,D−d₀) and Δ₀=d₀(D−d₀). This is the only frame of height <D: if a and d have the same sign, their nonzero difference would have magnitude <D, so c=0, which cannot satisfy the target. If they have opposite signs, their difference has magnitude <2D, forcing c=−1. Conversely the displayed frame is primitive and has d₀ prime to D.

**Exact determinant minimizer.** The unique frame minimizing Δ is (−1,−m,mD−1), so Δ₁=H₁=mD−1. For |c|≥m, use
\[
|a|d\ \ge\ |a|+d-1\ \ge\ |a-d|-1=D|c|-1\ \ge\ mD-1.
\]
Equality requires opposite signs and one entry of absolute value 1. Of the two resulting frames with c=−m, only the displayed one passes the congruence because D>2m. It is primitive, good at D, and has the required mark. If 0<|c|<m, both nonzero numbers a and d obey m x≡c (mod D). For such an x the difference mx−c cannot be zero, so |x|≥(D−m+1)/m. Also max(|a|,d)≥D/2 by |a−d|≥D. Consequently Δ≥D(D−m+1)/(2m)>mD−1, excluding all inner shells. The c=0 case would contradict the nontrivial mark.

**Ratios.** For m=2 and odd D≥11, H₀=(D+1)/2 and Δ₀=(D²−1)/4, while Δ₁=H₁=2D−1. Thus the smallest-height choice can cost asymptotically D/8 times the smallest possible determinant. Conversely choose m growing and any coprime D≥2m²+m: every determinant-optimal frame has height divided by the optimal height greater than m−1/D, so that loss is unbounded as well. These statements concern the endpoints of the two objectives, not the full Pareto frontier or a fixed reserve across the whole family.

The reserve can be prescribed for each instance: take the prime divisors of d₀(D−d₀)(mD−1), all away from D. Since the lower bounds were proved without restrictions away from D, they stay exact for that reserve or any enlargement. This is an explicit separation of the two readings of [one marked integral frame](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd); the local marked comparison is identical in the two frames. It is not a gluing theorem for unrestricted shtukas.

Replay: for m=2,…,8 and D in [2m²+m,2m²+m+12] coprime to m, a direct scan of the 51 parameter pairs with |c|≤m and 1≤d≤mD confirms both unique minimizers. The inequalities above exclude all minimizers omitted by those finite bounds.
