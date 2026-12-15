# Which Gaussian transports does the Ulam height forget?

Scope: a deduction from [the Ulam height-laws note, equations (2) and (4)](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex#L56-L74). It does not assume those axioms are realized over Spec Z.

## Fixed board: an exact equality criterion

Let C be the compact convex set of the feasible allocation mass vectors from (2); let S be span(C−C). For an added disjoint common-chain block, write G for the centered Gaussian shift with covariance Σ and L=im Σ. Equation (4) with the column sum, Fubini, and cancellation of the mean reference shift give

    J_new(β) = E J(β+G) ≥ J(β).

There is equality at even one β if and only if L⊂S^⊥. In that case there is equality at every β. To see this, take any optimal allocation at β, of mass m. Its affine functional supports J at β. The nonnegative gap from this support has zero expectation iff it vanishes on β+L, by continuity and full Gaussian support there. If another feasible mass m' differs in some direction h∈L, its affine functional eventually overtakes the support on β+t h for one sign of t. Thus all feasible masses agree on L. Conversely that agreement makes J affine along every L-translate. In particular, a nontrivial transport outside S^⊥ gives strict increase at *every* finite shift, not just at ties. This is conditional on the cited translation formula, not a property of arbitrary local height equalities.

## Minimal probes: reconstruct the contrast covariance without any base flags

Allow the same block on m marked columns, and use rank-one pair tests: keep columns i,j, both equal to 1, and take both base paths zero. Equivalently retain m labels and turn the other columns into zero columns. The height after transport is E max(G_i,G_j)=sqrt(d_ij/(2π)), where d_ij=Var(G_i−G_j). Indeed each of the two zero-base flags is a threshold of one shifted score, and the rank of their sum is the tail of the maximum. Write H=I−11ᵀ/m. Then

    H Σ H = −(1/2) H D H,    D=(d_ij).

This is the entire covariance visible to any centered height probe: J(β+t1)=J(β)+rt, so the discarded common component has zero expectation even if correlated with contrasts. Conversely the pair probes recover every contrast, including the rank and kernel of the contrast covariance. For arbitrary positive definite contrast covariance, every one of the ordinary labeled pair readings is needed for exact covariance recovery from such a bank: the space of centered symmetric matrices has dimension binom(m,2), and the displayed formula is a linear inverse of the contrast-variance map. Small perturbations of an interior covariance can therefore change just one omitted variance. To detect *only* common transport with rank-one pair probes, a spanning tree is necessary and sufficient: zero variance forces equality along its edges, whereas a disconnected bank misses independent common shifts on its components.

## Project 11: what is still not a covariance read

The distinction is structurally parallel to the [archive's metagraph endpoint Gaussian](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/05-knowledge/results/shannon_metagraph_line_height_endpoint_gaussian_20261212.md): an observable must specify which common mode is factored out. Here the marked labels survive all the way to the contrast matrix. But even reconstructing HΣH does not reconstruct the subspace tested by the source.

The definition [M56484, lines 78–101](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M56484.lean#L78-L101) first updates a marked ideal/subspace by a sum with an intersection of weighted gates and all witness products; the output requires one selected p for vanishing on the whole resulting subspace. A finite control explains why pair tests cannot replace the final intersection. In a 3-dimensional space take three distinct hyperplanes whose normals are e₁,e₂,e₃, or e₁,e₂,e₁+e₂. Every single and pair intersection has matching dimension; the triple intersection has dimensions zero and one, respectively. Thus covariance tomography and the marked multiway rule answer different questions. A source-level simplification must preserve the latter or prove a structural constraint excluding the second arrangement.

No global selection theorem, arithmetic estimate, or absolute-shtuka existence is proved here.
