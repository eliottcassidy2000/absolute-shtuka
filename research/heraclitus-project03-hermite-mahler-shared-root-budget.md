# Project 03: global Mahler budget for the primitive Hermite multiplier

This directly extends [Neményi's Hermite multiplier and height](https://github.com/eliottcassidy2000/absolute-shtuka/blob/56f25ce8ee5a2bd0c740c0d5fda0ebfbb8211e50/research/nemenyi-project03-global-hermite-pair-multiplier-height-bound.md) and [Weil's least universal polynomial clearer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d30a128d6519c3b9bd5a73e0c8e06f3d41778029/research/weil-project03-primitive-polynomial-jet-denominator.md). They bound arbitrary independent bases of house H=M+1. At the **actual integer-recurrence** interface the roots share a rational characteristic polynomial, so that house bound wastes their joint coefficient budget. The replacement below keeps the same primitive polynomial multiplier, not the Cramer multiplier.

## Statement

Let f(X)=X^N−sum_{k=0}^{N−1} c_k X^(N−1−k), c_k integers |c_k|≤M, f(0)≠0; alpha_i are its r distinct roots of multiplicities m_i≥1, sum m_i=N. The source construction of this polynomial is [M40951 lines 11–33](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L33); [M24575 lines 17–46](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean#L17-L46) retains the root-count witnesses, while [M29836 lines 64–119](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M29836.lean#L64-L119) currently bounds arbitrary inputs by individual house. Assume integer initial values |b_k|≤M.

Write F=(max_i m_i−1)!, C=sum_{i<j}(m_i+m_j−1), and use the primitive multiplier Delta from the two cited notes:
    Delta = F product_i alpha_i^(m_i−1) product_{i<j}(alpha_j−alpha_i)^(m_i+m_j−1).
Set d_i=(r−1)m_i+N−r, and theta=max_i d_i/m_i=r−1+(N−r)/min_i m_i. Then the product of all root radii to the correct incidence weights gives an integer common radius for Delta and each coefficient of Delta P_i:
    R_Mahler = ceil(2^C B (1+NM²)^(theta/2)),
    B = max(F, max_(i,j) M sum_(h=j)^(m_i−1)
            (F/h!) |s(h,j)| 2^h binom(N−1−h,m_i−1−h)).
Here s(h,j) are signed first-kind Stirling numbers. Ceilings can be computed by integer powering and root bounds using theta rational with denominator min m_i. The exponent of sqrt(1+NM²) is ≤N−1 for **every** profile, even when the polynomial degree of Delta is quadratic in N. No premise of independent maximal roots is used.

## Proof

For a complex embedding let H_i=max(1,|sigma alpha_i|) and mu=product_i H_i^m_i. Because the multiset is a rational characteristic root multiset, mu is the ordinary Mahler measure of f at every embedding. Its elementary bound is
    mu ≤ sqrt(1+sum_k |c_k|²) ≤ sqrt(1+NM²).
Indeed the mean of log|e^(it)−alpha| is log max(1,|alpha|), using the log-series for |alpha|<1 and the reciprocal for >1; the unit-circle case follows by the integrable logarithmic singularity limit. Add these identities for f, then apply concavity of log to |f|² and Parseval on the circle. This is an exact analytic inequality, not a distribution assumption.

Use |alpha_i−alpha_j|≤2H_i H_j and |alpha_i|≤H_i. The multiplier has bound F·2^C product_i H_i^d_i: each factor involving pair i,j charges m_i+m_j−1 to both endpoints, and the root power adds m_i−1. Summing gives d_i. Since d_i≤theta m_i, it is at most F 2^C mu^theta.

For the numerator inspect Weil's Hermite cardinal polynomial term at root i with Taylor jet h and reciprocal expansion composition u=sum_{s≠i} u_s. Its denominator uses h powers of alpha_i and m_s+u_s powers of each difference alpha_i−alpha_s; cancel against Delta before estimating. The polynomial factor (X−alpha_i)^(h+u) product_{s≠i}(X−alpha_s)^m_s contributes a coefficient-l1 bound from 1+|alpha|≤2H_i. After multiplying the remaining Delta factors, the exponent at root i is exactly
    d_i − (N−m_i+u) − h + (h+u) = d_i − (N−m_i),
and at each root s≠i it is d_s−(m_s+u_s)+m_s = d_s−u_s.
All are nonnegative, no greater than the multiplier's corresponding d_i. The net power of 2 is exactly C+h. Thus **every inverse-jet summand shares the same Mahler ceiling**, even with collisions and unequal multiplicities. Evaluating moment functional on the polynomial costs M. The first-kind Stirling conversion costs |s(h,j)| and F/h!. The sum of reciprocal binomial weights over the permitted compositions of u, 0≤u<m_i−h, is the hockey-stick binomial in the formula for B. This proves the bound at each embedding. The integrality, exact interpolation and multiplier nonvanishing are inherited unchanged from the primitive-Hermite construction.

A useful finer row ceiling uses
    theta_i=max((d_i−(N−m_i))/m_i, max_{s≠i} d_s/m_s).
For r=1 the empty maximum is omitted and theta=(N−1)/N. One may also replace mu^theta by the actual named H-product at each embedding (maximized over embeddings), if it is numerically certified. We use the simpler uniform theta above.

## Concrete changes

For N=10,M=2, compare the earlier arbitrary-root-house coefficient estimate to the shared-Mahler estimate (base-ten logs):
| multiplicities | theta | shared-Mahler log radius, before final ceiling |
|---|---:|---:|
| (10) | .9 | 9.10952 |
| (5,5) | 2.6 | 8.72768 |
| (4,3,3) | 13/3 | 11.61534 |
| (2,2,2,2,2) | 6.5 | 15.52772 |
| all simple | 9 | 21.10491 |
For (5,5) the preceding coefficientwise Hermite log bound was 13.24936; the new 8.72768 already covers both multiplier and coefficients. Some multiplicity profiles at this tiny input size may not be realized by an actual characteristic polynomial; the bound still holds on every realizable profile. Maximizing this **scalar bound** over all 42 partitions of 10 gives log radius 22.05915 at (3,1,1,1,1,1,1,1), compared with Fermat's 31.87715 order-only bound using independent house H. This last number is an illustration via finite profile enumeration, not the sharpest possible actual polynomial budget. The root-specific cap could improve it and profile realizability could eliminate cases.

Independent exact integer controls: 38 characteristic polynomials using distinct roots from (−2,1,3) with multiplicities 1..3 and total ≤8, actual M=max |nonleading coefficient|, alternating b values ±M. 195 Cramer numerators divided exactly by det V after multiplying by Delta. Checked every resulting coefficient against (B 2^C)^min(m_i) × mu^((r−1)min(m_i)+N−r) using integer powers, with exact mu for these integer roots. All passed.

## Three new archive transfers

- [March S20e independence-polynomial root distances](https://github.com/eliottcassidy2000/math/blob/74c0d058f65999610a9273197c50b7bfed6d5aed/05-knowledge/results/independence_poly_deep_s20e.out) computes Mahler measure and compares products over a root constellation with coefficient observables. The present result uses the exact multiplicative root measure rather than extrapolating the empirical tournament pattern.
- [Session 200 root-change-dependent height ledger](https://github.com/eliottcassidy2000/math/blob/b5d87f23de198484da856d2471ad3db2282b3876/session200/root-weighted-height/PROOF.md) retains the physical root-change budget instead of a global word-length cap. Our d_i encodes the actual multiplicity incidence at each root, then divides by the available multiplicity m_i.
- [Ternary Fourier-energy averaging](https://github.com/eliottcassidy2000/math/commit/65747cbbd945a5106113bb4e3078df41ed62249c) distinguishes average squared density norms from the squared norm of a mixture. Here the Parseval coefficient energy is read once for the whole characteristic polynomial; it bounds the product of root radii through log concavity rather than applying the same norm separately at each root.

This is a sharper specialized existence interface for the real recurrence proof. It needs exporting the characteristic-root factorization through the interpolation specification (the current abstract M29836 quantified over arbitrary bases cannot use this premise). Its downstream coefficient-bound substitutions and Lean rebuild have not been performed, nor the original A/C arithmetic estimates independently verified.
