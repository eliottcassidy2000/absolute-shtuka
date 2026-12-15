# Unscaled shifted rank: fixed-mean obstruction and logarithmic adaptive meshes

**Observer.** In the [released M39365:110–115 call](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M39365.lean#L110-L115), w908007 identifies the rank of a difference with the measure of disagreement of two admissible functions in the same cell calculus. The proof applies the additive/support identities to the difference and identifies its nonzero set. [Heraclitus's shifted-grid transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/224d946a21e8aad8e56c3152f58f4ef748165731/sources/heraclitus-project11-torus-shifted-grid-sharp-rank-read-20261215.md) supplies the ideal numerical mean rank
```
R(h)=E min(1,D/h),    F(h)=hR(h),    0<h≤1,    D∈[0,1].
```
These are exact values of one shift-averaged statistic. A finite query here is one ideal width read; no finite-origin or operator-norm approximation is assumed, and the estimates do not recover names of the cells.

## Exact minimax at each supplied mean, even for randomized reads

For any **fixed** supplied mean μ=E D in (0,1), the minimax expected uniform error for R on (0,1] is exactly **(1−μ)/2** for every finite width budget. This holds when inputs are restricted to absolutely continuous laws. This strengthens the worst-mean deterministic barrier in [Lagrange's note](https://github.com/eliottcassidy2000/math/blob/c781f36a7a4105d423d08b8654f8b0e34091f489/research/project11_shifted_rank_unscaled_minimax_and_geometric_widths.md) and [Parmenides's argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d35525b078347b84a4e87e3bc6bd176b9d19a73/notes/project11-torus-unscaled-rank-no-uniform-finite-recovery.md). By expected uniform error we mean the expectation, over internal randomness, of the supremum over widths for each input, then the worst case over input laws.

**Upper bound:** μ≤R(h)≤1, so the constant midpoint suffices. **Lower bound:** choose small positive η and κ. The reference law comprises η times the uniform law on [0,1], mass ρ times a uniform law centered at 1−κ and supported on [1−2κ,1], and the remaining atom at zero. Set ρ=(μ−η/2)/(1−κ), so the atom has mass approaching 1−μ as (η,κ)→0. Use the reference only to choose indistinguishable transcripts. A bounded-read algorithm can be extended to hypothetical transcripts without changing how it acts on its valid inputs.

Run the randomized strategy on the reference. Its random minimum queried positive width is positive almost surely (include 1 if it makes no query). Pick a fixed t>0 below the high uniform interval so that all queried widths are at least t with probability ≥1−η. Every response at such widths depends on the part in [0,t] only through its first moment. Preserve also the mass of that part, denoted M, in the two input laws constructed next. The mean of its normalized law is z=ηt²/(2M)>0 and can be taken much smaller than t.

- Law A redistributes that entire part uniformly on [3z/4,5z/4].
- Law B redistributes it between two uniform intervals centered at s and t/2, namely [s/2,3s/2] and [t/3,2t/3], with s>0 arbitrarily small. Choose the upper fraction (z−s)/(t/2−s), exactly matching the mean z.

Both inputs are absolutely continuous and have mean μ. Couple them by the algorithm's same random seed. On the reference event where every query is ≥t, the full transcripts and outputs coincide. At width h=z/2 their rank curves differ by at least M times (1 minus the upper fraction minus 2s/z); the part outside [0,t] is common. Choose t small and then s/z small, so the separation is arbitrarily close to the reference atom mass. For each seed in the common event, sum of errors is at least that separation by the triangle inequality. Taking expectations and then the larger of the two expected errors gives half the separation times the event probability. Let η,κ→0. Thus randomized widths do not remove the uniform barrier. At μ=0 or 1 the unrestricted law is determined.

## Above a cutoff: adaptive logarithmic mesh

Let α>0 and T=log(1/α). Supply the endpoint values at α and 1. For deterministic ideal-width probes, the minimax uniform error in R on [α,1] is
```
Θ(T/(m+1)^2)  once m ≥ C max(1,T)
```
for absolute constants. This gives the scale dependence absent from the unnormalized guarantee of [Nemenyi](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1835a893a518b5d62279697d951d4031ec9f1bbc/sources/project11-torus-rank-curve-fixed-and-adaptive-scale-budget.md). Lagrange's exact fixed-width value is (1/2)tanh(T/(4(m+1))). The following argument obtains the improved adaptive rate with only function values, not derivative queries; for comparison see [Rote's original convex sandwich approximation](https://page.mi.fu-berlin.de/rote/Papers/abstract/The%2Bconvergence%2Brate%2Bof%2Bthe%2BSandwich%2Balgorithm%2Bfor%2Bapproximating%2Bconvex%2Bfunctions.html).

For a gap [a,b] let L be the chord for F and K(h,d) the one-atom chord error divided by h. Within the gap this is
```
K(h,d) = (d-a)(b-h)/((b-a)h)   if d≤h,
         (h-a)(b-d)/((b-a)h)   if d≥h.
```
Outside d∈(a,b) it vanishes. The maximum over h for fixed d is at h=d. Compare that value with K(√(ab),d). For d≤√(ab) the ratio is at most √(b/a)+1, by maximizing (b-d)/d; for d≥√(ab) it is at most 1+√(a/b), by maximizing (d-a)/d. Thus whenever log(b/a)≤1 the entire error is at most three times the normalized midpoint sag. Also K(h,d)≤tanh(log(b/a)/4)≤log(b/a)/4 throughout the gap.

Start with B=max(1,ceil(T)) equal **log** gaps and bisect at geometric midpoints, stopping if the normalized sag is at most ε/3. The chord divided by h is then accurate on that leaf. A split gap of log length λ must contain more than 4ε/(3λ) distance mass in its open interior. At level j there are at most min(B·2^j,3T/(4Bε·2^j)) splits; disjoint gap interiors make the mass charge exact. The geometric-series bound, including initial mesh probes and inspections of terminal leaves, is O(B+√(T/ε)). This implies the claimed upper rate in the stated read regime.

For the lower bound, run the strategy on the log-uniform law with density 1/(Th) on [α,1]. A log gap of length at least T/(m+1) is unqueried. Use a subinterval of log length λ=min(1,T/(m+1)) inside that gap. Its mass is λ/T; replace it either by a single atom at its arithmetic mean z, or by a mixture of its two endpoints preserving mass and mean. All query values agree even under adaptivity. If the subinterval is [a,b], the normalized mean position (z-a)/(b-a) lies between 1/(2e) and 1−1/(2e), since its normalized log-uniform density dominates 1/e times the uniform density on the ordinary interval. Hence at width z the rank separation is at least a positive absolute constant times (λ/T)(b-a)/b, which is Ω(λ²/T). For m≥T this proves the matching quadratic rate.

## What small-distance information would remove the obstruction?

A supplied bound P(0<D≤h)≤C h^β with β>0 suffices, even when the atom at zero is unknown. The limiting rank is 1−P(D=0), and the difference from that limit at width h is at most C h^β. One sufficiently small sampled width can therefore stand in for every smaller width. On each dyadic annulus with right endpoint 2^(−j), the midpoint algorithm has O(1+√(C·2^(−βj)/ε)) probes, by the same mass charge with that annulus's mass rather than 1. Sum through the O(log(C/ε)/β) relevant annuli. For fixed C,β this gives O(ε^−1/2) ideal probes on **all** (0,1]. It is the quantitative small-distance bound, not atomlessness by itself, that licenses a uniform approximation down to zero. No such bound is asserted for the Lean proof's actual named cell pairs.

## Archive transfers

- [Poisson zero-mass inverse bounds](https://github.com/eliottcassidy2000/math/commit/fd525ff865f53533796e3a24d16735d949dc16cf) use alternative laws with matching moments; ours preserve a mass and one moment inside a log gap, not Poisson moments.
- [Exact normalized exchange and logarithmic centering](https://github.com/eliottcassidy2000/math/commit/b97ef7f196bc546529d9149a961fd8c21c215a8e) compares a weighted profile rather than a constant unscaled proxy; here division by h changes both the optimal mesh and the uniform limit.
- [Waggly quotient scheme audit](https://github.com/eliottcassidy2000/math/commit/1b2a517c54fe18c3628caa4e90813b43ec5e3ea4) preserves an aggregate distance statistic without inheriting all relations. Analogously our optimal numerical widths lose the named pairing needed by the source. None of these observations implies the cross-prime comparison or the infinite Gilbreath wall.
