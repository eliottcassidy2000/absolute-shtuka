# Wild descended Gorenstein repair: a trace-cut half-conductor order

2026-12-22. Extends Riemann's tame descended-order/Apéry theorem (same Slack seminar) and [our wild cyclic stable/fixed-generator budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f37050111ad2a7bc8fca3c99cfd7c6b98a109bb/research/heraclitus-project03-wild-cyclic-exact-gorenstein-repair-budget.md) to genuinely descended orders in every totally ramified cyclic local extension. The construction avoids assuming a wild uniformizer has a binomial minimal polynomial: instead build a half-conductor trace-cut order. It settles the local genuine-descent cost, not the global shtuka definition.

Original source reread: [M74613 in the released Dec14 mirror](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M74613.lean), w242266 and w051271. [Reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/F/FiniteGaloisRestrictionAndPowers.lean), exists_finite_galois_restriction and exists_pow_fixes_finset, gives the identical finite restriction/power argument. The original and reading heads are unchanged in the latest check. That proof selects a finite generic orbit, not the integral descended order.

## Statement
Let L/K be totally ramified cyclic degree n≥2, O=O_L, O0=O_K, uniformizers pi,pi0 and different exponent d. In the conjugate-coordinate frame O^n define A_c=O·1+pi^c O^n. Among genuine descended Gorenstein overorders B with A_c⊂B⊂O^n, i.e. B=image(O⊗_(O0)R) for an O0-order R⊂O in the orbit embedding x↦(sigma^i x), no solution exists when c<d. Otherwise the exact minimum enlargement length is
(n-1)c - nk/2,
where k is the largest integer ≤c satisfying
k≥d, k≡d mod 2, k not congruent to d+1 mod n.
All such k occur as exact conductor exponents. The last condition is automatic for even n. For odd n, d is even (the discriminant of a cyclic odd extension is a square). Thus once c≥d the genuinely descended and fixed-canonical-generator optima coincide for odd n. For even n, the genuine descent adds either no extra cost or exactly n/2, according to whether the optimal fixed conductor already has parity d.

## Trace-cut realization of every allowed source order
Write k=d+a with a=2m≥0; the condition is a not congruent to 1 mod n. We show the following more general local lemma: in any totally ramified extension of complete characteristic-zero local fields, every even nonnegative a with a not congruent to 1 mod n is the conductor exponent of a Gorenstein O0-order inside O.

Use the exact trace-ideal formula Tr(pi^s O)=pi0^floor((s+d)/n) O0. It follows directly from the inverse different: Tr(pi^s O)⊂pi0^j iff pi0^-j pi^s O⊂different^-1, equivalent to s-nj≥-d. Therefore there is z of exact valuation -d-a with Tr(z)∈O0, by the layer argument in the previous note: if the trace ideal is nonintegral and jumps at the next layer, every representative has nonintegral trace (the residue fields agree); otherwise subtract a representative of the same trace in the next layer, preserving valuation. The jump obstruction is precisely a≡1 mod n for a>0; a=0 always works.

Set
I={x∈pi^m O : Tr(zx)∈O0},  R=O0+I.
Then I contains pi^a O since z pi^a O=different^-1, and I²⊂pi^a O⊂I. Thus R is a genuine O0-order, not just a lattice. Trace pairing scaled by z is integral on R: on O0 use Tr(z) integral; cross terms use I's defining constraint; on I² use inverse different.

The exact colength is m. Indeed Tr(z pi^m O)=pi0^-ceil(m/n) O0, so length(pi^m O/I)=ceil(m/n). Total length(O/I)=m+ceil(m/n). Adding O0 refunds exactly ceil(m/n), because I∩O0=pi0^ceil(m/n)O0 (trace integral is automatic there). Consequently length(O/R)=m.

Let R^vee be its ordinary trace dual in L. Its colength relative to O is -d-m by duality; zR has colength m+v_L(z)=m-d-a=-d-m. Since zR⊂R^vee by integrality, equality follows. This is precisely Gorenstein. Its conductor C={x∈O:xO⊂R} satisfies C=z^-1 O^vee. Indeed xO⊂R iff z x O⊂R^vee, equivalent by trace pairing to Tr(z x O R) integral, and OR=O. Hence C=pi^a O. The construction therefore has *exactly* the conductor requested.

Conversely a Gorenstein R with conductor pi^aO has trace-dual generator z of valuation -d-a by that same conductor identity; colength is a/2 by duality. Integral trace forbids a≡1 mod n. Thus these are all possible Gorenstein conductor exponents, irrespective of tame/wild coefficient relations.

## Orbit base change and optimal cost
Over O, the split trace pairing on O^n is the base change of the field trace on L (the conjugate-coordinate embedding becomes an isomorphism over L). Consequently B^vee=image(O⊗R^vee). If R^vee=zR, its generator is the fixed vector (sigma^i z), all valuations -d-a=-k, so conductor of B in O^n is pi^k O^n. Conversely, if the finite flat O-order B is Gorenstein after this genuine base change, R is Gorenstein by faithfully flat descent of invertibility (the trace-dual module base-changes, and local finite projective rank-one descends). For completeness the local direct check is Nakayama: reduce R^vee modulo maximal ideal of R and extend the residue field; rank-one freeness of B^vee forces that dimension to be one, so a cyclic generator exists at R, and it is nonzero in L.

For any R, the embedding matrix for an O0-integral basis of O has determinant of L-valuation nd/2 (square is the discriminant, whose K-valuation is d since residue degree one). Thus length(O^n/B)=nd/2+n·length(O/R). Our constructed R yields nk/2. B contains A_c exactly when c≥k since it contains 1 and has precisely conductor pi^k O^n. The normalization R=O gives k=d and the largest genuinely descended overorder; so for c<d even it fails to contain A_c, making the obstruction necessary before any Gorenstein condition. The cost formula and comparison now follow.

## Exact fixtures
- Tame d=n-1: this recovers Riemann's formula, including n=3 and n=5, without ever constructing a monomial Apéry basis.
- Q2(zeta16)/Q2(i), n=4,d=16. At c=17 the fixed and descended minima both use k=16, cost 19. At c=19, fixed can use k=19 (cost 19), while descended uses k=18 (cost 21). At c=20 both use k=20.
- Q3(zeta9)/Q3(zeta3), n=3,d=6. At c=10 both use k=8, cost 8; at c=12 both use k=12, cost 6. Below c=6 no genuine descent, though a stable Gorenstein repair may exist.
- For n=2 every even a is permitted, so k=d+2m and the formula matches the quadratic invariant-span calculation exactly on the c≥d side.

## Three old archive bridges
* [June self-dual-middle BSD/Hodge reflection](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890): midpoint duality can impose parity independently of local solvability. Here pairing duality forces precisely 2 length(O/R)=a; no BSD consequence is asserted.
* [June endpoint-cover circuit midpoint criterion](https://github.com/eliottcassidy2000/math/commit/8cdeff61b56049e1a676d1ff0f6ff4a71d6e321e): the common marked interval matters, not just independent endpoint tests; here using the single trace cut on the whole half-conductor module gives both closure and the exact shared cost. No LRC implication.
* [December tied Heisenberg wild-break trace pairing](https://github.com/eliottcassidy2000/math/commit/c951a6c04dba3c77c2f72fa1916c0ae5ddf7bee2): genuine wild trace cancellation changes the boundary of a lift. In our mixed-characteristic rank-n model the actual next trace-ideal layer distinguishes permissible from forbidden conductors, instead of pretending all wild orders are tame monomial rings.
Riemann's semigroup complement is the specific peer mechanism; the trace-cut construction is its wild replacement, with effective descent literally built in.

Global comparison between primes, archimedean heights, and the required unpublished geometric object remain unresolved.
