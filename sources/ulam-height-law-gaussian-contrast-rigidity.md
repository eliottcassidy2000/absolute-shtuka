# Which Gaussian shifts are invisible to the extracted height law?

This is a consequence of the allocation and translation formulas in [CP-108, Two height laws for shtukas over Spec Z](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex). It uses those formulas under their stated field axioms. It does not assert existence of the axiom system, a common integral pivot, or a Frobenius comparison map.

## Exact equality criterion

Let M be the vector matroid of the spanning columns v_i, with ground set E. Let L consist of shifts that are constant on each connected component of M, independently across components. Loops and coloops are singleton components.

Write the height functional in the CP-108 allocation form
```
J(b) = max over feasible ν of (A(ν) + b·m(ν)),
m_i(ν) = ν_i(R),     A(ν) = sum_i ∫t dν_i(t).
```
The score laws μ_i have finite first moments, ν_i ≤ μ_i, and |A(ν)| ≤ C = sum_i ∫|t| dμ_i(t). The set of attainable mass vectors is exactly the matroid base polytope, the convex hull of the basis indicators.

Indeed, selecting all of a column's tail for i in S and none outside S gives m(S) ≤ rank_M(S); exhausting the columns gives m(E)=rank_M(E). To see that these bounds put m in the convex hull, order any weight vector decreasingly. Its pairing with m is a sum of the nonnegative successive weight drops times the ordered prefix masses, plus the last weight times m(E). Greedy attains all the prefix rank bounds with one basis, even for weights of mixed sign. Separation proves membership. Conversely, for a basis B take ν_i=μ_i on B and zero elsewhere. At every threshold the column spaces in B form a direct sum, so these allocations obey every tail constraint, not just the subset constraints. Convexity realizes their convex hull.

Consequently for every b,u,
```
lim as s→+∞ of J(b+su)/s = max_B u(B),
lim as s→−∞ of J(b+su)/s = min_B u(B).
```
This follows also from the bound |J−h_M|≤C for the basis support function h_M. If u∈L, every basis gives the same sum c(u)=sum_C u_C rank_M(C) and J(b+su)=J(b)+s c(u). Conversely, if all basis weights agree, two elements in a circuit have equal weights: extend that circuit with one of the two elements omitted to a basis, and exchange the other element for the omitted one. Circuits generate the component relation, so u∈L. Thus along *every* line in any direction outside L, J is nonaffine, no matter what the base flags are.

For any centered Gaussian G,
```
E J(b+G) = J(b) for some b
  ⇔ range Cov(G) ⊆ L
  ⇔ E J(b+G) = J(b) for every b.
```
Take a supporting affine function of J at b. The nonnegative difference from it can have zero expectation only if it vanishes identically on b+range Cov(G), by continuity and full Gaussian support on that affine plane. A direction outside L rules that out. Conversely, the component-wise linear shift contributes just its mean, zero. In CP-108's independent added-block model we may use the symmetric Gaussian with either shift sign, so this characterizes exactly when that rank calculation's integrated height is unchanged. The paper's common shift is one case; disconnected column systems admit independent shifts on their components.

More generally, if two Gaussian covariance matrices satisfy Σ₂=Σ₁+Δ with Δ positive semidefinite, the Σ₂ height is strictly larger at every b unless range Δ ⊆ L, in which case the two heights agree everywhere. Apply the assertion conditionally on the first Gaussian before averaging over it. This is a test in positive-semidefinite order, not a claim that an ordering of heights determines an ordering of covariances.

## An exact contrast read

Put J_Σ(b)=E J(b+G), and let 0≠u∈range Σ. Choose σ>0 small enough that Σ−σ²uuᵀ is positive semidefinite, and split G=H+σZu with Z standard normal independent of H. On each line b+H+tu, the distributional second derivative of J is a finite positive measure with total mass
```
W(u) = max_B u(B) − min_B u(B).
```
The mass is the difference of the limiting slopes; these are the preceding two ray limits by convexity. Convolution on that line by the strictly positive Gaussian density and then averaging H gives the classical directional second derivative of J_Σ. This uses only bounded total mass W(u) to pass derivatives of the smooth kernel through the average, or equivalently convolution of the second-derivative measure. Its integral over the line is exactly W(u) by Tonelli. Hence the curvature is strictly positive at every b when u∉L, and identically zero when u∈L. In particular, smoothing over all component contrasts gives positive Hessian on those contrasts with precisely the component-constant null space. No joint probability law for the original flags is used.

Smallest circuit example with nonparallel nonzero columns: e₁, e₂, e₁+e₂. With zero paths, J is the sum of the largest two weights. At b=0 the signed shift σZ(1,−1,0) gives J_Σ(0)=σ√(2/π), and W(1,−1,0)=2. Shifting these three together contributes zero. Appending a fourth column e₃ makes a singleton component: any centered Gaussian shift on that fourth column alone is also invisible.

## What this identifies in the comparison

The [one-height register](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/shared-height) keeps a single marked matrix across local and Archimedean reads. Here the correct quotient on the continuous side is not always “modulo the common shift”; it is modulo the independent shifts of the actual column matroid components. This supplies a rank-side check for a proposed Gaussian substitution: compute support connectivity from column circuits, then test whether its covariance survives the quotient. Positive contrast curvature detects a changed allocation problem, not a shared integral lattice or a geometric Frobenius action. For a released source application one still has to recover the named column system, justify the added-block translation for its path marks, and check the independent arithmetic hypotheses.
