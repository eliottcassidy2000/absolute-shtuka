# All-factor mixed Frobenius jets: the canonical missing-slot filtration

Extends the [two-factor mixed-defect calculation](https://github.com/eliottcassidy2000/absolute-shtuka/commit/556b5749c68e38a5132c5c2bea01b546550dfdff) and the [single conductor-jet clock](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5e04000e6ecac2ffddb0de6462c2d23491e9acbc). This is a finite tensor comparison over a perfect field, not global descent and not an assertion that independent transports may replace the original proof's common element.

Fix a common finite height h. For each factor \(A_i\subset B_i\), write \(K_i=\ker F_i^h,\ U_i=(F_i^h)^{-1}(A_i),\ Q_i=B_i/K_i,\ V_i=U_i/K_i\). Regard the Frobenius maps as semilinear with the same field twist (or linearize all by the common twist). Put \(B=\bigotimes B_i,\ U=\bigotimes U_i\), and let \(W\) be the pullback of \(\bigotimes A_i\) along \(F_B^h\).

**Exact equality after the canonical correction:**
\[
 W=U+\ker F_B^h,\qquad \ker F_B^h=\sum_i B_1\otimes\cdots\otimes K_i\otimes\cdots\otimes B_s.
\]
Indeed on the tensor of quotient spaces the map is injective, with image the tensor of the individual images. The intersection of \(\bigotimes A_i\) with that image is the tensor of the individual intersections (choose bases adapted to both subspaces in each factor). Thus W and U have precisely the same reduced image \(\bigotimes V_i\), and their difference lies in the displayed kernel.

**Named mixed-slot filtration.** Filter B by the number of explicit kernel factors (sum of tensors with at least j factors in K). Filter W and U by intersection. For each nonempty proper subset S of the factor labels, the associated graded slot of \(W/U\), with \(|S|\) kernel positions, is canonically
\[
 \left(\bigotimes_{i\in S}K_i\right)\otimes
 \left[\left(\bigotimes_{j\notin S}Q_j\right)/
             \left(\bigotimes_{j\notin S}V_j\right)\right].
\]
Slots with the same kernel cardinality form a direct sum in that degree. There is no claim of a canonical splitting across grades. One proof chooses in each factor complements of \(K_i\) inside \(U_i\) and of \(U_i\) inside \(B_i\). The tensor decomposes by named positions, and W consists of all terms with a K-position plus the pure U choice with no K. The filtration is independent of the chosen complements and its associated graded is the displayed one. The empty and all-kernel slots give no defect.

In particular, putting \(k_i=\dim K_i,\ r_i=\dim Q_i,\ a_i=\dim V_i\), the total defect is
\[
 \prod_i(k_i+r_i)-\prod_i r_i+\prod_i a_i-\prod_i(k_i+a_i).
\]
For two factors this recovers \(k_1(r_2-a_2)+k_2(r_1-a_1)\). For nonzero unital algebras, the pullback actually commutes with the tensor if and only if there is **no pair of distinct labels** i,j with \(k_i>0\) and \(r_j>a_j\). Necessity follows already from the slot S={i}, since all other reduced factors are nonzero; sufficiency follows in every slot. A single factor may have both features without causing a tensor defect if no other label supplies the complementary feature.

For ring factors \(\ker F_B^h\) is an ideal, and the formula supplies the minimal correction explicitly: add exactly the mixed kernel terms to the separate pullback, no extra reduced branch data. For split conductor charts at stable h, the Q's are the named reduced branch factors and the V's are the original branch-partition algebras, so the failure may persist indefinitely even though every individual jet clock has stopped. This tracks which factors cause the failure rather than only its total dimension.
