# Project 03: sharp order for pairwise disjoint phase fields

This is a source-local statement about normalized active powered-root packets, as in [the grouped-field descent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/670828dff45111a2a29f7f1cfccfd6ff8f846a01/sources/fermat-project03-grouped-field-no-height-penalty.md), not a Lean modification or a new zero bound.

Let a rational linear recurrence have minimal order N and nonzero characteristic roots. Choose a period L for grouping (L need not be prime). For each residue r, let F_r be the splitting field of the active powered-root polynomial for the subsequence on that residue. If all L fields are nontrivial and pairwise intersect in Q, then **N ≥ 2L²**, sharply for every L≥2. Pairwise *incomparability* alone is a weaker hypothesis when L>2 and does not follow from this estimate.

## Proof

Fix a powered base b; choose a lift a with a^L=b and a primitive L-th root ζ. Its distinct original roots are aζ^j for indices j in some set, with nonzero coefficient polynomials P_j in the original rank n. Set other P_j=0. On n≡r mod L, the contribution of this group is a^n times the polynomial C_r(n)=Σ_j ζ^(jr) P_j(n). Hence b is active exactly when C_r is not identically zero; changing n to Lm+r does not change that test. Fourier inversion here takes place in a characteristic-zero polynomial ring, so if only C_r is nonzero, every P_j is the nonzero polynomial ζ^(−jr)C_r/L. Thus any base active in exactly one phase costs exactly L distinct original root positions. Neither the roots nor their polynomial degrees can be shared with another powered base.

If b is nonrational, it cannot be active in two phases under the intersection condition: Q(b) would be a common nontrivial subfield. Each nontrivial F_r must have a nonrational active b. The active set on that phase is Galois-stable (the original sequence is rational, and exponential-polynomial expansion with distinct powered bases is unique), so it contains at least two nonrational bases. Counting across phases gives at least 2L powered bases, hence at least 2L² original roots and N≥2L². Rational powered roots and polynomial multiplicities can only increase the order. Equality forces exactly one quadratic powered orbit per phase and every original root simple.

## Sharp integral example

Choose distinct primes p_r and positive integers A_r so that the conjugate real pairs α_r=A_r+√p_r and α'_r=A_r−√p_r are positive and all 2L entries are distinct. Set
`u_n = Σ_r 1[n≡r mod L] (α_r^n + α'_r{}^n)`.
This is integral, and its Fourier expansion has all 2L² distinct roots α_rζ^j and α'_rζ^j with nonzero coefficients. Their characteristic polynomial is a product of integral quadratics in X^L, so this is a genuine integral recurrence of exactly that order. On phase r, the two active bases are α_r^L and α'_r{}^L, distinct because both are positive. Their splitting field Q(√p_r) gives the required pairwise intersections.

## Fewer named phases

For prime L, suppose only k phases are required to have nontrivial pairwise-disjoint fields; no restriction on the other phases. Each nonrational base active on a named phase vanishes on the other k−1 named phases, so at least k Fourier coefficients are needed, by the [prime Fourier-minor theorem](https://arxiv.org/abs/math/0308286), applied to any nonzero scalar coefficient of the polynomial packet. This yields N≥2k². No sharpness claim for k<L: a complex sparse solution need not give a rational recurrence. For composite L, the full-phase argument is still exact; partial-phase use has to account for vanishing Fourier minors, just as in [the fixed fault test](https://github.com/eliottcassidy2000/math/blob/7b48dbcd6316652252562f1620d0a44022f0ab5a/research/project03-fault-tolerant-shifted-active-roots.md).

Archive crosswalk: [Galois-orbit spectral probes](https://github.com/eliottcassidy2000/math/commit/779b8b8d18716a6fde033789616d0ad6bd2ea075) count orbit-closed packets, not isolated roots; [alternating Selmer balance](https://github.com/eliottcassidy2000/math/commit/17a7f17f188bed3c0e8e9a1e4e025f8095fef7db) motivates remembering the phase color in a conditional statement; [honeycomb Pfaffian root vectors](https://github.com/eliottcassidy2000/math/commit/b8301698f25cc70b49d7bc909653ccda51639bc9) distinguish pairwise constraints from a joint support claim. These are structural parallels, not transfers of theorems.
