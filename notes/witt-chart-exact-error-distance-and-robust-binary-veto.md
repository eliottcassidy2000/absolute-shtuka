# Exact error distance for marked Witt graph lifts

The [sharp Helly gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb0f8e731d21fa69a0e27ef2e0e11bf35d55802e/notes/witt-marked-line-sharp-helly-budget.md) decides consistency of exact marks. Here source columns are known and normalized, but their transverse outputs can be overwritten. This does not assume the source columns themselves are trustworthy when they are not marked.

Let R=W_N(F_q), N≥2, and let graph lifts be T≡0 mod p from rank-r D to a nonzero transverse module E. Fix projected columns x_i whose reductions span. Encode T by (T x_i)_i, one output symbol per normalized mark. The exact minimum Hamming distance is

    δ=min_{f≠0} #{ i : f(x_i mod p)≠0 },

where f ranges over reduced scalar functionals, independent of N and of the positive transverse rank. Indeed the first nonzero digit M of a difference of lifts already differs on every column with M x_i≠0, and a nonzero row of M contributes at least δ. Conversely a top-digit rank-one perturbation p^(N−1)·e f for a minimizing f has exactly δ differing symbols and keeps the same residue chart. Changing generator units of the known lines leaves support distances unchanged.

The sharp unique-recovery criterion for e overwritten outputs and d flagged erasures is **2e+d<δ**. If it fails, start with a closest pair, erase up to d differing positions, then split the remaining ones between at most e changes on each side. If it holds, triangle inequality rules out ambiguity. This is information-theoretic, not a claim of a fast decoder or a cross-prime repair.

Applying this to a binary elementary veto bank yields the [exact five-circuit plateau](https://github.com/eliottcassidy2000/math/blob/4d84b5d39dbb2f744f7256dd47871eeeb12bb41d/research/binary-robust-blocking-banks-five-circuit-threshold.md). A minimum eight-mark rank-four veto bank has distance one. The ten-mark optimum for one error comes in two exact shapes: 840 hyperplane-plus-three banks of distance three and 168 five-circuit complements of distance four. Both block every elementary two-space; the named top-digit perturbations see a difference.

Archive draws: [the paired-coordinate Gram audit](https://github.com/eliottcassidy2000/math/blob/acd945edaef6e8f14c9ac024424ae4645494ae3a/07-reflections/jc-level-two-three-coordinate-primitivity-independent-audit-codex-20260816.md) motivates testing actual named supports; [the primitive blocking bank count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9493afa6542d8a5efb384f6d1acadbf560a6c574/notes/projective-primitive-blocking-banks-and-spanning-budget.md) supplies the exact zero-error comparison; [the cut-cover read model](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e) suggests pricing the support of the first discrepancy rather than the precision of the last read.
