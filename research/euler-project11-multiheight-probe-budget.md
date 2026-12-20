# The probe budget is exact for arbitrary ordinary-coordinate heights

The [two-height budget](https://github.com/eliottcassidy2000/absolute-shtuka/commit/6e57906a1cdf637a4d95f9b51397f8c63e0d93b4) extends to independently marked ordinary-coordinate directions at arbitrary ambient heights. Let
\[
 R=K[X_1,\ldots,X_n]/(X_i^{p^{d_i}}),\qquad
 I=(X_i^{p^{b_i}}:b_i<d_i),
\]
over any characteristic-\(p\) field, with \(b_i\in\{0,d_i\}\). Put \(h_i=d_i-b_i\) and arrange the \(h_i\)'s in decreasing order. For \(k\) arbitrary probes \(f_j\in I\), the exact minimum quotient dimension is
\[
 \min \dim_K R/(f_1,\ldots,f_k)
 =p^{\sum_i d_i-\sum_{i\le \min(k,n)}h_i}.
\]
Under the perfect pairing used in the Witt model this is the same minimum common kernel dimension. It includes arbitrary sums of monomial multiples across directions, not just coordinate probes.

**Proof by separating the tallest probe directions.** If all \(h_i=0\), then \(I=0\) and there is nothing to prove. Otherwise let \(h>0\) be their maximum and \(S=\{i:h_i=h\}\). Put \(Y_i=X_i^{p^{b_i}}\). Every element of \(I\) is killed by its \(p^h\)-th power by Frobenius. If \(k\le |S|\), the familiar module bound applies directly: lifts of a basis of the quotient by the \(k\) probes span \(R\) over the subalgebra they generate, by nilpotent iteration; the latter is spanned by at most \(p^{kh}\) monomials. Hence the quotient dimension is at least \(\dim R/p^{kh}\), attained by tallest coordinate probes.

Now \(k>|S|\). Extend to \(K(t)\) and perturb the first \(|S|\) probes to \(g_i=f_i+tY_i\) for \(i\in S\). The generic quotient dimension cannot increase, by the rank of the full multiplication matrix of the probes over \(K[t]\). Map the tallest \(X_i\) to \(g_i\), keeping all others fixed. The map respects their defining nilpotence by the \(p^h\)-power argument. Its cotangent map has invertible square tall block (determinant monic in \(t\)); the remaining columns are identity columns. Nilpotence and Nakayama make it an automorphism, preserving \(I\) by inclusion and dimension equality. Eliminating the first block reduces to the smaller list, with the lower heights unchanged. Induction proves the displayed formula in this ordinary-coordinate variant.

This proves the formula for ordinary-coordinate probes with arbitrary ambient heights. Different positive power thresholds in one ambient algebra are not covered by this argument. This is local operator algebra only.
