# Keeping the exact slope resolves integer Roth crossing-count recovery

[Parmenides’s precise recovery index](https://github.com/eliottcassidy2000/abstract-structures/blob/afcbddf6a858d2bf158c843f6fc03ef3bdcda8fd/concepts/radial-band-filter/roth-exact-dyadic-width-recovery-index.md) is for explicit critical widths; the older 1+o(1) estimate for actual integer-T crossing counts could not decide its borderline. At fixed degree d≥3, the **actual local integer crossing counts recover at the same first index**. The borderline deficit has a different coefficient: it is asymptotic to (2+1/182)/m at radius level m with m≡181 mod 182. The key is to keep the exact new-register cubic slope rather than replacing it by its leading L² coefficient.

Here “cross” means a minimizer of the cited explicit **unrounded height expression** chooses dimension at or above a dyadic jump even though the old register is feasible. All counts refer to the local old-side window of the [integer crossing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md), not to a modified Lean build or the missing absolute-shtuka definition.

## Sharpened local count

Use the [source height expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae8107cecd065f9585004a447ecee9303d436283/research/heraclitus-project11-roth-growing-degree-height-and-step-crossover.md) and the [two-branch localization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/nemenyi-project11-roth-vanishing-room-register-switch.md). Write N for the exact limiting dimension, L=log₂ N, y=m_step/T, B=log₂(32Nd²T), and A=4NΓ(N). Near a dyadic jump J, freeze the respective register labels when evaluating F_old and F_new at N. The other ledger term S has no dyadic jump. Set
```
j = (F_new(N)−F_old(N))/A,
V = F_new(N)/A + B,
W = J−1−N.
```
For fixed degree, B=O_d(L), j=O(L), and V is of order L². At a switch-scale W, the crossed minimizer has y/V in a fixed compact subinterval of (0,∞), by the existing crossed-branch localization and V~L²/728. The rounded test steps on that scale lie inside the new register interval.

Subtract F_old(N)+S(N)+AB and the common constant and divide by A. On this compact range write δ=n/N−1. The dimension formula gives δ=2α/y+O_d(1/(Ty)+1/y²+1/N), with α=12/11. Both F_new(n) and nΓ(n) have leading degree three, with their exact normalized linear coefficients equal to three times their value at N up to relative O(1/N). The S increment contributes O_d(δ). The selector's remaining corrections are O_d((B+log y)/N + δ log y + 1/N); the quadratic errors contribute O_d(Vδ²). Consequently the sharper crossed objective is
```
Q_cross(y) = j + log₂ y + 6α V/y + O_d(log L/L²)
```
uniformly on the compact optimizing range. Minimizing it and allowing integer step rounding gives the crossed minimum j+log₂ V+c*+O_d(log L/L²), c*=log₂(6α ln 2)+1/ln 2. In detail the selector dimension shift O(1/(Ty)+1/y²+1/N), multiplied by V, is O(1/T+1/V+V/N) on that range, also covered by the error.

On the old side, 0≤δ≤W/N and the first feasible y equals (2αN/W)(1+O_d(1/T+W/N)) before integer rounding. On the switch scale W/N is exponentially small in L, and competitive old steps have log y=O_d(L). Thus all ledger variations beyond log₂ y are O_d((V+log y)W/N+(B+log y)/N), and the old minimum is log₂(2αN/W)+o_d(L⁻²). As in the source localization, steps with log y larger than a sufficiently large multiple of L lose to the crossed test by the selector's positive log coefficient. This avoids using the small-error expansion at arbitrarily large y.

It follows that the side is determined by the sign of log₂(W_new*/W) outside an O_d(log L/L²) band, where W_new*=N/(3e ln 2 · V · 2^j). This estimate is uniform for W/W_new* between 1/2 and 2. Outside that interval in the stipulated local window the earlier fixed-margin branch theorem applies, since V/(L²/728+2 log₂ d)→1.

For J=2^k let τ satisfy N(τ)=2^k−1. Evaluate V_k,j_k at τ with the frozen labels. Near the switch, N changes by a relative exponentially small quantity, and W/N=2(τ−T)/τ times 1 plus an exponentially small relative error (the smooth N expansion and its derivative give this). Hence the actual local crossing count C_k, allowing any convention at ties, satisfies
```
C_k = τ/(6e ln 2 · V_k · 2^j_k) · (1+O_d(log k/k²)) + O(1).
```
The last error is just integer endpoints of the two bracketing intervals. The leading width diverges exponentially, making rounding negligible even for the radius-level borderline.

## Recover the count, including the tie class

Use the [radius reset notation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5ffe4319d89a6d7c5c6036dcfd80be3f8a69e23/research/euclid-project11-roth-dyadic-crossing-recovery-after-radius-jump.md): k₀=b_m−1 is the last pre-reset dyadic window and q=k−k₀≥1, with b_m=m²−floor(log₂(1260)+1). The radius register changes from 2m+1 to 2m+3. On each dyadic jump the post-jump dyadic label in F is k+2. The exact coefficient formulas give
```
F_new(2^k−1)/(4(2^k−1)Γ(2^k−1))
    = (k+2)ρ_k²/2912 · (1+O(2^−k)),
B_k = 3k/2+O_d(1),
j_k = ρ_k²/2912+O(k·2^−k).
```
Thus for q=O(m) within the next radius plateau the actual count ratio is
```
ln(C_(k₀+q)/C_k₀)
 = ln(2)(q/2−(m+1)/364)
   − ln(1+q/(k₀+2)) − 2 ln((2m+3)/(2m+1)) + O_d(m^−2).
```
The difference between exact count error and O_d(m⁻²) is harmless here: k is of order m². The leading exponent is on a 1/364 lattice; its strict sign wins uniformly until q reaches the tie class. At q=(m+1)/182 the last two explicit terms are −(2+1/182)/m + O_d(m⁻²), so that actual count is strictly smaller for all sufficiently large m in the tie class. Therefore the first recovered actual count is at k=b_m+floor((m+1)/182). This argument addresses dyadic windows inside the next plateau, not the open existence of infinitely many radius-jump crossings.

The transfer from the marked Gilbreath staircase is the need to carry a named branch coefficient through a boundary comparison. Retaining only the leading exponential width and then rounding is insufficient here: even replacing the exact cubic slope by U changes the coefficient of the count deficit.

## Third-order borderline count deficit

[Shannon independently retains the baseline B](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0c142a09253c86659528bb247b3a81153029f46/research/shannon-project11-roth-actual-integer-crossing-recovery.md#second-order-refinement-the-selector-baseline-correction) and identifies the second-order count deficit. The same relative error is already small enough to retain the third order. At the tie let a=1/182 and q=a(m+1). Then the actual fractional deficit is
```
1−C_(k₀+q)/C_k₀
 = (2+a)/m − (4+a+a²)/m²
   + (−4353/2+12a+a³)/m³ + O_d(log m/m⁴).
```
Indeed, write R_k=F_post/(4NΓ), so V_k=R_k+B_k. The new/old log of the correction 1+B_k/R_k is
```
4368[(2m+3)^(−2)−(2m+1)^(−2)] + O_d(m^(−4))
 = −2184/m³ + O_d(m^(−4)).
```
Here B_k=(3/2)k+O_d(1), and R_k=(k+2)ρ_k²/2912 times 1+O(2^−k), so the constants from the degree contribute only O_d(m^−4). This correction enters the log count ratio with the opposite sign. Now k₀+2=m²−10; the two log slope terms in the preceding section expand respectively as a/m+(a−a²/2)/m²+(10a−a²+a³/3)/m³ and 2/m−2/m²+13/(6m³). Thus the third log-ratio coefficient is 2184−13/6−10a+a²−a³/3. Exponentiating gives the stated deficit. The count uncertainty O_d(log k/k²) is O_d(log m/m⁴), below this term. No third-order accuracy of an individual optimizer is assumed, and this expansion does not imply any finite threshold in the tie class.
