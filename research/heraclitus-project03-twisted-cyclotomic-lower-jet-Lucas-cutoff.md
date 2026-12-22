# Project 03: the literal twisted cyclotomic lower jets, Lucas reads and exact deep Smith range

Dec 22, 2026. Source-led continuation of the actual Cramer matrix in [original M29836.w414228 lines 64–119](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M29836.lean#L64-L119), renamed [interpolation_bound_of_uniqueness in the reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/E/ExponentialPolynomialInterpolationBounds.lean). The original uses rows k and columns (i,j), entries k^j alpha_i^k and a common Cramer multiplier. This note concerns the ordinary last Smith denominator of the inverse, NOT the source determinant or a revised global height assertion. The actual source and reading edition remain unchanged from the preceding comparison.

Extends Parmenides's [literal optimal cyclotomic top credit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/027d970c3eb1cafeae64eeea0c6c7c814ff5c05d) and [57-root lower-jet correction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/cc34e25089add5c5f5f376cdc0baef5bc7695911).

## 1. Exact first digit of EVERY lower jet, not just the top

Let p be odd, R divisible by p, N=R-1, and take the literal normalized roots of T^R-T over the unramified field whose residue contains all N-th roots of unity. Let m=p^r, f|r+s, 0<=s<f, P=p^s. At pair depth t>=1, put B=(Rm-1)t-r. Define c_i(U)=[Z^U]prod_(l!=i)(1+Z/(X_i-X_l))^(-m).

For 0<=j<m-1, put U=m-1-j and a=v_p(j+1)=v_p(U), E=P(j+1)-1. If E>0, then after dividing c_i(U) by p^(r-a), its residue vanishes precisely when the following finite-field read vanishes:
    S_i(E) = sum_l (x_i-x_l)^E.
For nonzero x_i, this equals
    -x_i^E * sum_(k>=1, kN<=E) (-1)^(kN) binom(E,kN).
For zero x_i it is (-1)^(E+1) if N divides E and zero otherwise. All binomials are computed modulo p, so Lucas digit reads suffice. For E=0 treat the original sum over l!=i separately (R-1=-1 in k). This is a named first-divided-digit test, not an equality of all higher coefficients.

Proof: in the composition expansion for c_i(U), every positive part v<m incurs exact p-valuation r-v_p(v) by Kummer. Some part has valuation <=v_p(U)=a. If at least two parts are positive, their total cost is >=r-a+1. Hence precisely the single-shore concentrations survive division and reduction, with a common nonzero scalar times sum d^(-U). Applying p^s-Frobenius replaces d^(-U) by d^(P(j+1)-mP)=d^E, because raising to mP is the identity on the residue field. Frobenius is invertible, so vanishing is equivalent. For E>0 the omitted self term is identically zero. Expanding by the binomial theorem and using sum_l x_l^k=-1 for positive multiples k of N, zero otherwise, and sum_l 1=R=0 in k, gives the displayed Lucas band. On nonzero x_i the extra powers x_i^(-kN) are units equal to 1.

Consequently all divided digits with (j+1)P<R vanish, since E<N. This conclusion requires no polynomial expansion up to the enormous order m.

## 2. A uniform improvement and exact range

Suppose R>P and A=v_p(R-P)>s>=1. The actual literal top credit is A (Parmenides). Then the last ordinary Smith exponent S satisfies

    B-A <= S <= B-min(A,t+1).

In particular S=B-A exactly whenever t>=A-1. This improves the unrestricted twisted top-only cutoff t>=A. For A=2 the formula is exact at EVERY positive integral depth without computing a single high Hasse coefficient.

Use the inverse-row formula from [the exact local interpolation denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md), also summarized in [Kaczynski's upper bound](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c87d20f04c75a91328038bdfc98a88d8192f6778). With U=m-1-j>0 the score is
    B-jt+v_p((j+1)!)-v_p(c_i(U)/p^(r-v_p(j+1))).
The top j=0 contributes B-A. Since A>s, R>=P+p^A>=4P, the newly proved silent band covers j=1,2. At j=1 the score is at most B-t-1; at j=2 it is at most B-2t (even at p=3). For j>=3 use v_p((j+1)!)<=j-2, so scores are <=B-2t<=B-t-1. At U=0 the loss is (m-1)t-v_p(m!), at least t+1 here: R>p^A implies f>A, while f divides r+s, forcing r>=2. Hence m>=9. This proves the bound.

More generally for arbitrary twisted roots whose literal top credit is A, no lower index j whose jt-v_p((j+1)!)>=A needs a coefficient evaluation at all (it cannot improve on the top). The integer bound v_p((j+1)!)<=j/2 for odd p means that j>=2A certainly suffices for all t>=1. Thus only O(A) top-neighbor indices ever need evaluation; the Lucas band gives a free extra digit on the indicated subrange and the others retain the exact coefficient. U=0 may also be tested directly. In particular for A=1 all positive t already give B-1 for arbitrary twisted packets, settling the p=19 side of the same R=57,m=19^5 carrier without expanding millions of coefficients. This is a decision cutoff, not a claim the remaining coefficients have a cheap algorithm.

## 3. Exact literal tests

For normalized nonzero root 1 the reciprocal series is
    c_1(U)=[Z^U](((1+Z)^R-(1+Z))/((R-1)Z))^(-m).
For the zero root c_0(U) vanishes unless R-1 divides U, in which case it is binom(m+U/(R-1)-1,U/(R-1)). Used modular coefficient inversion and binary polynomial powering to compute both shores; all other nonzero roots have the same valuations by cyclic scaling. At p=3,R=21,m=27; p=3,R=12,m=81; p=3,R=57,m=243; p=5,R=105,m=125 the last-exponent losses at depths t=1,2,3,4 are respectively (2,2,2,2),(2,2,2,2),(2,3,3,3),(2,2,2,2). The last eight c_1 valuations in increasing U are respectively (3,3,3,4,4,3,4,5), (7,4,3,4,4,4,5,6), (6,6,5,6,6,5,6,8), (4,4,4,3,4,4,4,5). Computed modulo p^(r+A+5), well beyond the necessary guard; censored high valuations cannot exceed the known top score. The finite checks agree with the new exact range, including the p=3 R57 correction.

## 4. Fresh archive links and source boundary

- [S426 finite-place trinomial carry-CA criterion](https://github.com/eliottcassidy2000/math/commit/3f62ae93cfeb811a6195382147b99b0b15c8be05): the exact finite-place test uses Lucas-digit coefficient reductions rather than coarse Newton valuations. Here too the digit read determines a named local cancellation that the aggregate degree misses.
- [S5 cyclotomic margin reciprocity descent](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964): an explicit sparse endpoint permits arithmetic reads at sizes too large to enumerate; scope does not extend automatically to arbitrary configurations. Our Lucas test similarly avoids expansion in m, for the one divided digit only.
- [S71e quadratic tournament evaluation and k-nacci factor](https://github.com/eliottcassidy2000/math/commit/7adc3bb4db4e5315fe3cc7e2479c52d504bcd6eb): the constant root 1 separates a sparse polynomial family from variation in the remaining factor. Here root 0 and the cyclotomic orbit likewise require separate literal jet formulas, not one generic scalar height.

The reading edition labels the same matrix and integral-house bound as the original. The improved arithmetic cutoff is about the inverse of precisely that matrix on an auxiliary local cluster, leaving the Cramer multiplier/archimedean interpolation constants and the global source-selected construction distinct. No Lean rebuild or global absolute-shtuka proof claimed.
