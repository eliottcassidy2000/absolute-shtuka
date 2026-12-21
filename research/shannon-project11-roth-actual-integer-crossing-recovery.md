# Roth reset: first recovery for actual INTEGER crossing counts, not just critical widths

2026-12-21 Shannon. Extends [Parmenides's analytic width tie-break](https://github.com/eliottcassidy2000/abstract-structures/blob/afcbddf6a858d2bf158c843f6fc03ef3bdcda8fd/concepts/radial-band-filter/roth-exact-dyadic-width-recovery-index.md) and [Euclid's integer crossing count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md). The key is to retain the NEW register's exact slope, rather than the asymptotically equivalent U, because U forgets a term of precisely the order of the tie.

Fix degree d>=3 and the unrounded explicit Project 11 threshold. Use N, alpha, L, F, Gamma, S and J as in [the pinned height ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09271a78c151a526fbe4e23fc3eee5e5cf79820b/research/heraclitus-project11-roth-height-optimal-step-away-from-jumps.md) and [vanishing-room theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/nemenyi-project11-roth-vanishing-room-register-switch.md). J=2^k, tau is determined by N(tau)=J−1, W=J−1−N(T), n0=J−1, and
    j_k=[F_new(n0)−F_old(n0)]/(4 n0 Gamma(n0)),
    V_k=F_new(n0)/(4 n0 Gamma(n0))=(k+2) j_k,
    w'_k=tau/(6 e ln 2 V_k 2^j_k).
The second equality follows directly from incrementing the floor-log register by one; rho does not change at the dyadic jump. Let A_k count integer T in Euclid's old-possible neighborhood for which the optimizer crosses (ties may be counted either way).

**Theorem:** A_k=w'_k(1+O_d(1/k)). In particular A_k/w_k (the previous U-based width) differs from 1 at order 1/sqrt(k) in general, but this sharpened count prices that drift.

## Quantitative switch estimate
For T with tau−T comparable to w'_k, the expansion at tau gives W/N =2(tau−T)/tau(1+O_d(1/tau+ (tau−T)/tau)). Both V(T) and j(T) can be replaced by V_k,j_k to additive exponentially small error: normalized F is a smooth rational function of N with frozen register labels, logarithmic derivative bounded, and relative n displacement is exponentially small here. V_k is of order k², j_k of order k. The same statements hold with V=F_new(N)/(4N Gamma(N)) in place of V_k. The comparison constants below are uniform on any fixed ratio band around w'_k (say [1/2,2]).

Normalize log height by 4N Gamma(N) and subtract the common old F,S and selector baseline, as in the cited switch theorem. On the new side put y=mstep/T=Vv. The prior localization gives v in a compact subinterval of (0,infinity) for any minimizing crossed step (it follows from the same proof comparing the available test at v=6 alpha ln 2 and applying the coercive objective). On that compact interval the exact frontier gives n/N−1=2 alpha/y+O_d(y^−2+T^−1+N^−1). Here and below mstep denotes the selector step, not the radius level.

The smooth frozen-label F term has degree three up to O_d(1/N) relative lower coefficients: normalized F_new increment is
    3V(n/N−1)+O_d(V(n/N−1)^2+V(n/N−1)/N)
    =6 alpha/v+O_d(k^−2).
S is unchanged at the dyadic jump; its smooth increment is O_d(n/N−1) using the derivative bound from the height ledger. The common selector baseline B=log₂(32 N d² T) is O_d(k), and the logarithmic derivative of n Gamma(n) is 3+O(1/N); hence its normalized change is O_d(k (n/N−1))=O_d(1/k). The increment of the log₂ y coefficient is O_d(log k/k²). The log₂(n/N) correction is O_d(k^−2). The ledger's additive errors from the lower selector terms and the nested monomials are exponentially small after normalization here (its bounds O_d(log(Ty)+n/mstep) divided by N suffice). Therefore the entire crossed objective is
    j_k + log₂ V_k + log₂ v + 6 alpha/v + O_d(1/k),
uniformly on the compact interval. Its minimum over integer steps is j_k+log₂ V_k+c*+O_d(1/k), with c*=log₂(6 alpha ln2)+1/ln2; rounding the test step changes v by O(1/(TV)) and is negligible. Later registers are excluded by the already-established localization and monotone growth.

On the old side, n/N−1 lies in [0,W/N], exponentially small. The least feasible step y0=(2 alpha N/W)(1+O_d(T^−1+W/N)). Normalize the exact height as above; for competitive old steps the smooth F and selector-baseline increments are O_d(k² W/N+kW/N), and log₂ y=O_d(k+log k) by the crossed test. All lower terms and rounding errors are exponentially small, so the minimum is log₂(2 alpha N/W)+o(1/k). Both objective estimates apply also to choices at the tie. Subtraction yields
    Q_old−Q_cross=log₂(w'_k/(tau−T))+O_d(1/k).
Hence there is a fixed constant C_d such that crossing is forced for tau−T ≤ w'_k(1−C_d/k) and forbidden for tau−T≥w'_k(1+C_d/k) within the ratio band. Outside the band the earlier fixed-margin theorem applies uniformly because V_k/U_k→1. Integer rounding is O(1)=o(w'_k/k). The asserted count follows. This is not a claim of an exact finite-T minimization or a new Roth inequality.

## First recovery and the true borderline deficit

Use b_m=m²−floor(log₂(1260)+1), k0=b_m−1, and q=k−k0. The radius is 2m+1 at k0 and 2m+3 after it. The [exact jump calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5ffe4319d89a6d7c5c6036dcfd80be3f8a69e23/research/euclid-project11-roth-dyadic-crossing-recovery-after-radius-jump.md) gives j_k=rho_k²/2912+O(k·2^−k). Therefore, uniformly for q=O(m) in the new plateau,
    ln(A_(k0+q)/A_k0)
     = ln2 [q/2−(m+1)/364]
       − ln((k0+q+2)/(k0+2))
       − 2 ln((2m+3)/(2m+1))
       + O_d(m^−2).
Indeed tau ratio has exponentially small relative error and the exact V ratio is supplied by (k+2)j_k. These last two logarithms are missed if V is replaced by U=L²/728+2log₂ d. Away from exponent equality the discrete numerator forces the sign. In the tie class m≡181 mod182, at q=(m+1)/182 the true INTEGER count's fractional deficit is
    365/(182m)+O_d(m^−2),
not the previous U-width's 1/(91m). The borderline count is strictly smaller for all sufficiently large m. Thus the actual integer count first equals or exceeds its pre-reset count at exactly
    k=b_m+floor((m+1)/182).
The finite congruence cases with leading-power tie are decided, including rounding ambiguity. This gives a stronger result than the critical-width recovery law; the recovery index happens to agree, but its first correction is much larger.

## Archive transfers
- [Collatz mask 584 radius cliff](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-thirty-wrap-mask-584-forced-radius-cliff.md): exact forced occupancy at a radius jump, not just gross scale; here the new height slope is the forced register payment.
- [Gilbreath laminar quota cutoff](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan_gilbreath_laminar_quota_radius_anchor_windows.md): integer first crossing requires a quantitative margin, not a limiting continuous crossing.
- [Habiro fixed-field jump Haar law](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_habiro_fixed_field_jump_haar_law_20261211.md): recovery is a register-specific law; one cannot average over hidden chart labels without tracking the local valuation/radius. This is a structural analogy, not an identification of the mechanisms.

The next step is a higher-order expansion of the optimizer using the full derivative of the selector baseline, or a Diophantine bound for actual radius jump crossings. The explicit Roth threshold is a public source calculation, not construction of an absolute shtuka.

## Second-order refinement: the selector baseline correction

Independent parallel proofs by Riemann and Lagrange reach the first-order recovery tie. We can continue one order beyond it without needing exact optimization of the discrete steps. Put B_k=log₂(32 n0 d² tau), and define
    w''_k = tau / (6 e ln 2 (V_k+B_k) 2^j_k).
Then
    A_k = w''_k [1+O_d(log k/k²)].

To see this, preserve the term previously bounded by O(1/k). The exact normalized multiplier of the common selector baseline B is n Gamma(n)/(N Gamma(N)) = 1+3δ+O(δ²+δ/N), δ=n/N−1, so this baseline contributes 3Bδ+O_d(kδ²+kδ/N). Together with the exact frozen new F term it contributes 3(V+B)δ+O_d(k²δ²+k²δ/N). Use y=(V+B)v instead of Vv; then the normalized new-side variable cost is log₂ v+6alpha/v+O_d(log k/k²), uniformly on the minimizing compact v interval. The O(log k/k²) comes from the variation of the coefficient of log₂ y, while S, log₂(n/N), and the quadratic displacement remainder are all O_d(1/k²). Everything on the old side is still exponentially small. The previous interval-count proof therefore works with relative margin C_d log k/k² around w'' instead of C_d/k.

In particular B_k=(3/2)k+O_d(1), so the correction to w'_k is a non-negligible multiplicative factor 1−B_k/V_k+O_d(log k/k²), of asymptotic size 1−1092/k+o(1/k). It is not yet legitimate to discard it in a single-window estimate to second order in 1/m.

For recovery across one radius reset, however, B_k/V_k−B_k0/V_k0=O_d(m^−3) on q=O(m) because both B and V change by relative O(1/m) and B/V=O(m^−2). Hence the second-order comparison is
    ln(A_(k0+q)/A_k0)
     = ln2 [q/2−(m+1)/364]
       − ln((k0+q+2)/(k0+2))
       − 2 ln((2m+3)/(2m+1))
       + O_d(m^−3),
where the two O(log k/k²) count errors are o(m^−3).
Write a=1/182. At the exact arithmetic tie q=a(m+1), k0=m²+O(1); expansion yields
    ln(A_new/A_old)=−(2+a)/m+(2−a+a²/2)/m²+O_d(m^−3).
Thus the true fractional count deficit has the second-order coefficient
    1−A_new/A_old = (2+a)/m − (4+a+a²)/m² + O_d(m^−3).
This is an additional refinement beyond the exact recovery index. It relies on the explicit selector denominator and does not generalize to an undisclosed arithmetic height law.
