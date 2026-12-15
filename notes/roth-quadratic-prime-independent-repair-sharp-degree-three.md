# One prime-independent Roth repair: three extra degrees are sharp for quadratics

**Theorem (fixed-axis, first two Euler jets).** Let F be a squarefree integral binary quadratic with neither named axis as a factor, and put f(t)=F(t,1), D=t∂ₜ. Write H_p=(f(t^p)−f(t)^p)/p mod p. For all sufficiently large good primes, one pair of rational polynomials A,B of degree at most **three**, chosen over Q before p, makes
```
J_p = H_p + A(t)^p D H_p + B(t)^p D² H_p
```
a local parameter after subtracting its value at every rational unit slope, including simple roots. Homogenize all multipliers to a common degree m≤3 before taking their pth powers; there is no axis change. Three is the optimal universal bound in this family: f=t²+t+1 is impossible with m≤2, even if the multiplier of H_p is allowed to vary. The obstruction is not a bound on all higher-order jet banks or on localized rational formulas.

## Upper bound: solve a degree-four Bézout problem

Set L=tf′/f. Use the [Euler carry identities](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97d3a7736da138f24e136d40dffc21aafc5c37b7/sources/project11-roth-prime-independent-fixed-axis-carry-repair.md)
`DH_p=f^p(L^p−L)` and `D^(j+1)H_p=−f^p D^j L` for j≥1. If f=a+bt+ct² and b=0, DL=4ac t²/f² has no unit nonroot zero, and H_p+DH_p works. Otherwise let U=f³DL/t, V=f³D²L/t. Both have degree at most four. Explicitly U=f u with u=ab+4ac t+bc t². At any root of f, the simple pole of L gives a nonzero top pole of D²L, so V is nonzero. The discriminant of u is 4ac(4ac−b²)≠0, and u has no zero at t=0 or a root of f. At a zero of u, D²L is nonzero since the zero of DL is simple. Thus U,V are coprime. Bézout gives AU+BV=1 with both degrees≤3.

At a rational unit nonroot t of good reduction, the original DH_p vanishes. The derivative of each pth-power multiplier vanishes; evaluation of the multiplier itself is A(t) or B(t). Thus DJ_p=−t f(t)^(p−3), which is nonzero. At a simple unit root both correction derivatives vanish for p>3, because their expressions are divisible by f^(p−2) and f^(p−3) respectively. DH_p there is (t f′)^p. This avoids the extra f factor in the earlier general-degree recipe while keeping the root read. Clearing denominators and the finitely many bad reductions does not change the conclusion. On the homogeneous chart the multiplier of H_p is Y^(mp), a unit at every slope in question.

## Sharpness for f=t²+t+1

For this f one has
```
U = 1+5t+6t²+5t³+t⁴,
V = 1+7t−7t³−t⁴.
```
Every C=AU+BV with degrees≤2 is annihilated by the coefficient functional
`w=(8,−2,1,−1,1,−2,8)` on degrees 0 through 6: take its dot product with each of U,tU,t²U,V,tV,t²V. If a single Q-recipe works at every rational unit nonroot for all large good p, C must be a nonzero scalar times t^k f^j. Indeed any nonconstant factor left after removing t and f has roots mod infinitely many primes by Schur's elementary prime-divisor argument, outside finitely many denominators and resultants. In detail, translate the integer factor g to have nonzero constant c; g(cn)/c is an integer polynomial with constant 1 and on multiples of any proposed finite product of prime divisors takes values coprime to that product and sometimes of magnitude >1. Its roots modulo those primes yield actual rational residue slopes. A varying powered multiplier of H_p cannot change the nonroot derivative, since DH_p is zero there. But the w-scores of t^k f^j, for k=0,…,6−2j, are:
```
j=0:  8,−2,1,−1,1,−2,8
j=1:  7,−2,1,−2,7
j=2:  6,−3,6
j=3:  9
```
None is zero. For degree three, take 18A=50+13t−54t²−8t³ and 18B=−32−39t−38t²−8t³. Direct multiplication gives AU+BV=1.

## Original-source crosswalk and limits

[Graph pullback of the output carry](https://github.com/eliottcassidy2000/math/blob/7dfcdaac274c9af5047b39b76bdfa1356da7c232/research/absolute_shtuka_roth_all_output_packets_fit_original_terminal_caps_20261215.md) gives the input polynomial C_F=(F(X^p,Y^p)−F(X,Y)^p)/p mod p. Apply the Euler jets to C_F *before* raising to p^(n−2), not afterward. Homogenization and that powering put the combined mark in normalized input degree ≤2+3=5 on the actual depth-n chart. Its discounted input weight is at most 5 max(τ_X,τ_Y). Hence whenever these two bounds fit the [original terminal outer-multiplier window](https://github.com/eliottcassidy2000/math/blob/deb074f83b79a0b0c8addc7af737a3dab3bd13b6/research/absolute_shtuka_roth_original_terminal_full_multiplier_window_20261215.md), it fits as **one** graph-evaluated row through the M46983 unit P₀, with no earlier derivative or selector change. This is a small-degree source-cap test, not an integral cross-prime Witt chart or a revised height inequality.

The [fixed-output tangent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/740d41afdc92146c33d0179236e8bd2d21c63e6d/notes/roth-fixed-output-tangent-exact-form-divisor-pole.md) identifies a separate price: regularizing an operator across F=0. Here the w-functional prices a prescribed two-read polynomial combination, even though each read is already regular. See [marked higher-address filtration](https://github.com/eliottcassidy2000/abstract-structures/blob/88f6144a29d92174b3dd6bffaa215fea7d9e394d/abstract-concepts/matched-higher-witt-addresses-axis-filtration.md), [marked Newton staircase](https://github.com/eliottcassidy2000/translations/commit/c88b31a98d24f18a5fdb5234680259f8a0c1acf6), [Newton repair test](https://github.com/eliottcassidy2000/each-problem/commit/234a381f09e00ca19f33a073957805771062b023) and [axis scheduling index](https://github.com/eliottcassidy2000/numerology/commit/28ba881ed37dee1c9e25018a30f47af632733b33) for the distinction between retaining named marks and spending one shared window.
