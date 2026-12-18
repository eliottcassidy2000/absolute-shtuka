# Project Zeros: the exact integer transport envelope and its holes

December 18, 2026. This specializes the [continuous joint budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff7f84fa88e5b4d1174d03ff21dfd20acbe3756e/sources/heraclitus-project-zeros-sharp-joint-transport-second-moment.md) to two split filtrations with κ unit-mass lines, both using integer weights in [−R,R] for integer R≥1. The coupled first moments are equal. The common mean is not prescribed beyond that. The source allows real spectral data, so this is a separate exact layer, not a stronger bound for every source input.

Write d_i=y_i−x_i, W=Σ|d_i|=2L, D²=Σd_i², and C=(Σy_i²−Σx_i²)/2. The source's w584842 gives exactly C as the chart-rank sum change whenever the two boards also share the cutoff, base dimension, and first moment. Its w542077 uses the specified coupling; no optimization over couplings is implicit here. Source: [w584842](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M07097.lean#L47-L78), [w542077](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L142-L172).

## Exact integer budget given total displacement

Let a=floor(κ/2), b=ceil(κ/2). For r≥1 write L=rq+s with 0≤s<r and set
    F_r(L)=(r−s)q²+s(q+1)².
Use F_0(0)=0 and F_0(L)=∞ for L>0. Then L is feasible iff 0≤L≤2Ra. At fixed L, the minimum squared distance and maximum absolute chart-rank change are
    D_min² = F_a(L)+F_b(L),
    max |C| = 2RL−[F_a(L)+F_b(L)]/2.

For the proof, balance the positive and negative displacement masses separately. Both are exactly L. The minimum squared sum in r slots of one sign is achieved by making the entries differ by at most one, including zero slots. For fixed L the function of r is convex: it is the maximum over integers q≥0 of the affine functions (2q+1)L−q(q+1)r, as is checked by taking q=floor(L/r). Allocate every line to one sign, assigning zeros arbitrarily. The total is minimized at the two balanced slot counts a,b; these allocations can carry L iff L≤2Ra. Every prescribed signed displacement in this range has a pair in the window. In particular for positive displacement d use (R−d,R), and for negative displacement −d use (−R+d,−R). This puts every moving target at an endpoint and gives equality in the continuous joint budget, now with the sharp integer D_min². Reversing source and target gives the opposite extremum.

At R=2, κ=3, W=6 the continuous bound permits |C|=6, but unequal sign-bank sizes force D_min²=14 and the true integer maximum is 5. A sharp placement has signed displacements (3,−2,−1).

## Exact support given the named displacements

Fix a full signed list with Σd_i=0. Put h_i=|d_i| and H=(2RW−D²)/2. The possible rank-sum changes are exactly
    { H−t : [z^t] Π_i (1+z^(h_i)+…+z^((2R−h_i)h_i)) ≠ 0 },
with the factor for h_i=0 omitted (it contributes 2R+1 choices of an unmoved position if counting realizations). Indeed on each moving line begin with the endpoint placement above, then shift both weights by j toward the opposite side. The length stays h_i and C drops by j h_i for 0≤j≤2R−h_i. These choices are independent and retain equal total first moments. In particular the actual difference need not fill the integer interval [−H,H]. With R=2 and signed displacements (2,−2), the exact support is {−4,−2,0,2,4}. The gcd of nonfrozen moving lengths determines the generated difference lattice, but the finite polynomial, not merely that gcd, tests all holes.

## What the archive contributed

- [Selberg–Kraft anisotropic relation boxes](https://github.com/eliottcassidy2000/math/blob/856ec57a1c91aaf8eee814cca7daac17b15de375/01-canon/theorems/THM-2144-anisotropic-selberg-kraft-relation-box.md) supplies the discrete balancing-exchange idea. Here the sign banks have equal mass but not necessarily equal slot counts.
- [Erdős #600 balanced thick-fibre capacity](https://github.com/eliottcassidy2000/math/blob/856ec57a1c91aaf8eee814cca7daac17b15de375/research/erdos600-balanced-thick-fibre-capacity-all-centers.md) motivates keeping the floor/ceiling split instead of approximating it by a continuous half.
- [Fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) motivates recording a finite polynomial rather than relying on endpoints or congruence data.

Finite audit: for (R,κ)=(1,1),(1,2),(1,3),(1,4),(2,2),(2,3),(2,4),(3,3) enumerate all ordered pairs of κ weight lists in the integer window with equal sums. Compare the maximum C for each W with the envelope, and compare the actual support for each ordered signed list with the product. All 50,602 pairs and 796 signed-list supports agree. This verifies the finite model; it does not claim that arbitrary split spectra are induced by the project's global arithmetic chart.
