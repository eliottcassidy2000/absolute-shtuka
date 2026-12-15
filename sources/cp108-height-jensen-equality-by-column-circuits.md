# Exactly which CP-108 Gaussian translations preserve height?

This note extends the conditional calculus in [CP-108, Two height laws](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex), using its allocation formula (2) and rank-translation formula (4). It does not identify its axioms with the released Lean interface or construct a shtuka. It gives a precise test for where the numerical height forgets part of the added path data.

Let M be the vector matroid of the spanning named columns v_i. On the disjoint added block assume the flags are a chain as in (4), with centered Gaussian score vector G of covariance Σ. Define V to be the image of Σ, the linear support of G. Then at **every finite shift β**
```
J_(x+y)(β) ≥ J_x(β),
```
with equality at one shift (equivalently all shifts) precisely when V consists of vectors constant on each connected component of M. Singleton loops and coloops impose no condition. Equivalently, the added entropy quantiles y_i^* agree almost everywhere on each nonsingleton matroid component. The original added paths can differ across components, and the underlying base flags need not be compatible.

## Proof

**Integrate the translation formula.** Use CP-108 (4) for the sum of named column images. It gives J_(x+y)(β)=E[J_x(β+G)]. The pointwise rank profiles after subtraction of the reference step have absolute integrals bounded by the sum of column-tail first moments and the lower-tail moments of any fixed column basis (the same bounds used in CP-108), now including |G_i|. Thus Fubini applies. The fixed feasible set of formula (2) makes J convex and yields Jensen's inequality.

**Read the entire set of feasible slopes.** For a feasible allocation ν, write its slope m_i=ν_i(R) and intercept c=Σ_i∫t dν_i(t). Its slope is in the rank-r base polytope of M: in the tail constraint (1) take full tails on a subset I and empty tails elsewhere, giving Σ_(i∈I)m_i≤rank_M(I), along with m_i≥0 and total r. Conversely the indicator vector of every basis B is feasible by taking ν_i=μ_i for i∈B and zero otherwise. The tail spaces from independent columns form a direct sum, so they satisfy every inequality (1). For completeness the subset inequalities and fixed total cut out the convex hull of basis indicators: sort an arbitrary linear objective by descending coefficients, use summation by parts on the ordered initial segments, and greedily take a basis attaining the ranks of all those segments. This proves equality of support functions. Convexity of the allocation set now gives precisely the whole base polytope as the slope image.

**When can Jensen be an equality?** Fix an optimal affine form (m*,c*) at β. The continuous nonnegative function
```
D(g) = J(β+g) − J(β) − m*·g
```
has zero Gaussian expectation only if it vanishes on all of V. For any feasible (m,c), put δ=J(β)−(m·β+c)≥0. On V, D(g)≥(m−m*)·g−δ. If the linear term is nonzero on V, scaling a suitable g makes it positive, contrary to equality. Conversely if all slopes coincide on V, every feasible affine form has the same slope there and D is identically zero. The basis weights are constant for a direction g exactly when g_i=g_j for columns in the same matroid component: if i,j share a circuit, extend the other circuit elements to a basis and exchange i with j, proving necessity; for sufficiency, basis exchanges change only within components and connect all bases. Finally Σ comes from Gram products of the y_i^*, so var(G_i−G_j) is their squared L² difference.

**A quantitative local witness.** For any competitor affine form above, if σ²=(m−m*)ᵀΣ(m−m*)>0 then Gaussian integration gives
```
J_(x+y)(β)−J_x(β) ≥ E[(N(0,σ²)−δ)_+]
                   = σ φ(δ/σ) − δ Φ(−δ/σ) > 0.
```
For just two parallel columns and zero base flags at β=0 this is exact: the gain is the standard deviation of G₁−G₂ divided by √(2π). For independent columns any added shifts preserve the height, since the unique basis slope is fixed. Thus it is a circuit test, not a universal condition that every column have the same added path.
