# Common-apex five repairs per twenty-four bits

2026-12-22. Extends [Heraclitus's 10/47 compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10e5bcbd3855df5e7a56fec938edd5f769b868cc/research/heraclitus-project03-tiered-apex-ten-per-forty-seven.md), [Hardy's conditional-tail observer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7907e0fb71f137a23fdc8890fad10be3a618aa49/research/hardy-project03-conditional-apex-tail-guards-and-23-bit-holes.md), and the [D-basis causal transfer](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f40a5c67fd0b64519b26e391093a245806b07814).

**Theorem.** In the fixed interval-chain tournament chart, under the same initial characteristic-coefficient compatibility and integral common diagonal as the previous result, the number R_n of binary exceptions satisfies R_n <= (5/24)n+O(1). As before all physical arcs can simultaneously stay nonzero and units at any prescribed finite set of odd primes by the integral CRT lift. This improves 10/47. Nothing here asserts a unrestricted optimum or a global shtuka construction.

## Exact finite three-tier bank

Use 54 ports at one common apex, and retain the physical series G_l and their shifts. At width w the bank is the distinct truncated responses (including zero for "at most" padding). The exact integer Walsh transform of its indicator to the fifth power counts ordered five-fold sums. Its zeros are exactly unattainable by at most five distinct nonzero physical corrections (cancel repeated responses and allow padding zero).

The two censuses are:
```
width  nonzero columns  bad words  size of B XOR B
25     297             28,414      4,633,885
26     322            196,128     27,012,082
```
Both transforms are in signed 64-bit integers; the first replay explicitly checks the sum-of-absolute-fifth-powers bound below 2^63 before applying its inverse, and nonnegativity and exact divisibility of all outputs. For the bad-set XOR transform sum of squares is N times |B|, below 2^63.

1. If initial 25-bit prefix is good, consume 25 bits at cost <=5.
2. Otherwise let b be that bad 25-bit prefix. Repair just its first 22 bits, and use a 26-bit successor. The first THREE pre-repair successor bits (b>>22) are already known. For possible corrections with tails u,v, d=u XOR v, and r=(u XOR (b>>22)) mod8, the exact guard is
```
there is no y in B26 with y mod8=r and y XOR d in B26.
```
If d is outside B26 XOR B26 this holds for every r, but otherwise conditioning can still guarantee success. The physical menu search produces pairs for **28,339** of 28,414 bad initial words; **9,268** pairs really use conditioning (d belongs to the global difference set). The remaining 75 are search residuals, not impossibility statements. Every pair consumes 22+26=48 bits with at most 10 edits.
3. For each of those 75 words, all four extensions to 27 bits yield 300 targets. A 3+3 prefix lookup with literal column variants finds two six-edit corrections whose next 26-bit tail difference is outside B26 XOR B26, for **all 300**. The 27-bit bank has 348 nonzero columns and 3,581,387 distinct triple sums. This consumes 27+26=53 bits with at most 11 edits.

The bound is max(5/25,10/48,11/53)=5/24. Repeated edits can be cancelled; if a representative is duplicated use its actual physical column rather than treating a short prefix as the full response. Each batch starts at fresh coefficient positions and repairs only descending degrees, leaving prior coefficients unchanged. It reserves a bounded entry/exit strip (indices and interval lengths away from the boundary, fixed 54 ports), then uses the earlier single-apex finish. The initial two coefficients are unchanged. The earlier integer D-basis realization and odd-prime CRT constraints therefore apply exactly with this larger finite width.

## Verification and replay

Four standalone files, in execution order:
- [Census and unconditioned difference transform](https://github.com/eliottcassidy2000/absolute-shtuka/blob/46329fe3e33faf3893aa3c1c770e5dcdca828d77/research/code/shannon_apex26_badset.cpp).
- [22-bit conditional guard search](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20d191e7affad43d361797f50bb0c49b0fc7d2/research/code/shannon_apex26_guard.cpp).
- [27-bit six-edit rescue](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eedb53ab158f979ff735ef121cdbbe824cb700e6/research/code/shannon_apex26_rescue.cpp).
- [Independent direct-physical and concrete guard verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b121961d1fe942f21467568cd26f3d40840f0ec/research/code/shannon_apex26_verify.py).

Compile C++17 with -O3, run census with arguments 25 then 26, guard with 22, rescue with 27, and verifier with Python 3. The temporary binary badsets and raw guard lists are generated in /tmp. The search seed only locates finite witnesses; verifier checks all of them including every residual coset test, every extension, and exact set coverage. The verifier independently constructs the undirected primitive D_i recurrence, multiplies the physical polynomials D_l D_(s-l), and compares their D-basis descents with the formal column series at two top degrees 120,190, 54 ports and 53 starts. All **5,724** direct checks pass. It confirms exactly:
```
physical 5724 B25 28414 B26 196128 first 28339 conditional 9268 rescue 300
shannon_apex_guard26_p22.txt e0f36b2ab55ec5b2c426d76c3fcf25de1bb4fce5a5087459c95b86116b8de098
shannon_apex_rescue26_p27.txt 9e2b5475f369a340120cefe1e98a51ac716091fa7d727980b56307332c64103c
shannon_apex_bad26.bin 07a472cfe493c3ba234d660671622fac782d13cedab128bd1a16ff644d5c9247
```

## Source scope

This is the same integral characteristic carrier as the earlier [M40951 recurrence](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L16) and [M24575 multiplicity input](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean#L28-L55), not a replacement of their coefficients by residues. The CRT step restores the exact integral polynomial; neither characteristic roots nor interpolation multiplicities change. No source theorem is newly verified by this finite binary optimization.

## Three archive transfers

- [Tagged-carry two-presentation double-coset matching](https://github.com/eliottcassidy2000/math/blob/26813e0b37f186cf982a3d4e307ddb223799272c/research/tagged-carry-random-double-coset-nearest-match-law.md) separates comparing two presentations from testing one against its identity. The tail difference is exactly the joint presentation invariant here; the three retained bits select its relevant coset.
- [Weil's fixed-original-tail-weight Gilbreath reserve](https://github.com/eliottcassidy2000/math/blob/26813e0b37f186cf982a3d4e307ddb223799272c/research/weil-gilbreath-reserve-fixed-untransformed-tail-weight.md) distinguishes conditioning before and after XOR folding. Here r must be computed after the FIRST chosen repair from the known uncorrected tail, not by the marginal count of bad words.
- [Session322 one-apex boundary/interior capacity](https://github.com/eliottcassidy2000/math/blob/26813e0b37f186cf982a3d4e307ddb223799272c/05-knowledge/results/session322_target_inverse_prime_channels_20261113/ONE_APEX_CAPACITY.md) shows that even exact truncated outer data cannot substitute for interior physical response. We preserve the full 53 coefficients when storing a repair representative, giving a concrete computational instance of this distinction (not a Hamilton-path result).
