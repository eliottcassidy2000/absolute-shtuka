# Haar height gallery: a strong law and exact longest-run scale

The [one-depth Haar law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/742225eb410424c4c2472d7129c455f69fd4968a/notes/haar-slope-law-for-expensive-height-excursions.md) and [conditional-cylinder recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1797293475703679) concern one Haar-random slope held fixed. Quantifying the lattice count in a marked cylinder upgrades recurrence to a **time-frequency law**, and also measures the extreme runs. This is an arithmetic-height benchmark, not a claim about the fixed logarithmic ratio or Alpöge's construction. Compare the atlas distinction between [finite calibration and an integral frame](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/prime-tape-calibration-common-integer-frame.md).

Let c be Haar-uniform in Z_p. Write Λ_t(c)={(x,y)∈Z²:x+cy≡0 mod p^t}, with shortest Euclidean length λ_t. Fix 0<ε<p^(−1/4). A depth is bad when λ_t≤ε p^(t/2). With probability one:
1. The time frequency of bad depths is 3ε²/π. The empirical distribution of **started** bad runs is the same odd geometric law as the marginal calculation: length 2j+1 has frequency (1−1/p)p^(−j) among starts.
2. The longest bad run entirely in depths 1,…,N has length **(2+o(1)) log_p N**.
3. The largest p^(t/2)/λ_t for 1≤t≤N is **N^(1/2+o(1))**. Any height distortion comparable to that quantity, as in the hexagonal benchmark, has the same exponent.

The proofs below need no independence across depths. Approximation lattices themselves are classical; see [de Weger](https://math.deweger.net/papers/%5B1%5DdW-ApprLatt-JNumTh%5B1986%5D.pdf). The point here is to keep conditional estimates uniform enough to justify these particular orbit-in-time claims.

## Count inside an arbitrary marked cylinder

Fix the first a digits, a≥1, and put L=Λ_a, d=p^a, λ=λ_a, Z=p^(a/2)/λ. A lattice disk count is
```
#(L ∩ disk(r)) = πr²/d + O(r/λ+1).
```
Use rows parallel to a shortest vector: their spacing is d/λ; each row costs O(1) in rounding, and summing chord lengths costs O(r/λ) by their bounded variation. The row-count error is absorbed since λ²≪d by Minkowski. The subset p|y is pΛ_(a−1) (the congruence forces p|x), of index p and shortest length at least λ. Subtract its disk count, then apply Möbius inversion away from p. The count A_a(r) of unoriented primitive w in L with p∤y is
```
A_a(r) = [3p/(π(p+1))] r²/p^a + O_p((r/λ) log(2+r/λ)).
```
Indeed the divisor sum cuts off at r/λ, its summed disk errors are harmonic, and truncating the main sum costs O(rλ/d)=O(r/λ). For r<λ the estimate holds because the count is zero and r²/d≪r/λ. At a=0 the corresponding ordinary primitive count has the same estimate with λ=1 (use the index-p condition p|y directly).

Write E_(t,ell) for badness at t,…,t+ell, and R=εp^(t/2), R'=Rp^(ell/2). By the determinant bound, one primitive line must explain the full block. On a cylinder at a<t, discard the exceptional cylinders with
```
λ ≤ ε p^(a−t/2).
```
Outside them, a contributing line cannot have valuation below a: its representative at depth a would have length at most p^(a−t) times the representative at t, a contradiction. Conversely for w∈L within the relevant radius, its left required valuation t−floor(log_p(R/||w||)) is at least a, by the same inequality. Every contributing line now has the exact conditional probability p^(a−m) when its required valuation is m. The line events are still disjoint. Therefore the [layer sum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/742225eb410424c4c2472d7129c455f69fd4968a/notes/haar-slope-law-for-expensive-height-excursions.md) is valid with p^(a−t−ell) in front and A_a instead of A:
```
p^(a−t−ell) [ A_a(R) + sum_(i≥1) (p^i−p^(i−1)) A_a(min(R,R'/p^i)) ].
```
The quadratic main terms give μ_ell=(3ε²/π)b_ell, with b_(2j)=p^(−j), b_(2j+1)=2p^(−j)/(p+1). Truncate where R'/p^i drops below λ. In the error sum each weighted radius is at most R', and there are O(1+log_+(R'/λ)) terms. The discarded quadratic tail is O(ε² λ/R')=O(εp^(-(t−a+ell)/2)) by Minkowski; when R'<λ this bound also covers the whole main term. Set Δ=t−a. The conditional error on a nonexceptional cylinder is bounded by
```
O_p( ε Z p^(-(Δ+ell)/2) [1+Δ+ell+log_+Z]^2 ).
```
Constants here can be taken uniform for 0<ε≤ε0<p^(−1/4).

The unconditional small-vector estimate Pr(λ_a≤u p^(a/2))≪_p u² for 0<u≤1 follows directly from the one-depth layer sum and A_0(r)≪r² (zero below 1). Thus Pr(Z≥v)≪v^−2 and E[Z(1+log_+ Z)^2] is bounded uniformly in a. Exceptional cylinders have mass O_p(ε²p^−Δ). In particular the expected absolute deviation of the conditional probability from μ_ell is at most
```
O_p( ε p^(-(Δ+ell)/2)(1+Δ+ell)^2 + ε²p^−Δ ).
```
The unconditional block probability differs from μ_ell by O_p(εp^(-(t+ell)/2)(1+t+ell)^2), by the same layer estimate at a=0. Also the unconditional bound Pr(E_(t,ell))≪_p ε²p^(−ell/2) follows directly from A_0(r)≪r², uniformly t,ell,ε. These estimates do not assert independence; they control the error after conditioning on *any* event in the earlier digit sigma-field.

## From correlation to orbit statistics

For a fixed ell, E_(i,ell) is measurable in the first i+ell digits. Take a=i+ell in the bound for a later block. Summing the resulting covariances shows that the variance of the count over the first N depths is O(N), with fixed ell and ε. Overlapping blocks cost only O_ell(N). Chebyshev on N=m² and Borel–Cantelli prove convergence to μ_ell almost surely, and monotonicity interpolates. Countably many ell and a dense countable set of ε suffice; extension in ε follows from monotonicity of block counts and continuity of their limits. Starts and exact run lengths are fixed differences of block counts (subtract the preceding or following bad depth, or both). The resulting time frequencies coincide with their one-depth limits, including the geometric law among starts. The start rate is μ_0−μ_1>0.

For the longest run, on dyadic N a union bound with ell=(2+δ)log_p N gives O(N^(−δ/2)) for the upper exception. For the lower bound take ell=floor((2−δ)log_p N) with 0<δ<2 and sample Θ(N/log N) start times in [N/2,N−ell] spaced by a sufficiently large constant times log_p N. The mean count is ≫ N^(δ/2)/log N; the conditional estimate makes every covariance between distinct samples O(N^−4) by increasing that spacing constant. Variance is at most a constant times the mean plus O(N^−2). The zero-count bound is summable on dyadic N. Interpolate by monotonicity, then let δ decrease through a countable sequence. This proves the longest-run law.

For the largest height take ell=0 and ε=N^(−1/2±δ). The upper union bound for ε=N^(−1/2−δ) is O(N^−2δ). The lower count for ε=N^(−1/2+δ), 0<δ<1/2, on the same spaced sample has mean ≫N^(2δ)/log N and summable zero-count probability as above. This proves the log-height exponent. No one of these time laws transfers to the deterministic 3-adic logarithm ratio without additional distribution input.
## A second-order lower envelope and a quantitative frequency error

For fixed ε, a sharper block variance gives the one-sided second-order bound
```
M(N) ≥ 2 log_p N − (2+δ) log_p log N − O_(p,ε,δ)(1)
```
almost surely eventually, for every fixed δ>0 and M(N) counting complete runs. This complements the independent [iterated-log limsup](https://github.com/eliottcassidy2000/math/blob/86a4a63f76d77338736996cb964b7c9e262eeb56/research/haar_height_excursion_iterated_log_law_20261215.md).

Here is the refinement. For E_(i,ell) and E_(t,ell), when t−i≤ell+1 a single run covers both, so joint probabilities sum over these separations to O_p(μ_ell) per i. Otherwise put a=i+ell. The conditional layer sum is an **upper** bound on the contribution of lines with valuation at least a on every cylinder, even exceptional ones: it overcounts a line when it uses p^(a−m)>1. The same disk-sum estimate bounds this pseudo-sum above by μ_ell plus the earlier error term, without the exceptional-cylinder error. An inherited line of valuation <a that contributes at t is already short at a and must be the line of E_(i,ell), so its contribution to the joint event is at most Pr(E_(i,t+ell−i))≪p^(-(t+ell−i)/2). For Δ=t−a>C log_p(ell+2), the remaining upper covariance bound is summable to O_(p,ε)(μ_ell) per i, by absorbing the square factor in the geometric tail. For smaller positive Δ there are only O(log(ell+2)) separations and the trivial bound is O(μ_ell) each. The exponentially small unconditional-to-main error is negligible if i,t≥N/2 and ell=O(log N).

Consequently the count of E_(t,ell) in the second half of [1,N], restricted to blocks ending by N, has variance O_(p,ε)(N μ_ell log(ell+2)). Take ell=floor(2log_p N−(2+δ)log_p log N); its mean is ≫(log N)^(1+δ/2). The zero-count probability on dyadic N is O(log log N/(log N)^(1+δ/2)), summable. Interpolating gives the bound.

For fixed ell, the earlier O(N) variance estimate holds for centered counts on every interval, not just intervals starting at depth 1. A dyadic decomposition of each prefix and Cauchy–Schwarz give expectation O(N(log N)²) for the square of the maximum centered partial count. At dyadic N, Chebyshev and Borel–Cantelli then give an almost-sure error O(sqrt(N)(log N)^(3/2+δ)) in the time-frequency count about Nμ_ell. These estimates remain about the Haar benchmark alone.
