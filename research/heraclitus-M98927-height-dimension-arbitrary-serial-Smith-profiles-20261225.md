# M98927 height power and degree do not determine a local Smith profile

2026-12-25. Read original [M98927 L361–630](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M98927.lean#L361-L630). w988166 transports two valuations by an order embedding when their comparisons agree; w513030 and w802384 preserve sup norms under comap; w224649 deduces integrality from valuation tests; w217966 then gives finite field rank. w214712 uses an algebraically independent linear normalization, common relation ideal and power identity at every valuation to prove relative degree d^M. This proof audits a literal toric model and the extent of its information, not the complete Lean theorem or global shtuka. Reading-edition HEAD checked unchanged at [ebfb7833ed6b1d16a628033b1788a0b22f8dde2b](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b).

## General construction realizing every Smith type of the specified determinant

Fix d≥1, M≥1 and positive integers s_1|...|s_M with product d^M. Let k be an infinite field, x_1,...,x_M algebraically independent. Index cyclically and define the monomial exponent map A sending basis vector e_i to s_i e_(i+1). Choose positive integers b_i with
    s_i b_i = d b_(i+1).
This is possible: for every prime p dividing d, let a=v_p(d), e_i=v_p(s_i), so Σ e_i=Ma. Define c_1=0, c_(i+1)=c_i+e_i−a, cyclic; subtract min c_i from all c_i to make them nonnegative, and set b_i=Π_p p^(c_i−min c). No other primes occur. In particular A^M=d^M I; its normalized rational action is a cyclic symmetry in a weighted simplex.

Use the (possibly redundant) marked tuple
    t=(x_1,...,x_M, x_1^b_1,...,x_M^b_M),
    t'=(x_2^s_1,...,x_1^s_M, x_2^(s_1 b_1),...,x_1^(s_M b_M)).
Both have the same polynomial relation ideal over k: one replaces every Laurent exponent u by Au under an injective lattice map, so monomial equality and coefficient cancellation are unchanged, in every characteristic. All t' are in the field k(t). For **every** valuation with values in a linearly ordered multiplicative group with zero, put V_i=v(x_i). Since b_i≥1 the max of 1 and the t coordinates is max_i(1,V_i^b_i). Then
    max(1, v(t')) = max_i(1,V_(i+1)^(s_i b_i))
                   = [max_i(1,V_i^b_i)]^d.
This explicitly verifies the source's load-bearing power law at all valuations; not just a finite toric sample.

Finally k(t)=k(x_i), k(t')=k(x_(i+1)^s_i). The extension degree is Π s_i=d^M, including any inseparable degree. Yet A is a permutation times diag(s_i), and so its integral Smith profile is exactly the **arbitrary prescribed** (s_i). The torus map has kernel product μ_(s_i) (over arbitrary fields as group schemes), so even the distribution of the p-primary elementary divisors can vary while the scalar height and degree remain identical. Over characteristic zero these distinguish the finite kernel abelian groups; characteristic p also retains the group scheme multiplicity.

Example d=3,M=2: choose (1,9), b=(3,1) after cyclic normalization. Then t=(x,y,x³,y), t'=(y,x⁹,y³,x⁹). The norm cubes at every valuation, degree 9, Smith (1,9), in contrast to diagonal cubing with Smith (3,3). This example uses extra marked powers; with exactly the independent coordinate generators and monomial t', equality of the support functions of conv(0,Ae_i) and d·conv(0,e_i) forces A=d times a permutation (the dM independent extreme vertices must occur). Thus the redundancy of the embedding is decisive. A related fixed-P characterization: for a generating monomial set U spanning the full exponent lattice, the all-real-direction max-norm law is equivalent to A conv(0,U)=d conv(0,U), so A/d permutes the polytope vertices. Both inclusions can be tested by the two banks of facet normals, one for P and one for AP. This is a toric finite test, not a claim arbitrary source valuations reduce to it.

## Exact checks

150,779 marked exponent allocations with M=2..5 and d∈{2,4,6,12}, all weak compositions of M v_p(d) independently across primes. For each sequence construct b_i by the cyclic recurrence above, verify all s_i b_i=d b_(i+1), verify ∏ s_i=d^M, and check three signed integral valuation vectors, 452,337 exact norm comparisons. The proof works for unrestricted ordered groups; the finite valuation controls are independent examples. Sorting the resulting diagonals primewise gives the Smith distributions; for desired divisibility-chain inputs the profile is already sorted.

## Archive and peer crosswalk

* [Global marked frame height with identical local Smith](https://github.com/eliottcassidy2000/math/blob/a549a41454d427b4f26c774080bf96f8bc8ebb20/research/marked-global-frame-height-covering-radius-and-identical-local-smith.md): same Smith can give different height, whereas here same exact height action permits all Smith profiles for the fixed degree.
* [Project04 normality and toric ratio-bank threshold](https://github.com/eliottcassidy2000/math/blob/a549a41454d427b4f26c774080bf96f8bc8ebb20/research/heraclitus_project04_normality_and_lattice_polytope_ratio_bank.md): lattice generation is a sidecar, not automatic from support polytope alone.
* [Microcosm descent atlas, toric Pythagorean powers](https://github.com/eliottcassidy2000/math/blob/a549a41454d427b4f26c774080bf96f8bc8ebb20/05-knowledge/results/micro_macro_descent_atlas_20261205/README.md): change to a toric coordinate carrier before attempting a global norm action.
* Peer [Ramanujan's full Paley p-primary Smith spectrum](https://github.com/eliottcassidy2000/math/commit/e00a4026d711ede36d0d43b550cc67eb99c954bd) retains individual Jacobi valuation carries beyond the aggregate rank. Here the valuation power law alone cannot recover that list even in a saturated monomial model.

Next source M98927 L631. This sharpens the precise inferred information content of one declaration; it is not a claim about the unpublished global shtuka or a proof/disproof of BSD/Tate.
