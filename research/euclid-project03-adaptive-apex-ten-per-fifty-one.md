# Project03 common-apex density 10/51 by residual-only one-bit extension

2026-12-22. Extends [the 11/56 adaptive compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bc7fe21a68f7be396cb3b1e19d4fff5a3218cf7/research/euclid-project03-adaptive-apex-eleven-per-fifty-six.md) without repeating the already faster 5/26 and 10/51 branches. **New exact worst-case upper bound R_n <= (10/51)n + O(1)** in the same fixed characteristic presentation, with compatible initial coefficients, common integral diagonal, and the previous integral odd-prime CRT lifting. Maximum batch width57. This is not an optimality claim or a global arithmetic proof.

## Only the six-plus-five branches needed changing

In the previous policy all successful five-edit initial words and all 10/51 pair and menu branches keep their exact prior certificate. The expensive branches consumed 56 bits with 11 edits. For every one of their old literal targets, extend the successor width by one. First test the original physical pair with its new extra bit, then deterministic six-prefix search on only the unsuccessful targets. If these still fail, shorten to a previously certified 51-bit total window and use its additional observed successor bits. This explicitly reuses proofs, not success rates.

### Previous 28+28 six-edit prefix targets

52,032 old successes. New 28+29 six+five pairs cover 28,251, of which 3,275 are exactly the original literal pairs extended one bit (sum of the shard reuse counters; this reuse count is descriptive, not necessary to the proof). 23,781 remain. Then:

| Stage | Verified | Residual |
|---|---:|---:|
| 23+28, known width28, pairs |11314|12467|
| 22+29, known width28, pairs |11217|1250|
| 22+29, known width28, arbitrary menu |558|692|
| 21+30, known width28, arbitrary menu |689|3|
| inspect one more bit, 22+29 menu |0|6 extensions|
| 21+30, known width29, menu |3|3|
| 29+28 six+five, known width29 |3|0|

The last three exact targets are closed directly by six-edit pairs at the enlarged successor width. Every arbitrary-menu repair still executes at most five prefix edits; the largest menu has ten alternative repairs.

### Previous 29+27 and 30+26 six-edit prefix targets

For the 988 old 29+27 targets, new 29+28 pairs close 579, then 22+29 menus close 91 and 21+30 menus close the last 318. For the 76 old 30+26 targets, new 30+27 pairs close 44, then 22+29 menus close 6 and 21+30 menus close the last 26. No uncovered old six-prefix target or enlarged inspected cylinder remains.

All six+five branches now consume 57 bits, while all repaired five+five branches consume 51. The direct 26-bit path remains at 5/26. Since max(5/26,10/51,11/57)=10/51, the rate is a strict improvement over 11/56. Every branch remains a finite causal certificate, not a frequency-weighted claim.

## Exact auxiliary bank and independent verifier
The already-certified width29 badset of 17,341,963 words has XOR-difference support of 534,802,288 residues. Compute this by the same exact signed 64-bit Walsh transform. The sum of the squared transform is 2^29 times the badset cardinality by Parseval, so all inverse partial sums fit signed64. The difference bitmap SHA256 is d1883967d99aac971d50b538b550736827a195a427c60d50bc1fae7e1869e705. The width30 successor badset is unchanged.

[Standalone residual-only sources](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b2da160c0ebe473bf8dd8b0adae0b40b3d73d65d/research/code/euclid_apex57_replay_sources.md). After regenerating the prior 11/56 certificate, the new verifier reads precisely the old six-prefix success targets, independently checks each extended physical pair and each conditional menu, tests completeness and every inspected extension. The previous verifier already certifies the untouched branches.

```
extended28 rescue 28251/52032 residual 23781
g23 pairs 11314 cond 11314 residual 12467
g22 pairs 11217 cond 11111 residual 1250
m22 menus 558 max 9 residual 692
m21 menus 689 max 10 residual 3
final22 menus 0 max 0 residual 6
final21 menus 3 max 5 residual 3
finalrescue29 rescue 3/3 residual 0
old29 rescue 579/988 residual 409
o29m22 menus 91 max 6 residual 318
o29m21 menus 318 max 9 residual 0
old30 rescue 44/76 residual 32
o30m22 menus 6 max 3 residual 26
o30m21 menus 26 max 7 residual 0
COMPLETE 10/51
physical 6384
```
Direct physical D-basis expansion at top degrees120 and190, 56 ports, 57 starting positions, checks all 6,384 columns exactly. Some regenerated output digests:
```
bf0eb914f4e5642074c7c9eef26c08c4b1902fa41904c47ee333e255c66541a1 extended28.txt
faf46b86b6092d4d28f227cbce824bbc91a2ce1cd146c0ff260c1e94e05889ce g23.txt
66605f35739899b072f8138d058838fc52a76437145160027f128faa96852dfe g22.txt
f40fd2574d0c1c7dde081f5d51cddc53aa8f3ea12a11eb8641f7fc8c59d3ba38 m22.txt
2a0000d1a1f12e355d09c4aceb5ec580fda71a3378fc7510d2c8632590fd182c m21.txt
14b56080a601bc7df05a1bc45381ce69ff3cda8aebab25208caddf1b72fa8ff8 old29.txt
7f5503c22a7ac4d71f66791fb12104c1fa19309edadc39bfc55603b2fb0951f8 old30.txt
679eea9ae4e51dd011d832cc048a0c225af4c2ce0a04ae5a811bdb268fa25f04 finalrescue29.txt
```

## Three fresh archive routes
- [Named-pair lift dictionary](https://github.com/eliottcassidy2000/abstract-structures/commit/b0bf3001ef28b4c4297fd403c11391be3b3b714f): extend the same marked pair in the larger chart before replacing its physical representation.
- [Fixed middle-chart reuse in named Steiner budgets](https://github.com/eliottcassidy2000/abstract-structures/commit/3a729e49c051175363e189d98730d19ea0e96b13): reuse unaffected inverse charts and test only actual residual extensions.
- [Ordered-prefix lift for positive interval cuts](https://github.com/eliottcassidy2000/abstract-structures/commit/87a8755468b70e1212e6fe52e0372a6137ef2643): preserve the named order and constrained increments rather than keeping only total cost. Here the observed low suffix is part of the guard condition.

The next strict rate improvement requires widening the 10-edit branches to at least 52 bits or reducing the physical price. This result preserves the earlier source assumptions and proves no absolute-shtuka existence or optimality of the density.
