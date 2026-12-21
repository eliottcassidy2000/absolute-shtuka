# Sharp tail at the optimizer crossing summability threshold

[Neményi’s crossing count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d899356311d5f0b0e4d3c348af33857ad9a69267/research/nemenyi-project11-roth-rare-register-crossing-count.md) proves convergence at the critical exponent ε*=1/364. Here is its sharp tail, at fixed degree d. Put K=log₂ N(X). Then
```
Σ_{T>X, T an optimizer crossing} T^(−1+ε*)  ≍_d  K^(−2) · 2^(−sqrt(K)/728).
```
The order is uniform in the endpoint phase. The dominant dyadic windows are the ones just before the *next radius jump*, even though the radius crossings themselves contribute negligibly. This is a property of the released height objective, not a statement that radius contacts occur infinitely often.

## Reduction to completed dyadic windows

Use [the integer crossing windows](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md) and Neményi’s notation. At the kth dyadic jump t_k≍_d 2^(k/2), the complete window length is asymptotic to t_k/(6e ln 2 · U_k · 2^j_k), with U_k=k²/728+2log₂ d and j_k=k/728+a_k sqrt(k)/728+O(1), where a_k=3−2{sqrt(k+c)}, c=log₂(1260)+1. The window has o(t_k) relative width and tends to infinity in absolute width. Its total critical weight is therefore, with constants uniform in k,
```
B_k ≍_d k^(−2) · 2^(−a_k sqrt(k)/728).
```
In particular, the main exponential factors cancel at ε*: t_k^ε*≍_d 2^(k/728). The lower limits K−O(1) and K+O(1) on completed windows bound the actual tail, allowing a partial window at the cutoff. At most one large integer T can contact each radius jump according to the same cited window estimates. Their weighted tail is O_d(2^(−(1−ε*)K/2)) as the radius jump levels in L are successive squares minus a constant. This is negligible compared to the claimed tail.

## Grouping the dyadic windows by the radius register

Let u=sqrt(k+c), n=ceil(u), and Δ=n²−(k+c). On the radius block `n−1<u<n` we have
```
a_k u = u + 2u(n−u) = n + Δ − (n−u) − (n−u)² = n + Δ + O(1).
```
At a jump itself use the following block; here c is irrational so an integer k is never exactly at such a location. Replacing u by sqrt(k) changes the left side by O(k^(−1/2)). Within the block k≍n², and
```
B_k ≍_d n^(−4) 2^(−n/728) · 2^(−Δ/728).
```
As k steps backwards from the last integer of one full block, Δ increases from a number in [0,1] in unit steps; the sum of this final factor is bounded above and below by fixed positive constants. Thus a full block weighs ≍_d n^(−4)2^(−n/728); a partial block weighs at most that. With n₀=ceil(sqrt(K+c)), the upper bound is a geometrically controlled sum of blocks n≥n₀−O(1). For the lower bound use only the next full block n=n₀+1 (or shift by one more for any fixed rounding convention). In both directions the comparison is to n₀^(−4)2^(−n₀/728), which is equivalent up to constants to the displayed tail.

A direct sum replacing a_k by its minimal value 1 would waste a factor of order sqrt(K). The loss is avoided by retaining the short terminal strip in each radius block, not by measuring the pure radius contacts.

## Structural parallels

- [The negative-tilt mixing proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/566983a86bd62cd8a9ffb64256c5a62d8ab6eab9/research/cauchy-project11-roth-negative-tilt-sharp-joint-mixing.md) also groups around squared radius boundaries, there to retain signed joint leakage rather than to price actual optimizer crossings.
- [A weighted Gilbreath collar](https://github.com/eliottcassidy2000/math/blob/e0eb2c05a8ff39fa87c281afc9828a1666fa9053/research/gilbreath_weighted_collar_sharp_coupling_free_bounds_20261215.md) keeps a narrow boundary contribution distinct from bulk mass. [The marked parity toll diamond](https://github.com/eliottcassidy2000/math/blob/34634105ec83cbe9c3d522848f85e42491a94a97/research/gilbreath-marked-parity-toll-diamond-strip-exact-law.md) likewise keeps the phase mark when summing a weighted strip. The [Zeckendorf Euler cut](https://github.com/eliottcassidy2000/math/blob/0642c3488ef56d4abc26ffa159b7d0bffb0b5de9/05-knowledge/results/curried_euler_zeckendorf_seam_20261209.md) offers a separate two-scale cut in which collapsing both digits loses information. No prime adjacency or classification theorem transfers from these parallels.

## Exact normalized tail after retaining the last register index

[Euclid’s exact window prefactor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5ffe4319d89a6d7c5c6036dcfd80be3f8a69e23/research/euclid-project11-roth-dyadic-crossing-recovery-after-radius-jump.md) retains rho_k=2m+3 within radius block m and gives w_k~K_d 2^(k/2)k^(−2)2^(−rho_k²/2912), where K_d denotes the positive prefactor in that note. This improves the two-sided comparison above to a leading profile.

Put q=2^(−1/728), Q₀=1/(1−q), c₀=floor(c)+9/4, and τ_d=lim t_k/2^(k/2). Define A_d=K_d τ_d^(−1+ε*) q^c₀. Let K=log₂ N(X), m=floor sqrt(K+c), and h_m=(m+1)²−floor(c)−1, the last dyadic index in that plateau. For a cutoff outside every crossing window, let R be the number of still-future dyadic windows in the current plateau (R=0 if the cutoff is past h_m). Uniformly as m→∞, the actual integer crossing tail at weight T^(−1+ε*) is
```
A_d m^(−4) q^m Q₀ [1 − q^R + q/(1−q) + o(1)].
```
In particular, a cutoff a bounded number of windows from the end has a different leading constant from a cutoff deep within the block. If X cuts a dyadic crossing window, count R complete future windows in the same plateau and add F q^R/Q₀ to the bracket, with F the fraction of that window's critical weight lying above X (equivalently, to o(1), its remaining integer count divided by the full count). This clause applies to cutoffs within the old-side window; larger indices already belong to future blocks.

Indeed, h_m=m²+2m−floor(c) and rho_k²/2912=(m²+3m+9/4)/728 throughout the plateau. At index h_m−j the weighted critical count thus equals (1+o(1))A_d m^(−4) q^(m+j). The o(1) is uniform over that plateau: all k there are m²+O(m), and each count divided by its width tends to one as k→∞. Summing the remaining part of this plateau gives its truncated geometric sum, while later plateau endpoints are down by q for each increment of the radius index. For any fixed increment the polynomial prefactor ratio tends to one; the tails in the increment are uniformly bounded by a convergent geometric series. The negligible radius contacts obey the bound already proved above. Relative o(1) control suffices for this leading term. The sharper count estimate below resolves the first correction.

## Second term for the actual integer-count tail

[Riemann's exact-slope count estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2730325445ede0cdbee6c53a3f37c6f6e3a427a/research/riemann-project11-roth-crossing-count-exact-recovery-tie.md) and [Lagrange's independent recovery proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69e40e7de15c231fc99a60a458e4bc94dbedbefa/research/lagrange-project11-roth-integer-count-recovery-tie.md) now close the count tie. They also give a uniform second term in this tail. For cutoffs outside a crossing window, put J_R=1−q^R+q/(1−q). The full bracket in the preceding formula is
```
J_R − [5 J_R + 4 q/(1−q)²]/m + O_d(m^(-2)).
```
The powers and leading constant A_d are unchanged. In the actual count formula the cubic slope is R_k=(k+2)(2m+3)²/2912 · (1+O(2^(-k))). At k=h_m−j, its two factors contribute respectively 2/m and 3/m to the first relative correction. More explicitly,
```
1/R_(h_m−j) = 728 m^(-4) [1−5/m+O((j+1)²/m²)].
```
The relative window-count error is O_d(1/k)=O_d(m^(-2)), and replacing the T-dependent weight across a window by its threshold value has exponentially small relative error. Sum the j-errors with their geometric factor q^j. For a future plateau at m+s, the old −5/m stays and the common factor (m+s)^(-4) adds −4s/m. Summing that last displacement against q^s gives 4q/(1−q)². The discarded terms are bounded by the finite geometric second moments in j and s, after truncating at s≤m/2; the larger s are exponentially negligible. Thus the exact count slope is detectable not only in the first recovery index, but also in the weighted tail independently of the phase and without resolving membership within the thin error strip.
