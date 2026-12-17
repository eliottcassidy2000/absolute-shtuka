# When can ordinary cancellation replace the Artin pole's exponential mark?

In [the pole boundary-square split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ec210a5c25ae4600b09a8778bccd71f6700ff124/sources/artin-explicit-formula-pole-boundary-square-and-tail-energy.md), the positive square is killed by a particular exponential moment. The [original assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M50667.lean#L146-L166) keeps the aggregate pole separate from the weighted logarithmic derivative. On this isolated pole term we can compute exactly when the cheaper ordinary mean-zero constraint suffices.

## Continuum: the sharp cutoff is aT=2

For real H∈L²[0,T], a>0, write
```
F(t)=∫_t^T exp(a(u−t)) H(u) du,
Q(H)=∫∫ H(u)H(v) exp(a|u−v|) du dv = F(0)^2−2a∫F².
```
The positive factor 1/(2|G|) in the pole term is irrelevant to sign. Since H=−F′−aF and F(T)=0, ordinary mean zero gives F(0)=a∫F. Consequently
```
Q(H) = a²(∫F)^2−2a∫F² ≤ a(aT−2)∫F².
```
For aT≤2 it is strictly negative for nonzero H: at equality in the bound, F would be constant, incompatible with F(T)=0 except for the zero function.

For aT>2 the sign is not always negative. The admissible functions F∈H¹ with F(T)=0 and F(0)=a∫F are dense in L². Take smooth compactly supported approximants and add a boundary bump of height one at 0 and vanishing L² norm, with coefficient chosen to enforce the linear relation. The bump's boundary-minus-integral tends to 1, so the correction coefficients stay bounded. Approximate the constant function 1 in this way; Q tends to aT(aT−2)>0. Thus the ordinary cancellation works up to and including the threshold, and fails above it. A mean-zero H with Q(H)>0 can also be taken smooth and supported inside (0,T), by approximating the resulting H in L² and correcting the mean with a single fixed smooth bump.

## Finite mesh: the cutoff is a sum of hyperbolic tangents

Take n≥2 samples x_1<...<x_n, and impose Σ h_i=0. Let q_i=exp(a(x_i−x_(i−1))) for i=2,...,n. The inherited LDLᵀ with cumulative factor L gives f=Lᵀh, so h_i=f_i−q_(i+1)f_(i+1) for i<n, and h_n=f_n. Thus f_1=Σ_(i≥2)(q_i−1)f_i and the restriction is
```
Q_mesh(h) = (Σ (q_i−1)f_i)^2 − Σ (q_i²−1)f_i².
```
Rescale f_i by sqrt(q_i²−1). The matrix in these coordinates is −I+vvᵀ with v_i=(q_i−1)/sqrt(q_i²−1). The transition parameter is exactly
```
τ = ||v||² = Σ_(i≥2) (q_i−1)/(q_i+1)
            = Σ_(i≥2) tanh(a(x_i−x_(i−1))/2).
```
There is strict negativity for τ<1, one null direction for τ=1, and one positive direction for τ>1. For three balanced samples x=(0,g,2g), the test vector (1,−2,1) gives Q=2(q−1)(q−3), q=exp(ag). This crosses at q=3 exactly; for example q=2 gives −2 and q=4 gives 6. For two samples the form is always negative on the zero-sum line.

Refining a mesh while holding its endpoints fixed increases τ, because tanh(u+v)<tanh(u)+tanh(v) for u,v>0. As its largest gap tends to zero, τ→a(x_n−x_1)/2; for a finite mesh it is strictly smaller than that limit. In particular the continuum endpoint aT=2 has strictly negative finite restrictions, and coarse sample negativity above 2 is not a continuum certificate.

## Optional weighted cancellation

For a real C¹ mark w with w(0)≠0, the constraint ∫wH=0 instead gives F(0)=−∫(w′−aw)F/w(0). The exact nonpositivity test on this isolated kernel is ||w′−aw||²₂ ≤ 2a w(0)². The proof uses Cauchy–Schwarz and the same density argument, choosing the boundary-bump coefficient using w(0)+∫(w′−aw)bump, which tends to the nonzero w(0). At equality the restriction can be null only if F is proportional to w′−aw and satisfies both endpoint conditions and the mark. The exponential w=e^(at) has vanishing defect; there is then no length cutoff.

Archive draws: [affine matching autocorrelation](https://github.com/eliottcassidy2000/math/blob/4cc2f76fee43d0134b8464a8f71bd132e3c2a277/research/tournament_affine_round_robin_autocorrelation_second_order_20261215.md) separates a rank-one imbalance from quadratic energy; the [falling-factorial cancellation](https://github.com/eliottcassidy2000/math/blob/25edf17c40511dc954261fd6692401dc277e64b4/research/heraclitus_roth_actual_odd_five_moments_256_20261215.md) distinguishes cancelling one marked moment from controlling another; the [cyclic arc counts](https://github.com/eliottcassidy2000/math/blob/9adaa6b7600b5e8833e26b2fba81ca56e2eeade7/research/weil-gilbreath-overlapping-arc-reports-exact-tariff.md) motivate tracking each gap rather than their total on finite marks. These are three distinct comparisons. No claim about the logarithmic-derivative term, admissibility of every aggregate H in the full released package, or absolute-shtuka existence follows.
