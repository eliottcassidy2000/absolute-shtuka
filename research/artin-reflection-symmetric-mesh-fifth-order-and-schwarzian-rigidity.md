# Symmetric envelope sampling moves the adaptive gain to fifth order

This is a comparison to the [left-sampled third-order envelope](https://github.com/eliottcassidy2000/math/blob/291de58eb17edf32ca4f9fb856eb9e65034909a7/research/artin-adaptive-bin-envelope-second-third-order-wall.md), not a substitution in the original Lean estimate. For positive C^7 f on [0,X], put L=∫√f, q=L/R, and let H be the inverse mass coordinate. Price a cell [x,y] by (y−x)^2 sqrt(f(x)f(y)), the geometric mean of the two endpoint prices. If E_R is the cost of equal mass and M_R the optimal cost over R cells, then
```
E_R − M_R = (9/4) q^5 integral_0^L (K(s) − mean(K))^2 ds + O(q^6),
K = c^2/12 − c'/6 = −Schwarzian(H)/6,
c = (log H')'.
```
In particular the endpoint skew vanishes by symmetry; the first possible adaptive gain is at R^−5, not R^−3. An asymptotically optimal mesh shortens the i-th mass increment by (3/2)q³ times K((i+1/2)q) minus its discrete mean.

## Proof of the sharp saving

For a mass cell of width z and midpoint m, the price is
`(H(m+z/2)−H(m−z/2))²/[H'(m−z/2)H'(m+z/2)]`.
Expanding the odd numerator difference and the even log denominator gives
`z² + K(m)z⁴ + B(m)z⁶ + O(z⁸)`
uniformly, with a bounded smooth coefficient B. The z⁴ coefficient is H'''/(12H')−c'/4, giving the displayed K. Positivity of f bounds the price below by a positive multiple of z².

Write δ_i=z_i−q and D=Σδ_i². It suffices to examine meshes no worse than equal mass, since a minimizing sequence is then in this class (or equal mass is optimal). First Σz_i²=O(q). By the expansion, D≤O(q³)+CΣz_i⁴; the latter is O(q³+D²), so D=O(q³) and max z_i=O(q). Next
`Σ K(m_i) z_i⁴ = q³∫K + O(q⁵) + O(q³ Σ|δ_i|)`,
by midpoint quadrature and factoring z_i⁴−q³ z_i. Thus comparison to equal mass and Cauchy–Schwarz give D=O(q⁵) and Σ|δ_i|=O(q²).

With this sharper bound the sixth-order terms satisfy ΣB(m_i)z_i⁶=q⁵∫B+O(q⁶). More precisely for the quartic terms, expand z_i⁴ around q³ z_i to get an additional 3q³ΣK(m_i)δ_i with error O(q²D); midpoint quadrature on ΣK(m_i)z_i gives a further −q⁵∫K''/24 up to O(q⁶). In this last step ΣK''(m_i)z_i³=q²∫K''+O(q³), by uniform small width and the bound on Σ|δ_i|. Hence the full difference from the equal-mass cost is
`D + 3q³ Σ K(m_i)δ_i + O(q⁶)`.
Subtracting the discrete mean of K uses Σδ_i=0. Completing the square lowers this by at most (9/4)q⁶Σ(K(m_i)−mean_discrete K)², which is the displayed variance term to error O(q⁶). The specified midpoint mesh attains the bound: changing the midpoints by O(q²) changes each K by O(q²), and its increments sum exactly to L.

## Exact projective calibration

The two-endpoint price is invariant under postcomposing H with a real Möbius map with no pole on the image: the divided difference contributes precisely the factors canceled by the endpoint derivatives. If K is constant, H is locally a Möbius transform of a linear function, exp(2αs), or tan(αs), according as K=0, K=α²/3, or K=−α²/3. This follows from the Schwarzian equation: Y=(H')^−1/2 solves Y''−3K Y=0 and H·Y is an independent solution. The corresponding cell costs are z², sinh²(αz)/α² and sin²(αz)/α². Thus for K≥0 equal mass is uniquely optimal for every R by strict convexity, including many projective coordinates beyond the left-sampled rigidity family. For K<0 equal mass is uniquely optimal for sufficiently fine R, because any competitive mesh has max z=O(1/R), inside the strictly convex range. If K is nonconstant the positive variance gain excludes equal mass for every sufficiently large R.

For example H(s)=s+s² on [0,1] gives K(s)=(1+2s)^−2 and ∫(K−mean K)²=4/81. The normalized saving tends to 1/9; the explicit mesh gives 0.1104760 at R=32 and 0.1111010 at R=256.

This is a symmetric scalar test, not an upper bound replacing the one-sided Artin sum. The physical reflection removes odd local terms, the fixed total mass removes the mean correction, and the Möbius invariance retains an actual two-point seam rather than just its individual endpoint labels. These mechanisms parallel the archive's reflection-symmetric trades, the global carry constraint in the Ferrers fiber, and its coalescing fixed-mark comparisons. None changes the uniform-bin identity required in the released arithmetic proof.
