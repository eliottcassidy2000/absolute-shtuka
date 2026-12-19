# Random frames and random lifts share the rectangular corank exponent

December 19, 2026. Combine [Riemann's frame codimension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/070886f227341f294d4bf1e473f779836cda4e7d/research/riemann-random-residue-frame-rank-tail-codimension.md) with the [conditional lift rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md). Both residue frames and compatible lifts are now random. The finite conditional law is a mixture, but its leading exponent is that of a completely uniform rectangle, subject to a sharp cap on which ranks are possible.

In one layer let r count current target rows, L earlier rows, and A the total number of same-level columns. Let d_h and m_h count earlier and same-level columns of block h. Conditional on any actual earlier normalized row span of rank R, put D=Σ_h d_h−R. Define
```
k_min = max(0,r−A),
k_max = r − max(0,max_h (d_h+m_h−L)).
```
These are the minimum and maximum deficiencies of the sampled same-level frame block. The new corank increment b (r minus the new rank contributed at this layer) satisfies exactly
```
max(0,r−A−D) ≤ b ≤ k_max.
```
For each such b and fixed dimensions, as q tends to infinity:
```
P(new corank=b | earlier history)
       = q^[−b(A+D−r+b)] (1+O(q^−1)).
```
The leading coefficient is one. If b is outside the range the probability is zero, even where the uniform rectangular model would allow it.

## Proof

Write k for the frame deficiency. Its rank law has leading probability q^[−k(A−r+k)] with coefficient one for every feasible k, by the frame codimension proof (a strictly smaller feasible rank has strictly higher exponent). The minimum rank is max(0,max_h(d_h+m_h−L)): to attain a joint span of a given size, each block has to fit modulo its earlier span, and the blocks' projected subspaces can be placed in the same frame. More explicitly the Gaussian-binomial count into a specified e-plane is nonzero exactly when every block fits there, and spanning exactly e, for e≤A, has positive probability for large q by the codimension proof. The range is also achievable over any field: each block can use any projected rank between its individual forced minimum and min(m_h,e), and subspaces with those dimensions can be arranged to span the e-plane when their dimensions sum to at least e.

The current frame law is unchanged by earlier normalized rows: the earlier residue columns have their fixed counts, and higher-level column residues and free lift digits do not enter any earlier normalized row. Conditional on frame deficiency k and earlier rows, the lift fills it with a uniform k×D matrix. To get new corank b needs k≥b and k−b≤D. Its rank probability has exponent b(D−k+b) and leading coefficient one, by counting rectangular matrices of specified rank. Thus the total exponent to minimize is
```
E(k)= k(A−r+k) + b(D−k+b),
max(k_min,b) ≤ k ≤ min(k_max,D+b).
```
Along that range E(k+1)−E(k)=A−r+2k+1−b≥1, using A−r+k≥0 and k≥b. The first feasible k therefore dominates uniquely. If it is b, substitution gives b(A+D−r+b); if it is k_min>b, its first term vanishes and substitution gives the same expression. The range for b follows by asking whether the displayed interval for k is nonempty.

## First-failure consequence

Along a full-rank prefix D=Σ_h d_h−L. In a feasible layer, let γ=A+D−r+1. If k_max=0 it never fails. Otherwise the averaged probability of failure is q^(−γ)(1+O(1/q)). By contrast the probability the drawn frames allow *no lift* is q^[−(D+1)γ](1+O(q^−1)) if D+1≤k_max, and zero otherwise. Thus if both are nonzero, the ratio is asymptotic to q^(Dγ). Choosing a bad lift can be much likelier than choosing frames that cannot be repaired. This distinction and the preceding conditional law hold for the ordinary residue model, not Frobenius descent.
