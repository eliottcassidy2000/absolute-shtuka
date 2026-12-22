# Project 03: factor the Cramer height by row powers and repeated-root jets

This follows the previous [root-multiplicity simplex correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4b87c3cb1a8eb614c0e3ac152e1ca6fb662b3dd/research/heraclitus-project03-skolem-multiplicity-simplex-sharp-coupled-height.md) back one declaration to the actual interpolation lemma. The original [M29836.w414228, lines 64–119](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M29836.lean#L64-L119) uses Cramer's rule for matrix V and replaces **every** matrix entry by N^N H^N, H=M+1, and then multiplies by N!. Its reading edition is [ExponentialPolynomialInterpolationBounds.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/E/ExponentialPolynomialInterpolationBounds.lean). The old coefficient budget is R0=N! N^(N²) H^(N²). We can leave the interpolation data, common multiplier and exact integral coefficients unchanged; the improvement is an upper bound on the same objects.

## 1. Weighted Hadamard coefficient estimate

Let N≥2, q=N−1, S=N(N−1)/2. The distinct nonzero integral bases alpha_i have house ≤H, positive multiplicities m_i with sum N. The matrix uses rows k=0,...,q, columns (i,j) with 0≤j<m_i, and entries k^j alpha_i^k. (Zero multiplicities can simply be dropped, if present in the input type.) Put J=sum_i m_i(m_i−1)/2. Define

    B(m)=product_i product_{0<=j<m_i} (1 + q/(2j+1)).
    R(m)=ceil(H^(S+1) q^J sqrt(B(m))).

**The exact same Cramer multiplier D and each coefficient of every returned P_i have house ≤R(m)**, with integrality as before.

Proof: at any embedding of K into C divide row k by H^k and column (i,j) by q^j. The resulting column has Euclidean norm at most
    sqrt(sum_{k=0}^q (k/q)^(2j)) ≤ sqrt(1+q/(2j+1)).
The latter is the endpoint plus the integral for the increasing function on [0,q], with j=0 using the constant function. Restoring the row and column factors and applying Hadamard gives |sigma D|≤H^S q^J sqrt(B(m)). For a replaced column (i,j0), undo all the same row scalings but omit that column scale q^j0; its new entries are b_k/H^k, |b_k|≤M. If H>1 its squared norm is at most M²/(1-H^(−2)) = H²(H−1)/(H+1) < H². If H=1 then M=0 and the column vanishes. Every other column is unchanged, so the corresponding Cramer determinant obeys the numerator bound H^(S+1) q^(J−j0) sqrt(B(m)/(1+q/(2j0+1))) ≤ R(m). The scalings are used only in a complex-embedding norm inequality, not applied to the integral data; the original determinant integrality proof can be reused verbatim.

For an order-only integer budget take J≤S and B≤N^N. Thus

    R_new(N,M)=ceil(sqrt(N^N)) (N−1)^S (M+1)^(S+1).

For N=1 use max(1,M); N=0 use 1 (empty determinant). Unlike the old N² exponents, both large exponents are halved, and when the roots are simple J=0 removes the (N−1)^S price altogether. At N=10,M=2, log10 of old R0 is about 154.27, new universal about 69.89, and the simple-root bound about 26.95. The expression with B(m) is computable without floating point: compare integer squares after clearing the product's rational denominator. A conservative integer budget can use the ceiling of the square root separately.

## 2. Exact multiplier factorization via confluent Vandermonde

The same interpolation matrix has an independent exact formula (natural block ordering)

    D = [product_i product_{0<=j<m_i} j! alpha_i^j]
        · product_{i<h}(alpha_h−alpha_i)^(m_i m_h).

Write k^j=sum_{h<=j} {j brace h}(k)_h, where braces denote Stirling numbers of the second kind and (k)_h=h! binom(k,h). The column change from the Taylor-jet Vandermonde columns binom(k,h) alpha_i^(k−h) to k^j alpha_i^k is triangular with respective diagonal h! alpha_i^h. At k<h the Taylor column is zero, so no negative-power issue. The Taylor-jet determinant is the confluent Vandermonde: introduce separate variables alpha_i+epsilon_{i,j}, apply divided-difference column operations within each i-block, then specialize all epsilons to zero. Divided differences of X^k converge to the coefficient binom(k,j) alpha_i^(k−j), and the ordinary Vandermonde product has had exactly the within-block factors divided out. The remaining cross-block factors are the stated product. This works algebraically over a characteristic-zero field, not only over complex numbers.

If C=sum_{i<h}m_i m_h then J+C=S. In particular house(D)≤H^S 2^C product_i product_j j!, and its nonvanishing follows directly from distinct nonzero bases. This formula is **not** the minimal rational integral denominator: one must not conflate the Cramer determinant with the [intrinsic impulse denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d990a2691d22610529a41849727e1aba10e5cc03/notes/project03-impulse-denominator-smith-invariant.md) or its repeated-root analog. The improvement in Section 1 needs no change of basis to an intrinsic denominator, so its height guarantee really applies to the existing source construction.

## 3. Numerical and source-transfer scope

Exact Bareiss checks at orders 2..7, bases taken from (-3,-1,1,3) and all ordered positive multiplicity compositions with at most four roots: 97 determinant factorizations and 573 Cramer coefficient bounds checked against the squared rational bound. The proof is uniform. The new smaller R0 can be substituted jointly into the progression regrouping and both subsequent cutoff branches in the prior note, provided the numerical definitions are changed along the entire chain. The original source hcast at M29836 currently rewrites to the old coarse radius, so a formal patch requires replacing that bound and downstream constant definitions; no Lean rebuild performed. Neither the A/C arithmetic theorem nor the actual unpublished shtuka definition is supplied by this matrix estimate.

## Three archive transfers and a peer connection

- [THM-2033 factorial Vandermonde](https://github.com/eliottcassidy2000/math/commit/c4e07d4d49ff4f6cbc43917f90294125431fc9ae) gives a factorial-moment Vandermonde whose ordinary determinant vanishes at tied degrees. Here the same structural lesson is rigorous at repeated *roots*: the jet columns replace duplicates, and their triangular diagonal product is explicit. We use only the exact determinant mechanism, not the separate conjectural NC2 wall.
- [Correct-scale eleven-column anchor overlap](https://github.com/eliottcassidy2000/math/commit/9097e5fc16b1b16cc0908b5497a7a11c69e339bf) shows that throwing away compulsory common charges loses a decisive multiplicative factor. Here every determinant term pays each row power exactly once; using N independent maximum powers discards that shared constraint.
- [Positive Pascal second factorial correction](https://github.com/eliottcassidy2000/math/commit/28df6f4886233a7fb1b4dcbb44e2a0d054074b32) separates endpoint slots from the factorial kernel before estimating the signed correction. Here the exact column endpoint plus integral bound 1+q/(2j+1) similarly retains the jet order rather than flattening all columns to one norm.
- [Neményi's four-edit icosahedral determinant census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4e0f850d12c59bfae9eceacb8a457791e3d21c73/research/nemenyi-project03-icosahedron-four-edit-cyclic-asymmetry-exact-census.md) turns a full determinant recomputation into exact four-by-four minors with a marked denominator. Our complementary factorization works on the recurrence-side Cramer matrix, and distinguishes its actual multiplier from a projective/intrinsic denominator.

The added ingredient is a row/jet-sensitive archimedean radius for the same integral objects that the source puts into its local/height comparisons.
