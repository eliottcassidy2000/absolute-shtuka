# Exact zero–full law for sharp-scale tangent runs on convergent steps

Use the notation of the [Hausdorff dimension calculation](project03-shifted-tangent-sharp-scale-hausdorff-dimension.md). For increasing convergent denominators q_j on one favorable side, with c_j=q_j||q_j alpha|| -> 0, let L_j=floor(a/sqrt(c_j)) for fixed 0<a<2sqrt(tau). The successful offset limsup has Lebesgue measure zero if sum_j 1/L_j < infinity and **full measure** if that sum diverges. This does not require arithmetic independence or a sparsification hypothesis on the selected indices.

The convergence half uses the prior cover by q_j intervals of radius O(1/(q_j L_j)). For divergence, the inner construction had radius eta L_j ||q_j alpha||/2 around q_j centers that are within ||q_j alpha|| of a common translate of the regular q_j-grid. Since L_j -> infinity, for all large j it contains the regular set G_j of q_j intervals of radius rho_j=eta L_j ||q_j alpha||/4 centered at exactly that translated grid. In particular mu_j=|G_j|=2q_j rho_j is asymptotic to a fixed positive constant times 1/L_j.

For every interval I on the circle, whole periods of G_j contribute exactly mu_j times their length. There are at most two boundary periods, whose contribution error is O(rho_j). Applying that inequality to the q_i components of G_i gives

    | |G_i intersect G_j| - mu_i mu_j | <= C q_i rho_j.

Because full consecutive convergent denominators satisfy q_(n+2)>=2 q_n, for any subsequence sum_{i<j} q_i <= C' q_j. Thus for S_N=sum_{j<=N} 1_{G_j}, its variance is O(sum_{j<=N} mu_j). The mean M_N diverges by assumption. Choose N_k with M_(N_k)>=k²; Chebyshev yields |S_(N_k)-M_(N_k)|<M_(N_k)/2 eventually almost everywhere by Borel–Cantelli. Consequently almost every offset lies in infinitely many of the inner G_j, and hence in infinitely many successful tangent-run sets.

This is a statement for the actual selected convergent steps, not all possible d, and says nothing about any one specified translated mark. It explains why the same almost-regular placement that produces the fractal dimension is enough for a sharp Lebesgue law: the previous scale has only q_i interval endpoints to pay for, rather than all candidate starting times.
