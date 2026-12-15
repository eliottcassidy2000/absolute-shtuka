# Fault-tolerant rank-two defect banks need only determinant parity

This extends the [trusted-full-determinant calculation](https://github.com/eliottcassidy2000/math/blob/cd13a94a8468d933ee0d62301e1e9381fba21f17/research/absolute_shtuka_rank_two_defect_probe_fixed_determinant_sharp_budget_20261215.md) and the [arbitrary-lattice fault model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e0a14559954eb726b06a542a635afe8b8fd393c/research/rank-two-defect-probes-under-wrong-reads.md). A trusted parity bit of the determinant already removes the full fixed-bank penalty from variable lengths (at the remaining maximal direction depth). In fact arbitrary sets of allowed determinant valuations have an exact dichotomy.

Fix a DVR R with uniformizer π and residue size q; consider π^kR²⊆M⊆R². The named query returns the valuation of the projected row ideal. Write a≤b for the two Smith lengths, d=b−a and T=a+b. The observation is a plus the common projective-prefix length with the marked direction α of depth d. At d=0 the observation is always a. Let the promise be any nonempty set P of allowed T values. Set D=max d among possible pairs. Assume D≥1. A fixed bank is a multiset of rows, with separate replies for repetitions. To correct f wrong and e erased replies let δ=2f+e+1; equivalently require minimum Hamming distance δ.

A **critical parent pair** exists if one and the same baseline a permits both d=D and d=D−1. In terms of P this means, for some a with a+D≤k, both 2a+D and 2a+D−1 belong to P.

- **If a critical parent pair exists:** the minimum bank is δ(q+1)q^(D−1).
- **Otherwise:** let g_b(δ)=bδ/2 for even δ, and b(δ+1)/2−1 for odd δ. The minimum is g_(q+1)(δ) when D=1, and (q+1)q^(D−2)g_q(δ) when D≥2.
- At D=0 all possible lattices are scalar: zero reads for a singleton class, and δ otherwise.

## Proof

A row may be indexed by its depth-D projective address. If a critical parent pair is permitted, compare each direction leaf at depth D with its parent at depth D−1 with unchanged baseline. Those two lattices disagree only on that leaf, so each leaf needs δ occurrences. Repeating every leaf δ times works since the full bank once distinguishes all states. Distinct baselines, for example, are distinguished outside the lower-baseline state's root; equal baselines differ on a direction or on the stopping edge of the shallower prefix.

In the absence of a critical parent pair, use one separate local bank at every depth-(D−1) parent for D≥2; at D=1 treat the root as the sole parent. At any such parent, the admissible depth-D siblings give the constraints w_i+w_j≥δ on all child pairs. Summing gives the even lower bound, attained by equal multiplicities. For odd δ=2h+1, at most one child can have weight ≤h. If its weight is h−r, all others must have at least h+1+r; choosing r=0 is optimal (also valid when there are two children), and having no light child costs more. This gives the asserted local budgets, with one light child for odd δ.

To see these sibling banks suffice across **all** remaining Smith types, take two states:
1. Distinct baselines: test outside the lower-baseline state's root, where all answers differ. For D≥2 there is a complete other parent carrying at least δ reads. For D=1 the two or more other root children contain at least δ by the pair constraints.
2. Same baseline and incomparable directions: each divergent child subtree separates them on all its reads. If divergence precedes the last split, such a subtree contains a complete parent; at the last split the sibling inequality applies.
3. Same baseline and comparable distinct prefixes, allowing the empty prefix: along the first edge beyond the shorter prefix all those reads distinguish. That edge lies at depth ≤D−1, because otherwise the critical parent pair would be present. Its subtree contains a complete parent. At D=1 this case cannot occur.

The baseline is shifted, not discarded. Therefore an untrusted extra determinant claim is not equivalent to the trusted parity promise used here.

## Control and scope

Binary depth four: 83 unrestricted lattices cost 72 fixed reads for one wrong reply. Knowing only even determinant valuation leaves 47 lattices and costs 36 reads, the same as knowing determinant valuation exactly four (31 lattices). For odd determinant valuation the maximal depth is three and the corresponding cost is 18. With one wrong reply plus one erasure, even parity needs 48 instead of the unrestricted 96. An independent bank verification gave 2,718,960 pairwise distances across 3,364 promise/fault cases (q=2 up to k=4; q=3 up to k=3; all nonempty P; 1≤δ≤4).

The [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) separates content from direction. Here a single certified bit removes a type of indistinguishable pair without naming any direction. The [prime-power hidden-sheet comparison](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/prime-power-hidden-sheet-composition.md) also keeps lost digits distinct from accessible ones, but it is a composition model, not this query proof. The [released defect setup](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M33392.lean#L26-L36) does not grant a reliable cheap determinant-parity read as part of its selector. The interpretation here is an external marked oracle, not permission to substitute a code into Lean or a cross-prime transport.
