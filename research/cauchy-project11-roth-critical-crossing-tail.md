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
