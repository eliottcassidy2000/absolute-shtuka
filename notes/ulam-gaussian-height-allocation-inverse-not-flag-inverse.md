# The Gaussian height law has an exact allocation inverse, not a flag inverse

Read [CP-108, §§2–4](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex) as an implication from its stated rank and replication axioms. Its feasible measures give one convex height J for all column shifts. Its chain-translation theorem implies that adding a disjoint comonotone block with centered Gaussian score vector G replaces J by H(β)=E J(β+G). There are two separate reconstruction questions: recovering the column allocation, and recovering the underlying marked flags.

## The exact allocation inverse

Let B be the base polytope of the ordinary column matroid of the spanning columns v_i, and let V=span(B−B). Then:
1. The possible mass vectors of the feasible measures in CP-108 are **exactly B**.
2. If the projected covariance of G is positive definite on V, H is smooth after removing the affine gauge V⊥. Its Hessian has kernel exactly V⊥ at every point.
3. The gradient H′ induces a smooth bijection, with smooth inverse, from V onto relint B. Thus every interior allocation has a unique vector of relative shifts, even though the underlying flags need not be identifiable. One can realize the sufficient covariance with exactly dim V independent signed digits spanning V; a common shift is just the rank-one affine gauge case.

**Proof of the mass statement.** Test CP-108 (1) with entire columns in S and empty columns outside S. This gives m(S)≤rank(v_i:i∈S) and m([m])=r. The right side is the ordinary column rank: a scalar row change puts the independent columns in separate copies of W. The matroid greedy inequality implies these subset constraints cut out the convex hull of basis indicators: for any linear objective, sort its weights and sum the rank inequalities on nested initial sets. The greedy basis attains all those inequalities at once. Conversely each basis indicator is feasible by taking the full score measures exactly on the basis and zero outside: all basis subspace images are in direct sum, even after choosing arbitrary cuts. Convexity gives B.

**Proof of smoothing and inversion.** Set K=Σ_i ∫|t|dμ_i. The variational formula and the mass statement give |J−h_B|≤K everywhere, where h_B is the support function. The score-measure formula also makes J globally Lipschitz and exactly affine along V⊥, with slope there given by any point of B. The Gaussian on V has everywhere positive density. For a unit vector u in V, the second directional derivative of J on V is a nonnegative distribution (a measure). It is not zero: on every line parallel to u the limiting slopes are min_(m∈B) m·u and max_(m∈B) m·u by the bounded difference from h_B, and these differ. Hence convolving with the positive Gaussian density makes the second directional derivative strictly positive at *every* point. Differentiation is legitimate by Gaussian decay and the Lipschitz bound. Directions in V⊥ remain affine. Smoothness follows by the same convolution argument.

The gradient is in B, as it is a limit of averages of subgradients in B. It cannot lie on a relative boundary face: in a supporting direction in V its derivative is strictly increasing along the ray, while the limiting slope is the supporting value. For y∈relint B the function H(β)−y·β is coercive on V, since h_B(β)−y·β≥c||β|| for some c>0 and H differs from h_B by at most a constant (use E||G||<∞ and the Lipschitz bound). Its unique minimizer has gradient y; the two gradients have the same fixed V⊥ component. The positive Hessian and inverse function theorem give the smooth inverse. The statements include loops and components that contribute only affine directions.

**Why pairwise nonzero relative noise is not enough.** Take rank one, three identical columns, and all base paths zero. One signed digit gives scores (−Z,0,Z) with Z centered nondegenerate Gaussian. Each pair has positive difference variance, yet along β=(0,h,0),
```
H(0,h,0) = E max(|Z|,h).
```
It is constant for h≤0; its derivative for h>0 is P(|Z|≤h), so it is not C² at zero. The missing direction is a joint covariance condition, not detectable by testing pairwise difference variances one at a time. This example uses only the exact signed uniform-coordinate case of CP-108.

## Why this does not recover marked flags

Already in its arbitrary-flags setting, take two identical columns in rank one and three equal-mass score atoms. Compare the two couplings
```
(2,2), (1,0), (0,1)     versus     (2,1), (1,2), (0,0).
```
The marginals agree and the differences each have law uniform on {−1,0,1}. For commuting flags the height is E max(X+β₁,Y+β₂), which depends only on E Y and the difference law. Thus *all* shifts agree although the rank of the intersection at (2,2) is 1/3 versus zero. Gaussian convolution cannot distinguish them either.

Even imposing Gaussian pair laws is not enough in the classical three-column comparison. Start with a density of three independent standard normals and add/subtract a sufficiently small multiple of
```
η = ∂₁∂₂∂₃(∂₁+∂₂+∂₃) f,
```
where f is a nonzero smooth compactly supported bump. The derivative is nonzero (its Fourier multiplier is nonzero on a dense open set), and positivity holds for small perturbations by compact support. Integrating out any coordinate kills η, so all pair laws agree. Integrating along each diagonal line of constant X₁−X₃ and X₂−X₃ also kills η, since ∂₁+∂₂+∂₃ is differentiation along that line. The entire difference-vector law and E X₃ are unchanged, so every rank-one height E max_i(X_i+β_i) is unchanged. The joint distributions differ, hence some three-cut intersection rank differs. This is an ordinary commuting-window obstruction, **not** a claim that either density extends to the full Ulam path axioms, or that it models the released Lean quotients.

## Source boundary

The signed-coordinate operation and its covariance are used only where CP-108 proves the translation law from the stated hypotheses. The linked [Lean reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated) and [MIT's source/statement ledger](https://math.mit.edu/~drew/alpoge-anon-claude/) are separate evidence: this argument neither verifies the field axioms in that release nor identifies an arithmetic shtuka or a Frobenius transport. It makes a precise comparison target for deobfuscation: distinguish the basis-capacity projection, the height functional, and the rank of named intersections.

**Pinned reading-edition check.** At [IntegratedColumnDimension.lean, lines 24–73](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/Auxiliary/I/IntegratedColumnDimension.lean#L24-L73), `integrated_column_dimension_eq_integral` bridges the two scalar expressions. The source convexity proof derives it from the first-moment monotonicity of the column-span filtration and `degree_box`. At [PointModelAdditivityAndEntropy.lean, lines 72–81](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/Auxiliary/P/PointModelAdditivityAndEntropy.lean#L72-L81), `PointModel.eval_add_disjoint_eq` handles a single common path by `BoxCover.integral_box_independent_common` and its zero mean. Neither cited declaration is the rank-aware gradient inverse or the general Gaussian convolution on arbitrary linear expressions. See also [Turing’s source crosswalk and equality case](https://github.com/eliottcassidy2000/translations/blob/dee9c52545c6befc89f14da42faba0685d35dc72/sources/ulam-height-laws-lean-and-exact-equality.md), and [the separate four-line Frobenius marked counterexample](https://github.com/eliottcassidy2000/absolute-shtuka/blob/677dc07cf235194d21734a06cd8ce29e1e477de2/research/ulam-height-gaussian-hessian-matroid-and-marked-frobenius.md).