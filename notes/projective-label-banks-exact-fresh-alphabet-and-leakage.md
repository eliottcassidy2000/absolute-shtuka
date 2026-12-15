# Projective label banks: exact obstruction and total leakage

This extends the [released auxiliary-label support test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d3de18e0b9689ff0cb5ba40557c87ec1906ba98/notes/released-auxiliary-label-fresh-support-and-pair-balancing.md) on the uniformity layer only. It is an exact finite observer, not a replacement for the metric, Frobenius, or descent conditions of that gate.

Let X be uniform in F_q^n, n≥1. Observe one nonzero linear form ℓ in each marked projective direction of the dual, ignoring scalar rescaling of a form. There are J=(q^n−1)/(q−1) directions. Let Z have m output labels, marginally uniform, and be constructed deterministically from X and an independent uniform B-element register. Write
```
f_z(x) = P(Z=z|X=x) − 1/m.
```
For the direction of ℓ, its squared conditional leakage is the average over t∈F_q of Σ_z (P(Z=z|ℓ(X)=t)−1/m)^2.

**All-direction identity.** The sum of the directional leakages is exactly E_x Σ_z f_z(x)^2. For each direction, centered real functions of ℓ(X) form a subspace of dimension q−1. Distinct such subspaces are orthogonal because distinct linear forms here are linearly independent and therefore their two readings are independent. Their dimensions add to q^n−1, filling the centered L² space on F_q^n. Conditional expectation is the orthogonal projection. Apply the Pythagorean identity separately to each f_z, then sum. No limiting probability assertion is involved.

**Exact fresh alphabet.** Requiring zero leakage in every direction forces uniform marginals conditional on every x, so m|B. This is also sufficient by reducing a uniform B-label to balanced m labels. Without any fresh register (B=1), the total squared leakage is exactly 1−1/m for every deterministic uniform Z; hence some direction detects at least (1−1/m)/J. If the bank omits even one projective direction and m=q, take Z to be that missing linear read: it is uniform and independent of every read left in the bank. Thus the complete direction set is inclusion-minimal as an obstruction. In the special case of exactly one missing direction and B=1, it also has a rigidity converse: each f_z must lie in the centered functions of that direction alone. The output is then a function of the missing read, and for m=q uniformity makes it a bijective relabeling. This generalizes the x,y,x+y four-sample control.

**Sharp leakage with too small a fresh register.** Write B=m a+r, 0≤r<m. For each x, the m contingency counts across its B seed values are integers summing to B. The sum of squared deviations from B/m is minimized when r counts are a+1 and the rest are a (moving one unit from a count to another smaller by ≥2 lowers the objective). Hence the exact lower bound on the all-direction sum is
```
r(m−r)/(m B²).
```
If a marginally uniform Z is possible at all, then m|q^n B. Under that necessary condition the bound is attained: order the q^n base points, hand out the r extra counts at each point to the next r labels in a cyclic enumeration, then fill the remaining counts by a in each label. There are q^n r extra counts, a multiple of m. Because r<m no point repeats a label among its extras. All output labels have the same total, as required. This gives a quantitative charge when exact balance on the chosen support fails, not just a divisibility veto.

**What one aggregate preserves.** The total is a scalar, but the vanishing constraint is about a named direction set. Removing a single direction admits a whole uniform output that was impossible before. The [matrix path entropy](https://github.com/eliottcassidy2000/abstract-structures/blob/c6af9748767d1722a5647e2e9eb745f1888dba38/abstract-concepts/matrix-path-entropy-and-signed-cancellation.md) likewise separates aggregate cost from a marked middle path; the [two-address CRT repair](https://github.com/eliottcassidy2000/math/blob/26b34d68728043bca212918e0b02e8a996e56406/research/weil_selfridge_fermat_crt_adaptive_wrong_phase_20261215.md) uses named directions in a different fault model. These parallels do not transfer Haar sampling costs to this deterministic finite bank or imply that the released gate has all projective directions.
