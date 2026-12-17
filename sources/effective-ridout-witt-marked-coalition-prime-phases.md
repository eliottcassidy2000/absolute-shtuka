# Prime phases for a marked coalition of Witt slots

For m slots, each uses r+1 weights 1,p,…,p^r, and the exact total is eP with P=p^r. Mark a of the m slots (1≤a<m), and count configurations where their **joint** total is strictly below νP. This imposes one common marked sum, not a separate bound on every marked slot. Denote the marked and full counts by R_p and A_p.

Write x=ν/e, α=a(r+1)−1, β=(m−a)(r+1)−1, f(s)=s^α(1−s)^β, I=∫₀¹f, F(x)=∫₀ˣf/I. Then uniformly in p,
```
R_p/A_p = F(x) + f(x)/(2eI) · [(a−mx)Σ_(j=0)^r p^(−j) − p^(−r)] + O_(m,r)(e^(−2)).
```
The [two-slot diagram](./effective-ridout-witt-all-prime-phase-diagram.md) is the special case m=2,a=1. For r≥2, every prime is again uniquely worst in a nonempty interval, now as x increases toward the coalition share a/m. Adjacent p,q switch at x=(a−d_(p,q))/m where d_(p,q) is the chord slope in the two-slot note. At depth three, d_(p,q)=(1/p+1/q)/(1+1/p+1/q). For three slots with one marked the first e/ν switch is **11/2**; for four slots with two marked it is **44/17**. These are limiting switch ratios, not exact finite degree thresholds.

For r=1 the score is (a−mx)+(a−mx−1)/p. This gives a different diagram: the first-order worst is prime 2 for x<(a−1)/m, and the first-order supremum is attained only at infinity for x>(a−1)/m. In particular a coalition of two or more slots restores a finite-prime phase even at depth two. The latter statement about the supremum concerns the limiting score; a uniform exact all-p finite-e ranking in that region does not follow solely from a score that accumulates at infinity.

## Proof

The a-slot numerator obtained by stripping the period P has one uniform weight-one remainder, even after conditioning on all the other remainders; the conditional number of remainder tuples is therefore independent of the target class mod P. The mean of the total remainders is a((r+1)P−S)/2, where S=Σp^j. The leading polynomial after division by its constant factor is v^α; its averaged first correction is α a S/(2P) v^(α−1). The complement has leading degree β and first correction β(m−a)S/(2P). The same block-variation argument as in the two-slot proof controls the oscillating part uniformly. On a strict interval the ordinary sum contributes the endpoint term −f(x)/(2eP). For the averaged carry use
```
[(a−ms) f(s)]' = [aα/s + (m−a)β/(1−s) − m(α+β+1)]f(s).
```
Integrate, subtract the full-interval correction times F(x), and divide by I. This leaves just (a−mx)f(x) for the carry. Convexity of a reciprocal prime coordinate in the score is unchanged.

The coalition formula says which part of the finite simplex is really being measured. It is invariant under permuting labeled slots inside the two groups; it does not say that replacing one joint inequality by independent inequalities preserves the gate. It also does not supply global Frobenius descent.
