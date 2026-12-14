# Finite-lattice calibration of the released adelic degree rules

## What the release supplies

[Andrew Sutherland's verification index](https://math.mit.edu/~drew/alpoge-anon-claude/) checks the 41 published Lean targets; it does not list a target or standalone definition called absolute shtuka. Checking those targets does not itself identify the intended geometric object. The useful entry point here is a **released proof interface**. In the pinned source mirror, [M32461](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M32461.lean#L22) has an integral local subobject system and a residue system; its integral comparison preserves an intersection with a matrix preimage but only requires inclusion for a matrix image. Its residue comparison also bounds an image defect by the integral local defect. [M33392](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M33392.lean) weights the defects with log p and uses the resulting sum in degree inequalities for injections and cuts. [M17294](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M17294.lean) adds a product rank on specified disjoint-support objects. This source trail was pointed out by the [independent foundations audit](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/main/checkpoints/CP-096-released-lean-proof-foundations-audit.md); these specific interface files have been read, but this note does not independently rebuild the release.

Below is a finite classical model for selected rules, with exact versions of the injection and cut inequalities and an explicit obstruction to naive residue specialization. This is not a model of the whole released entropy geometry and not a reconstruction of Alpöge's unpublished absolute-shtuka definition.

## A single finite lattice, with both kinds of size retained

For a rational subspace V of Q^n put Λ(V)=V∩Z^n, and deg(V)=−log covol(Λ(V)), measuring covolume inside V_R with the inherited Euclidean metric. Let g:Z^n→Z^m be an integral matrix injective on V, and put
```
I(g,V) = [Λ(gV):g Λ(V)],
δ_p(g,V) = length over Z_p of Λ(gV)_p / gΛ(V)_p.
```
The local term is finite; by Smith normal form Σ_p log p · δ_p = log I(g,V). On the metric side the image lattice has covolume Jac_V(g)·covol(Λ(V)), with Jac the product of the singular values restricted to V. Dividing by the saturation index gives the exact identity
```
deg(gV) = deg(V) + Σ_p log p · δ_p(g,V) − log Jac_V(g).
```
Both sides describe the **same image**, not a collection of independently selected local representatives.

If r=dim V, M=max |g_ij|≥1 and w_i is the number of nonzero entries in row i, then
```
log Jac_V(g) ≤ r log M + (1/2) Σ_i log(1+w_i).
```
Indeed use an orthonormal basis Q of V_R. Row i of gQ has norm at most M sqrt(w_i). Cauchy–Binet and Hadamard bound Jac² by M^(2r) times Σ_|J|=r ∏_(i∈J) w_i, which is at most M^(2r)∏_i(1+w_i). This yields the shape of the released injection rule with a sharper row coefficient **in this classical model only**. The standard Euclidean integral wedge norm also gives deg(V)≤0. Orthogonal direct sums add degrees, and permutations of the coordinate factors preserve them.

### The cut identity

Let V⊂Q^m⊕Q^n, K=V∩Q^n, P=π(V) for first-factor projection, and Λ=Λ(V). Orthogonally project Λ along K_R; its quotient lattice has covolume covol(Λ)/covol(Λ(K)) by taking a basis of the primitive kernel and extending it. The induced isomorphism A:V_R⊖K_R→P_R has all singular values ≤1. Its lattice image is πΛ, not necessarily Λ(P). This gives
```
deg(K)+deg(P) = deg(V) + log [Λ(P):πΛ] − log Jac(A)
             ≥ deg(V) + log [Λ(P):πΛ].
```
In particular the local index and the real angle term must not be swapped. The dimension loss in the released cut rule is not needed for this Euclidean projection model.

### Explicit normalization and tensor multiplication

The same proof works on V⊂(Q^N)^n with matrices g acting as g⊗I_N. Divide each rank, degree and local length by N. This gives mass one on a single coefficient factor and leaves the row-size inequality in the same form (each old row is repeated N times). For two independent Euclidean lattice blocks with injective integral maps, applying Smith normal form to their saturated images shows that δ_p of the tensor image is r_2δ_{p,1}+r_1δ_{p,2}: the elementary divisors are pairwise products of the two input lists. The restricted real Jacobians obey the same identity after taking logs. Consequently the exact degree identity tensorizes, and normalized ranks multiply when the new coefficient dimension is N_1N_2. This verifies the ordinary independent-tensor operation only, not the released entropy-filtered product on its full domain.

## Two tests that distinguish this from naive specialization

**Incremental column joins.** Given marked integer columns v_1,…,v_s, saturate the rational span after each column. A dependent column has no cost. At an independent column i, the finite defect group is the quotient of the new saturated lattice by the previous saturated lattice plus Z v_i. Its order is the content of v_i in the free quotient by the previous saturation. The product of these orders equals the saturation index of the lattice generated by the **rank-increasing selected columns**: induction multiplies by each new index, since the newly independent cyclic span intersects the preceding span trivially. In particular the product is the gcd of their maximal minors, at most their Euclidean exterior volume. Dependent columns can improve the true index of the full unsaturated column list, so substituting that final index for the incremental defect would be wrong. For columns (2,0),(1,0),(0,3), the marked incremental product is 6 and the full column index is 3.

**A residue intersection requires a correction.** Put S=Λ(V), T=Λ(W) in Z^n, both saturated. Reducing S and T modulo p^a gives embedded modules S_a,T_a in (Z/p^a)^n. Reduction of their intersection fits into the exact sequence
```
0 → (S∩T)/p^a → S_a ∩ T_a
  → Tor_1^Z(Z^n/(S+T), Z/p^a) → 0.
```
To see this, tensor 0→S∩T→S⊕T→S+T→0 (the first map is the signed diagonal), which remains exact since S+T is free. The kernel of the subsequent inclusion into (Z/p^a)^n is the stated Tor term. If e_j are the p-adic Smith exponents for the saturation of S+T, its length is Σ_j min(a,e_j); at a=1 it counts the number of lost Smith directions rather than their valuations. For S=Z(1,0), T=Z(1,p^e), e≥1, the rational intersection is zero but the two residue lines coincide modulo p, and the full p^a defect has length min(a,e). So local integration *before* reduction is not interchangeable with simply taking intersections in the residue vector space.

## Boundary and next test

The calibration captures additive degree, injections, cuts, ordinary independent tensor maps, and a marked column-join comparison. It does **not** construct the released normalized entropy filtration, its local rank-preserving characteristic-p systems, arithmetic Frobenius descent, or an arithmetic Weil base. In particular we have not verified that the classical marked minor bound equals the specific weight construction in M32461, nor that classical limits can satisfy every released axiom at once. The next check is to derive an actual comparison functor on one elementary entropy family from the published definitions, and test it on this residue-intersection witness before trying to globalize it.
