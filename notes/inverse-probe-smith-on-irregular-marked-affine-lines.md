# Inverse-probe Smith exponents for an irregular marked affine line

In [M67108:71–81](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67108.lean#L71-L81), X is a function on its supplied indices, subject to a separate admissibility condition; it is not quantified as an affine line of centers. [M56765:123–145](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56765.lean#L123-L145) reuses this fixed X as the compatible lift varies. The following test applies if one can identify a named affine subline in that layout, without requiring that all p-adic centers on that line be available. It generalizes the [full affine-line calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a41425f454074b3c0d88197aac85efef8baa4f3/notes/affine-unit-line-exact-inverse-center-smith-depths.md).

Let O be the integers in an unramified degree-d extension of Q_p, and let β generate the residue field. Fix t≥1, u=p^t β, and a nonempty named set S⊂Z_p. Choose a₀ arbitrarily in S, then choose a_j minimizing v_p(B_j), B_j=∏_(i<j)(a_j−a_i), until r=min(d,|S|) distinct nodes have been chosen. This is [Bhargava's p-ordering](https://collaborate.princeton.edu/en/publications/p-orderings-and-polynomial-functions-on-arbitrary-subsets-of-dede/). Write w_j=v_p(B_j), including w₀=0.

The Z_p-span of (1+a u)⁻¹ for a∈S has rank r and its r finite Smith exponents in O are **tj+w_j**. The r chosen inverse centers already generate the whole span.

**Proof.** For a∈S, N_j(a)=∏_(i<j)(a−a_i)/B_j is integral by the defining minimum. The Newton divided difference of g(a)=(1+a u)⁻¹ at a₀,…,a_j is (-u)^j/∏_(i≤j)(1+a_i u). This follows by induction from the two difference quotients, or by multiplying out the rational Newton identity. Set v_j=B_j(-u)^j/∏_(i≤j)(1+a_i u). At the chosen nodes the coefficients N_j(a_i) form an integral triangular matrix with diagonal 1, so their inverse-center span is exactly the span of v_j.

Multiply these vectors by the common unit ∏_(i<r)(1+a_i u). After factoring out B_j(-p^t)^j, the remaining columns are β^j ∏_(j<i<r)(1+a_i u), an integral triangular basis of the direct summand with powers 0,…,r−1, each diagonal coefficient 1. This proves the claimed Smith exponents since the power basis is integral (its reduction is a basis) and w_j is nondecreasing. If r<d the chosen nodes exhaust S. Otherwise the exact Newton remainder on any a in S is
```
 (-u)^d ∏_(i<d)(a−a_i) / ((1+a u) ∏_(i<d)(1+a_i u)).
```
The product valuation is at least w_(d−1), so the remainder belongs to p^(t(d−1)+w_(d−1))O and hence to the chosen full-rank lattice. This proves spanning even when S is sparse or infinite.

**Residue-tree consequence.** If S is a union of balls a_i+p^(h_i)Z_p with h_i≥1 and distinct a_i mod p, each branch supplies its own candidate w-list h_i k+v_p(k!) for k=0,1,… . Distances between branches are units, so the global w-list is the sorted merge of those branch lists. In particular, two marked branches of the same radius replace j by floor(j/2) in the occupancy term, but **not** in the separate tj slope term. A single branch adds h_i to that slope. Thus two sets with the same number of residue branches but different depths can require different inverse registers.

By perfection of the unramified trace pairing, the associated linearized norm experiment on p^hO at precision n, for 2h≥n>h, has finite lane lengths (n−h−tj−w_j)_+ and zero in the remaining ambient directions. This tests probe occupancies on a supplied affine line. It proves neither that a line exists inside the released internal X-table, nor that its columns or their inverses remain in the source-certified family when the layout is changed.
