# Completed Frobenius fixed points are exactly smaller-field charts

**Status:** a derived descent theorem for the measured-lattice scalar extension actually available in the Project Zeros Lean source. This is not a claim about cross-prime descent, prismatic legs, a global shtuka, or a Lean formalization of the new proof.

Let k be a finite field, let N be the completed algebraic scalar extension of M from k to its algebraic closure, and let E_F in each arity be the closure in N of the charts (B A).map t with t over the finite intermediate field F. Write H_F=Gal(kbar/F). Then
$
N^{H_F}=E_F.
$
Moreover a nearest point of E_F exists for the rank metric, and satisfies the exact variational formula
$
\operatorname{dist}(X,E_F)=\min_Y\int_{H_F} d(Y,gX)\,dg
\le \int_{H_F}d(X,gX)\,dg .
$
A single generator tests **exact** invariance but cannot replace the whole orbit in the quantitative bound uniformly across finite degrees.

## What is present in the source

See the [pinned M88240 source](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M88240.lean#L16-L80) and the [decoded coefficient action](decoded-base-change-frobenius-completion.md). The fields of `w322504.BaseChange` give an aritywise bounded lattice map, preservation of mass, base-matrix images/preimages, the regular-representation mass rule `reg`, and chart density. `w332460` supplies completed scalar extension for any algebraic intermediate field. The concatenation proof in [the same file](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M88240.lean#L118-L152) explicitly realizes a join as one chart. Completeness and strictly monotone modular mass are documented at `M49428.v452909` and `M96269.w863387` in the preceding note; the rank metric is d(U,V)=2μ(U∨V)−μ(U)−μ(V). The new argument uses more than scalar Frobenius invariance.

## 1. Finite orbit joins descend without dividing by the degree

If F⊆K are finite, take a basis β_i of K/F and write t=Σ_i β_i t_i with t_i over F, C=(BA).map t. Then
$
\bigvee_{\sigma\in\mathrm{Gal}(K/F)} C^\sigma
 =\bigvee_i(BA).\operatorname{map}(t_i).
$
Indeed each σ(t) is a linear combination of the t_i. Conversely the embeddings matrix (σ(β_i)) is invertible: its transpose times itself is the nondegenerate separable trace pairing in this basis. Therefore each t_i is a linear combination of the σ(t). On both sides inclusion follows from the image-of-a-sum bound: for a common source, apply the same input to each summand, then take the containing join. This uses diagonal and sum matrices, not element representatives for the abstract subobject. A finite join of F-charts is an F-chart by concatenation. This proves the orbit-hull identity even when the characteristic divides the extension degree, where division by the group order would be wrong.

For clarity E_K is a complete bounded sublattice in N, not just a set of limits. Construct a K-extension N_K with `w332460`. Send each dense K-chart of N_K to the chart with the same presentation in N. Its mass agrees by `reg` for K/k applied in the two carriers; masses of joins agree by the concatenation chart. Hence the map is a well-defined isometry and extends from dense charts with image precisely E_K. It preserves joins, bottom, top and mass. It preserves meets as well: its image of a meet lies below the meet of the images, and modularity forces equal masses. The finite coefficient action on E_K is the ordinary finite Galois action on charts, extended by continuity.

If X∈E_K is fixed by Gal(K/F), choose K-charts C as close as wanted. Each conjugate is equally close to X. Their join lies within [K:F] d(C,X), by the idempotent join contraction d(U∨D,V∨D)≤d(U,V) and telescoping. The join is an F-chart by the matrix identity. Therefore X∈E_F. This proof is for a *fixed* K; to let K grow, use the uniform argument below.

## 2. A rank-metric median with no group-degree loss

In any complete bounded lattice with strictly monotone finite modular mass, let a finite or compact group act by lattice isometries with continuous orbits. Define
$
 f(Y)=\int\mu(Y\wedge gX)\,dg-\tfrac12\mu(Y).
$
Minimizing mean distance is maximizing f. The inequality
$
 (Y\vee Z)\wedge U\ \ge\ (Y\wedge U)\vee(Z\wedge U)
$
and modularity give supermodularity: f(Y∨Z)+f(Y∧Z)≥f(Y)+f(Z). The function is continuous for d: meet is 1-Lipschitz, first for comparable pairs by modularity and then via their meet for general pairs.

**Attainment needs more than boundedness.** For an upward directed family, choose an increasing sequence of members whose masses approach the family supremum; it is Cauchy, and its limit is the join. For any family member, joining it to the sequence changes mass by at most the difference from the supremum, proving it is below the limit. The dual statement gives infima of decreasing chains. Choose Y_i with f(Y_i)≥sup f−2^(−i), take successive finite joins of each tail, and pass to their limit Z_i. Supermodularity gives f(Z_i)≥sup f−Σ_{j≥i}2^(−j). The Z_i decrease; their limit attains sup f. Exact maximizers are closed under finite joins, so the same directed-join argument gives a greatest maximizer. Its canonicity makes it fixed by the group, since Haar invariance preserves f. Thus a nearest fixed point exists; its distance to X is its mean distance to the orbit, which is at most the mean radius around X itself. No compactness of the measured lattice was assumed.

## 3. Pass to the algebraic closure without paying for an increasing tower

Suppose X is fixed by H_F. Approximate X within ε by a chart C over some finite K containing F. Each Gal(K/F) conjugate of C is within 2ε of C: lift the conjugation to H_F and compare to X. Apply the median in E_K. Its fixed output Y is at most 2ε from C and belongs to E_F by step 1. Therefore X is within 3ε of E_F for every ε, and E_F is closed. The reverse inclusion comes from fixing the coefficients of dense F-charts. Applying the compact-group median in N now proves the stated quantitative variational formula. The actual orbit action is pointwise continuous as proved in the preceding note, which makes the Haar integral well defined.

## 4. One generator cannot price the repair

In K^d with d even and K/F of degree d, choose any F-basis β_1,…,β_d and the conjugate columns v_j=(σ^j β_i)_i, j=0,…,d−1. The same embeddings-matrix argument makes these a basis, and coefficient Frobenius cyclically shifts it. Let U span d/2 consecutive columns. Its one-step displacement is 2. But σ^(d/2)U is complementary to U, so the triangle inequality with any fixed V forces d(U,V)≥d/2. Equality is attained by the zero and ambient subspaces. After dividing by ambient rank, the generator defect goes to zero and the actual descent distance stays 1/2. This is an exact analogue of agreeing on a named local step without controlling extensions of that step, rather than a failure of continuity.

The relational dictionary here uses the **join masses of pairs** to build the orbit-distance data; the global repair uses supermodularity, not arbitrary orientation of the pair comparisons. It is a same-prime gluing result. The actual higher-Witt height and real-place comparisons remain separate.
