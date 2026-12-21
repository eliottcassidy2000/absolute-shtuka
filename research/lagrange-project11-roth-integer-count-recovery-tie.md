# Actual integer Roth crossing counts break the recovery tie

**PROVED for the explicit fixed-degree, unrounded Project 11 optimizer.** This extends the [exact critical-width recovery index](https://github.com/eliottcassidy2000/abstract-structures/blob/afcbddf6a858d2bf158c843f6fc03ef3bdcda8fd/concepts/radial-band-filter/roth-exact-dyadic-width-recovery-index.md). Its earlier count estimate had only relative o(1), insufficient in the tie class. Keep the exact crossed-side slope before rounding the width. This is a statement about the explicit source optimization, not an absolute-shtuka construction or a change to Roth's theorem.

At dyadic jump J=2^k write N(τ_k)=J−1, L_k=log₂(J−1), and j_k for the exact normalized F jump used in the [integer window count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md). Count crossing integers in its old-possible window 0<τ_k−T≤τ_k/L_k³. Put
```
V_k = F_new(J−1)/(4(J−1)Γ(J−1)) + log₂(32(J−1)d²τ_k).
```
Here new means the dyadic label after the jump, extended smoothly to J−1, with radius fixed locally. If C_k denotes the actual integer count, then
```
C_k = τ_k/(6e ln(2) V_k 2^j_k) · (1+O_d(k^−1)).
```
In particular, for pre-reset k₀=b_m−1, b_m=m²−floor(log₂(1260)+1), the first post-reset count at least C_(k₀) occurs at k=b_m+floor((m+1)/182) for all sufficiently large radius levels m. At the tied leading-power position q=(m+1)/182 (an integer when m≡181 mod 182) the actual count is smaller, with fractional deficit (2+1/182)/m+O_d(m^−2). The extra jump persists after both integer roundings.

## Quantitative crossing switch

Use the frozen source [height formula and selector expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/heraclitus-project11-roth-growing-degree-height-and-step-crossover.md), with exact N=N(T), B=log₂(32Nd²T). Write V=F_new(N)/(4NΓ(N))+B, of order L². The argument is the [vanishing-room comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/nemenyi-project11-roth-vanishing-room-register-switch.md), but it uses V, not the leading equivalent U, in the step normalization. All estimates here are for fixed d and uniformly for T in the stated window. At a dyadic jump S has no label change; the baseline jump is exactly j=[F_new(N)−F_old(N)]/(4NΓ(N)).

For the crossed branch the existing localization gives y=m_step/T such that v=y/V is in a fixed compact subset of (0,∞) at any optimum of that branch. This localization is relative to the frozen new baseline, so its test step is feasible (the distance to the boundary is O(N/L³) rather than N/V), and later registers can only increase it. With δ=n/N−1=2α/y+O(1/(Ty)+1/y²+1/N), the normalized crossed cost after subtracting j and the common old baseline is
```
log₂ y + 3 V δ + O_d(Vδ² + δ(1+log y) + (V+log y)/N + V/(Ty))
= log₂ V + log₂ v + 6α/v + O_d(log L/L²).
```
Indeed F_new and nΓ(n) are cubic with bounded lower-degree corrections, so both main slopes are 3. The smooth S slope in these units is O_d(1), the selector's log₂(n/N) costs O(δ), and the lower selector power and dimension rounding cost O((V+log y)/N) at most. The test with v nearest 6α ln 2 has mesh 1/(TV); hence the crossed minimum is j+log₂V+c*+O_d(log L/L²), with c* as in the cited switch proof.

For the old branch the least feasible y₀=(2αN/W)[1+O_d(1/T+W/N)] where W=J−1−N. This follows by differentiating the exact dimension inequality; rounding Ty₀ up costs relative O(1/(Ty₀)). Throughout old feasible steps δ≤W/N=O(L^−3). If competitive, log₂y=O(L) by the selector lower bound and the crossed test. The frozen old objective therefore differs from log₂y by O_d(1/L), from its cubic baseline slope O(L²) times δ=O(L^−3) and smaller terms. Testing y₀ shows that the old minimum, when in competition, is log₂(2αN/W)+O_d(1/L). If y₀ is outside the competitive range the old branch cannot win, by the same lower bound.

Subtracting gives a uniform switch at W=N/(3e ln(2)V 2^j) up to a relative O_d(1/L) band. Freezing at τ_k adds only O_d(k^−2) to j (logarithmic derivative bounded and dyadic j=O(k)), and changes V by a relative O_d(k^−3); W/N=2(τ_k−T)/τ_k · (1+O_d(k^−3+1/τ_k)). The inner and outer integer counts sandwich the count with relative O_d(1/k), since their common predicted width grows exponentially and integer endpoint errors are O(1). This requires no assumption of exact monotonicity through the tiny uncertain band.

## Reset comparison

Across the reset ρ changes from 2m+1 to 2m+3. Uniformly for q=O(m) in the next plateau, the dyadic j difference is (m+1)/364 plus exponentially small error, by the exact normalized jump formula. Also
```
V_k = (k+2)ρ_k²/2912 + B_k + exponentially small error,
B_k = (3/2) k + O_d(1).
```
Thus log(V_(k₀+q)/V_(k₀)) = log(1+q/(k₀+2)) + 2 log((2m+3)/(2m+1)) + O_d(m^−2). Taking logs of the count estimate gives
```
ln(C_(k₀+q)/C_(k₀))
 = ln(2)(q/2−(m+1)/364)
   − ln(1+q/(k₀+2)) − 2 ln((2m+3)/(2m+1)) + O_d(m^−2).
```
Away from equality the exponent lies on a fixed 1/364 lattice, so its sign settles the comparison. At equality the displayed log is −(2+1/182)/m+O_d(m^−2). The first recovered count is therefore at the first q strictly above (m+1)/182, inside the next plateau. The conceptual bridge to the [marked staircase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md) is the need to keep the correction belonging to the *crossed* continuation, rather than only the leading address. It is not a prime-wall estimate.
