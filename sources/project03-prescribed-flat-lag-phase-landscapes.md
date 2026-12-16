# Integer lag blocks with prescribed flat phase landscapes

The [quartic angle merger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60873804191e2aad05bb6c991a8ba4ac18136ef0/sources/project03-lag-quartic-phase-at-angle-merger.md) raises the phase cost from order N⁻³ to N⁻⁵. That does not exhaust the possible orders. Explicit integer lag blocks realize **every** odd order N⁻³, N⁻⁵, N⁻⁷, … with nonzero leading cost. They also allow several nearby maxima, where the first root need not use the phase nearest the merger.

## Construction and law

Let P(X)=Σ p_j X^j ∈ ℤ[X] have degree d≥1, positive leading coefficient, be nonnegative on [0,∞), and have a zero in [0,∞). Set K=N+d and choose an integer C>2Σ |p_j|5^j. For N sufficiently large, consider the integer polynomial equation
```
z^N [C K^(2d) z^d − Σ_j p_j K^(2j) (1+z)^(2j) z^(d−j)]
  = (−1)^(K+1) C K^(2d).
```
Its continuous lower radius envelope is exactly 1. The actual least radius satisfies
```
log min |z| = [min_{t ∈ π+2πℤ} P(t²)] / (C K^(2d+1)) + O_P,C(K^(−2d−3)).
```
The constant is uniform for a fixed polynomial and C. No nonvanishing condition on the displayed minimum is needed for the estimate.

For P(X)=X^d all K-dependence cancels from the lag coefficients, leaving the **fixed** integer block C z^d−(1+z)^(2d). Its first phase cost is π^(2d)/(C K^(2d+1)). For instance d=3, C=251 gives the coefficients (−1,−6,−15,231,−15,−6,−1) and a seventh-order gap. For a split example take P(X)=(X−9)²(X−89)². The first allowed phases are then ±3π, not ±π: P(9π²)<P(π²), and P is increasing for X>89, so all phases of magnitude ≥5π cost more. The two continuous wells are distinct at scale 1/K and no hand-picked real coefficient or integer-subsequence approximation is required.

## Proof

Write X(z)=2+z+z⁻¹. The equation off zero is
```
z^K [1−P(K²X(z))/(C K^(2d))] = (−1)^(K+1).
```
The bracket is analytic and uniformly within 1/2 of 1 in a fixed annulus around the unit circle, since |X|≤5 there. On that circle X=2+2cos θ∈[0,4], so the bracket has real value in (1/2,1] and reaches 1 at a zero of P with X=x/K² for large K. The original left side, after division by C K^(2d), is a polynomial bounded by 1 on the unit circle; the maximum modulus principle puts every root on or outside that circle.

Use z=−exp(w), w=u+iφ. The equation becomes
```
K w + log[1−P(K²(2−2cosh w))/(C K^(2d))] = i t,
  t ∈ π+2πℤ.
```
For each fixed t, at w=i t/K the logarithmic term is real and equals −P(t²)/(C K^(2d)) + O(K^(−2d−2)): indeed K²(2−2cos(t/K))=t²+O(K⁻²), and 4d≥2d+2. On disks of radius O(K^(−2d−1)) about i t/K the derivative of the logarithmic term is O(K^(1−2d)). Hence solving by contraction gives
```
w = i t/K + P(t²)/(C K^(2d+1)) + O(K^(−2d−3)).
```
For instance, the fixed-point map is w ↦ (it−log[bracket])/K. It maps the stated disk into itself for a sufficiently large constant; its derivative is O(K^(−2d)). This supplies a root despite the possibly degenerate real angular curvature.

One such root puts the minimizing u in [0,O(K^(−2d−1))]. For any minimizing root the derivative in u of log|bracket| is uniformly bounded on the annulus. Thus setting u=0 at the same angle changes the log bracket by O(u); the modulus equation gives −log|bracket at u=0|=O(K^(−2d)). The nonnegative polynomial P(K²X) on the unit circle must be bounded. Since P tends to infinity on [0,∞), that forces K²X=O(1), or φ=O(1/K) about the negative real axis. In this range the full complex log bracket is O(K^(−2d)); the phase equation then puts the minimizing w within O(K^(−2d−1)) of i t/K for a bounded allowed t. Comparing these branches proves the formula, including ties and coincident wells.

## Scope

These are integer inverse-characteristic lag equations of the same type as the phase-merger examples. They construct exact spectral tests; they neither change the released Lean source nor bound the last zero of a recurrence. The lattice phase is the indispensable mark: the continuous envelope is identical for every example above and forgets both the order of the correction and which branch attains it.
