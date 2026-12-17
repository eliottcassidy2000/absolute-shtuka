# One scalar digit can replace a whole split-padding block

Combine the [trace ideal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md) with the [monic completion grid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a22450ffb45f69101d24f91d7f0e80f5b2cb473d/sources/project11-fixed-product-monic-completion-and-crt-height.md). This family gives the full mixed scalar-versus-degree frontier, even if the added factor must split over Q.

Fix marked primes and depths s_p>0 for the coefficient derivative divisibility. Put M=∏p^(s_p), and keep the named product G=U^(M−2)(U−AV) fixed, with A nonzero and e_p=v_p(A)≥1 at each marked prime. Allow the scalar c=∏p^(h_p), with 0≤h_p≤s_p, and require both derivatives of cGH divisible by p^(s_p), where H is monic. Set b_p=s_p−h_p, L=∏p^(b_p), and d_p=2e_p+v_p(2). Then the exact least degree of GH is
```
M−1     if L=1;
M       if L>1 and every b_p≤d_p;
M+L     otherwise.
```
This is also the answer with a fully split integral H. Thus the least padding count is respectively 0, 1, or L+1.

Proof. The monic leading derivative makes the degree a multiple of L; since the starting degree is M−1 and L|M, the first candidates when L>1 are M and M+L. At degree M only one root B can be added. The first power sum requires B≡−A modulo every active p^(b_p). The second is consequently 2A², so its exact threshold is b_p≤d_p. If the threshold holds, take B=−A itself. Odd moments all vanish and every even higher sum has at least the valuation of 2A², so every derivative constraint is met.

If one threshold fails, degree M+L suffices. At each p separately put q_p=p^max(0,b_p−e_p); take q_p−1 new roots equal to A and fill all remaining L+1 slots with 0 (any slot order). Then the degree is divisible by p^(b_p) and the j-th power sum is q_p A^j, divisible by p^(b_p) for every j≥1. Glue these slots by CRT modulo L. The actual integer representatives can be centered to |B_i|≤L/2. Thus the same physical split H satisfies all local conditions and the unnormalized coefficient height satisfies log ||H||₁ ≤ (L+1)log(1+L/2). No rational root may be chosen separately after the glue. With all p-small roots, evaluation at a U-unit remains a unit for the *monic* product GH. The paid scalar is of course not a unit at an active paid prime; this is a derivative trade, not a way to circumvent the project's terminal nonvanishing condition.

Single-prime consequence: for odd p take s=2e+1 and A=p^e. Without a scalar the degree is 2p^s; allowing just scalar p reduces it to p^s. One extra scalar digit therefore saves a full p^s block of added linear factors. At p=2 the same statement holds for s=2e+2. For example at p=5 and e=1 the fixed product U^123(U−5V) takes 126 new factors at scalar 1 but only one at scalar 5, with exact added factor U+5V.

Joint example: p=3 and 5, both s=3, A=15 and M=3375. Scalars 1,3,5,15 give respectively degrees 6750,4500,4050,3375. Neither of the single scalar moves unlocks the lowest degree; both are necessary. The identical formula on all divisors L of M describes the entire finite Pareto menu before dropping dominated points.
