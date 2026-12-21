# The Roth floor correction depends on the sampling clock

[Weil's pinned source expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05630a752065b10b45bc12604f8e5d99ba1a04ac/research/weil-project11-roth-prime-branch-sharp-growth-and-floor-oscillation.md) gives the normalized residual
```
Y(d) = {log2(C_reduced)/(90,820,800,000 n^3) - ell^2}/ell^(3/2)
     = 3 - 2 frac(sqrt(U)) + O(1/sqrt(U)).
ell=log2(n), U=floor(log2(1260n))+1.
```
Fix the accuracy t. This gives two different limit laws, not a single distribution attached to the cutoff.

**Uniform depth:** Sample the integer U uniformly up to H and choose any representative degree in each attained bin. Then Y has distribution Uniform[1,3] with Kolmogorov error O_t(H^(-1/2)), regardless of the choice of representatives.

**Uniform degree:** Instead sample d uniformly from the integers 3,...,D. The set of all subsequential limiting laws is exactly the union of the point masses at c in [1,3] and the probability mixtures of the endpoint masses at 1 and 3. In particular, uniform sampling of the degree never approaches the continuous uniform law, even along a subsequence.

## Proof

At fixed t write n=A(floor(log2 d)+1)+2, with A=12(t+1)^2. Let q_h be the least dyadic exponent whose rung attains U=h or higher. For large h, q_h=2^(h-1)/(1260A)+O_t(1); all h occur. Consequently its threshold a_h=2^q_h satisfies a_(h-1)/a_h ->0, and a_(h+1)/a_h ->infinity.

For the depth law, in a complete block j^2 ≤ U < (j+1)^2, the count with frac(sqrt(U)) ≤ x equals 2jx+x^2+O(1), uniformly for 0≤x≤1. The error against x times the block size is O(1). There are O(sqrt H) complete blocks and at most O(sqrt H) unpaired integers at the final block. The perturbation in Y also costs O(H^(-1/2)): on block j its size is O(1/j), so the only points that can change a given threshold are O(1) points in that block. This also proves a quantitative law for equal log-log mass, since bin widths in continuous log2(log2 d) are 1+O_t(2^(-h)).

For the degree law, if a_h ≤ D < a_(h+1), the total mass at U<h-1 is O(a_(h-1)/a_h)=o(1). The masses at h and h-1 are 1-a_h/D+o(1) and a_h/D+o(1). If h is not a square, the two fractional parts differ by O(1/sqrt h), even when h-1 is a square, so any subsequential law is a point mass. All such points occur by choosing h near (j+x)^2 and D well inside its bin. If h is a square, the value at h approaches 3 and at h-1 approaches 1. Taking D near a_h/lambda gives any prescribed predecessor mass 0<lambda≤1; lambda=0 follows, for example, by taking D near sqrt(a_h a_(h+1)). Every limiting measure is of one of these two types by passing to a square or nonsquare subsequence. This also handles exact threshold degrees, where replacing the empirical mixture by Y(D) alone can be wrong by nearly 2.

The two clocks are analogous to counting carry chambers versus sampling by physical phase mass; this result proves the distinction for this explicit arithmetic wrapper, not for prime addresses. No change to the public Lean proof and no assertion about an intrinsic Roth lower bound or an absolute-shtuka definition.
