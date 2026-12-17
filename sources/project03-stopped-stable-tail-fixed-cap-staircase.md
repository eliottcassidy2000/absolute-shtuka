# A sharp multi-jump tail staircase under a hard microscopic cap

Use the [stopped half-stable microscopic model](https://github.com/eliottcassidy2000/abstract-structures/blob/186fd382229dfb2eb305597a9dd13b7d20cf9d78/research/hardy-project03-microscopic-load-before-first-macroscopic-jump.md). Its total W is the sum of jumps by an independent T∼Exp(λ), and J is the largest of those jumps. The size intensity per unit time is κ y^(−3/2)dy, κ=1/(2√π). The [known two-jump sector](https://github.com/eliottcassidy2000/math/blob/3fa2e1b0d2709d325e395ddae85ebaa77948d1a4/research/project03-microscopic-exceedance-without-a-single-large-jump.md) caps J at u. For **any fixed** scaled cap 0<b≤1, let
```
m=floor(1/b)+1,
I_m(b)= integral_{0<a_i≤b, sum a_i>1} ∏ a_i^(−3/2) da_i.
```
Then
```
Pr(W>u, J≤bu) ∼ (κ/λ)^m I_m(b) u^(−m/2).
```
The limiting clock is Gamma(m+1, rate λ), independent of the m leading scaled sizes, whose exchangeably ordered joint density is the integrand divided by I_m(b). Their attachment fractions are iid uniform on [0,1]. After removing these m jumps, the unscaled residue converges, conditional on the limiting clock t, to an independent half-stable load stopped at t. Exactly at b=1/r the exponent is (r+1)/2, not r/2: small extra jumps cannot generate a lower-order boundary contribution from r almost-saturated pieces.

## Proof at a deterministic clock time

After scaling sizes by u set η=t/√u. The jump intensity is ηκ a^(−3/2)da. For a fixed ε in (0,b/2), split into exactly k jumps above ε and the independent small-jump sum V_ε. Requiring the k named jumps to lie at most at b introduces no change in the Poisson void factor exp(−2ηκ/√ε). For k=m, conditional dominated convergence on the bounded-away-from-zero size box gives the leading coefficient
```
κ^m/m! · integral_{ε<a_i≤b, sum a_i>1} ∏ a_i^(−3/2) da_i.
```
The zero-measure face of total exactly one does not contribute and V_ε tends to zero. For k≥m+1 the entire probability is O_ε(η^(m+1)). On this leading event the conditional positions are independent uniforms, and the remaining process retains its original law below εu when that event is tested by the m large pieces alone.

For k<m, if kb<1, the positive gap 1−kb must be crossed by V_ε. For any fixed δ>0 and any p>0, if ε is small enough, Pr(V_ε>δ)=O(η^p). In fact use the exponential bound with s=log(1/η)/(2ε). The logarithm of its moment generating function is at most ηκ s exp(sε) ∫_0^ε a^(−1/2)da=o(1). In particular these smaller-k contributions are negligible upon choosing ε for all finitely many gaps.

The only remaining case is kb=1, so k=m−1. If some named size is ≤b/2 the gap is ≥b/2, handled above. In the other part every named density is bounded independently of ε. Write d_i=b−a_i and bound the integral of Pr(V_ε>∑d_i) by E[V_ε^k]/k!, the volume expectation of its deficit simplex. The j-th cumulant of V_ε is ηκ ε^(j−1/2)/(j−1/2). The moment-cumulant formula for the fixed integer k therefore gives E[V_ε^k]=ηκ ε^(k−1/2)/(k−1/2)+O_ε(η²). This part costs at most O(ε^(k−1/2)η^m)+O_ε(η^(m+1)). Sending ε to zero after η proves that a near-saturated face does not carry the coefficient. It also shows that requiring the selected m sizes alone to clear one loses vanishing conditional probability.

The endpoint integral is finite. At a noncritical cap the minimum coordinate of every contributing tuple is bounded below by 1−(m−1)b>0. At a critical cap, if a coordinate a is small then all other m−1 coordinates are within total deficit a of their upper endpoints. Their densities are bounded and their integration volume is O(a^(m−1)); multiplied by a^(−3/2) this is integrable for m≥2. Positivity follows from mb>1.

## Randomizing the clock and approaching a staircase edge

The proof with one fixed sufficiently small ε also bounds the full probability by C_b η^m for η small. For η bounded away from zero the same bound follows from probability ≤1 by increasing C_b. Thus the scaled probability at t is bounded by C_b t^m and dominated under the exponential clock. Its t^m bias gives Gamma(m+1,λ) and cancels the Janossy m! by E T^m=m!/λ^m. For fixed ε, conditional on the leading m-point event and t, the unscaled remainder is just the stable process restricted to sizes at most εu. Let u→∞, then ε↓0. This proves the joint statement. At b=1, I_2(1)=4 as in the two-jump proof, recovering 1/(πλ²).

On the side b↓1/m with m fixed, write a_i=b−d_i. The integration domain is exactly the deficit simplex ∑d_i<mb−1 once mb−1<b. Its volume is (mb−1)^m/m! and the product density is uniformly asymptotic to b^(−3m/2). Thus the coefficient vanishes like an explicit m-th power before the next jump exponent takes over. This is a fixed-b result, not uniform in a moving cap in that transition window.

The archive's [Collatz endpoint-budget convolution](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md) retains a strict first-hit inequality before summing sizes. Here the transferred idea is to count only pieces whose named total clears the barrier, then bound the leftover face separately. The stable intensity and the Gamma clock are particular to this nested limiting model, with no finite-bank or arithmetic conclusion.
