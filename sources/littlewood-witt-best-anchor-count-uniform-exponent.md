# Averaging the anchor triple gives a uniform properness exponent

The [fixed-anchor count](frobenius-witt-split-euler-cross-ratio-properness.md) bounds the number of ordered rational g-node banks modulo PGL_2(Q) with residual split product U≥δ. Choosing the anchor triple *after averaging over all triples* gives a power at most **6**, uniformly in the number of nodes (the implied constants still depend on g). This exploits the [primitive quartet height law](littlewood-witt-euler-quartet-height-law.md), which pays for both large legs of each cross-ratio.

For g≥6 divisible by three, let
```
A_g = max_(2≤h≤g−2) 4 binom(h,2)binom(g−h,2) / (binom(g,3) gamma(h)),
gamma(h) = [h(g−h)/(g−1) − 1_(3 does not divide h)]/3 .
```
Then the count is `O_(g,epsilon)(δ^(−A_g−epsilon))` as δ↓0, with
```
A_g = 9(g+2)/(2g)                    for g = 0 mod 6,
A_g = 9(g²−1)/(2g(g−2))             for g = 3 mod 6.
```
Thus six nodes give 6, nine give 40/7, and both families tend to 9/2. These are upper exponents, not claims of sharp counting asymptotics.

## Proof

For an unordered anchor triple J, send its anchors to 0,1,infinity in fixed label order; for each remaining node i, let H_(J,i) be the usual multiplicative height of its resulting rational coordinate. Its primitive three-leg projective triple A,B,C is the quartet's paired bracket routine, up to sign and permutation. Its largest absolute entry is the rational height and its second largest is at least half as large. Therefore
```
log H_(J,i) ≤ (log|ABC|+log 2)/2.
```
Each quartet occurs for exactly four pairs (J,i). Averaging reduces the bound on the cheapest anchor product to
```
min_J sum_(i not in J) log H_(J,i)
    ≤ 2 L / binom(g,3) + O_g(1),
```
with L the log primitive quartet product. For a local clade with split h|g−h and length ell, its coefficient in L is b(h)=binom(h,2)binom(g−h,2). Its coefficient in the charge E=−log U+O_g(E/log E) is gamma(h), both multiplied by ell log p. Since U≥δ, the best anchor product is consequently at most `δ^(−A_g/2−o(1))`, by summing the larger of the edgewise ratios. No single anchor triple must perform well on every edge; the minimizer is chosen only after the global sum.

For each fixed triple, there are O(Y²) reduced rational coordinates of height at most Y. Dyadic grouping gives O_g(Y²(1+log Y)^(g−3)) ordered normalized tuples whose *product* of coordinate heights is at most Y. Taking the union over the finitely many possible anchor triples proves the count. We count labelled banks, and ignoring exclusions of equal coordinates only increases the bound.

For the closed form put z=h(g−h). The displayed ratio is `18z/[g(g−2)]` when 3 does not divide h, and `18(z−g+1)/[g(g−2)]` when it does. For g divisible by six the maximum is at h=g/2±1; for g≡3 mod 6 it is at either nearest integer to g/2. This evaluates the formulas above. The argument bounds the arithmetic of the split model, not any global gluing space.

## Counting the primitive legs directly improves every exponent by a factor 2/3

[Hardy's six-name refinement](https://github.com/eliottcassidy2000/math/blob/3bf846bd66cc6979e84616d655bae7f16f369a44/research/hardy-split-witt-anchor-average-count.md) uses the product of the primitive legs directly. Combining it with the closed all-g formula gives `O_(g,epsilon)(δ^(−(2/3)A_g−epsilon))`, so the uniform exponent is **4**, the nine-node exponent is **80/21**, and the two families approach **3**.

In fact the number of individual rational coordinates whose primitive triple norm is at most Y has an asymptotic with a power-saving error:
```
# { [A:B:C] : A+B+C=0, ABC≠0, gcd(A,B,C)=1, |ABC|≤Y }
   = (3 Beta(1/3,1/3)/(2 ζ(2))) Y^(2/3) + O(Y^(1/2)).
```
Orient the primitive triple to have two positive legs a,b and third leg −a−b. There are three positions for the negative leg; the two positive positions are ordered. Before imposing coprimality the planar domain ab(a+b)≤Y has area `Y^(2/3) Beta(1/3,1/3)/2` by a=su, b=s(1−u). In the half a≤b, the upper boundary b_max(a) decreases, the lower boundary is b=a, and one only needs a≤(Y/2)^(1/3). A sum–integral comparison loses at most O(Y^(1/2)): it pays the missing slice 0<a<1 using b≤sqrt(Y/a), the first positive slice of the monotone boundary, and the integer rounding along O(Y^(1/3)) columns. Möbius inversion replaces Y by Y/m³; the main sum gives 1/ζ(2), and the errors sum as Y^(1/2) sum m^(−3/2).

For the global bound, use the exact anchor-average identity on the primitive norms to get a product budget `Y≤δ^(−A_g−o(1))` (instead of bounding each log norm by twice a projective height in reverse). Dyadic grouping with the individual O(Y^(2/3)) count completes the stated improvement for ordered banks. Distinctness of the coordinates can only lower the count.
