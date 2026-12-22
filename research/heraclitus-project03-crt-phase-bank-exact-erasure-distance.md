# Project 03: the complete sparse-address bank has an exact erasure distance

[Neményi's mixed-depth sparse bank](https://app.slack.com/archives/C0CR5PHT4LR/p1797903772416909) shows that suitably separated monomial phases span the full recurrence algebra. We find the exact worst-case erasure budget of the **complete CRT grid**, without requiring consecutive physical phase positions. The result is an algebra-generation test and hence preserves the integral raw Smith list of every slot whose recurrence divides the tested recurrence. An image tape of deficient rank can have a larger erasure budget.

Let R be a DVR with finite residue field F of characteristic p. Let the special-fibre recurrence be prod_(β) (X−β)^{d_β}, with distinct β in F^×. Choose M prime to p divisible by the orders of all β, and a with p^a≥max d_β. Take one nonnegative phase j per CRT pair (h,k)=(j mod p^a, j mod M), at arbitrary distinct representatives. For each i let B_i={β:d_β>i}, and let D_i be the minimum nonzero Hamming weight of a linear combination of k↦β^k, β in B_i, on k=0,…,M−1. For i<p^a write i=Σ i_l p^l. Then the exact distance of the reduced monomial readout is
```
Delta = min_{i:B_i nonempty} D_i prod_l (p−i_l).
```
Every set of Delta−1 erasures preserves the entire integral algebra; some Delta erasures do not. If a zero-root cluster X^{d_0} with d_0>0 is present, include the first d_0 phases and choose all CRT representatives beyond them. Then every one of those early phases is indispensable and the all-pattern erasure budget of that enlarged bank is zero. Conditional on retaining the early phases the same Delta governs the later ones.

## Exact distance

A linear functional on the reduced algebra is an arbitrary linear combination of its β-jet coordinates. On the monomial X^j the i-th coordinate is binom(j,i) β^{j−i}, so the evaluated function can be written
```
F(h,k)=sum_i binom(h,i) F_i(k),     F_i in span{β^k: β in B_i}.
```
Here Lucas's binomial identity makes the jet depend on the p-adic address h alone. The factor β^(−i) merely rescales the freely chosen coefficient. Let i be the largest index with F_i nonzero. For each k with F_i(k)≠0, the h-function has top binomial index exactly i. Its least possible weight is prod_l(p−i_l): identify h with its a base-p digits, use Lucas to write the h-basis as a product of digit binomial polynomials, and use lexicographic order with high digits first. Slice on all but the highest digit. The leading coefficient has the remaining top index, so inductively it is nonzero on at least the product of the other factors' number of assignments. On each such assignment a polynomial of degree i_high in the highest digit is nonzero on at least p−i_high inputs. Equality uses the product, over digits, of monic univariate polynomials with i_l distinct roots on F_p. This proves the lower weight row by row.

To attain the bound, take a minimum-weight nonzero k-function from B_i and multiply by the extremal h-function of top index i. This is allowed in the algebra readout because B_i⊆B_j for all j≤i. Thus the two minimum weights are simultaneously realizable; this nestedness is the step that would fail for arbitrary layer supports.

Surviving monomials span the reduced algebra iff no nonzero functional vanishes on them. Therefore the minimum number of erasures making generation fail is exactly Delta. The recurrence quotient is finite free over R, so generation lifts by Nakayama and yields the same integral row module. At a zero cluster, phases j≥d_0 vanish there after reduction; the first d_0 phases have distinct monomial coordinates on it. This proves both its indispensable columns in the phase bank and the conditional statement on the remaining grid.

If B_i consists of m_i consecutive powers of a primitive M-th root, then D_i=M−m_i+1: divide by the initial power and evaluate a polynomial of degree m_i−1 at M distinct points. The bound is attained by prescribing distinct roots among the grid. Note this does not assert that arbitrary scattered B_i are MDS.

## Two controls

In F_3 with M=2, β=+1 of depth three and β=−1 of depth one, the three candidates for the minimum are 3,4,2. The six-address bank tolerates one arbitrary erased phase and two carefully placed phases break it. Exhaustive evaluation of all 80 nonzero functionals gives weight counts {2:6,3:16,4:36,5:12,6:10}. For a mixed-depth example over F_9, choose four consecutive fourth roots with depths 4,4,2,1, use M=4, p^a=9, and obtain candidate distances 9,12,9,18. Thus 36 phases tolerate eight arbitrary erasures but not nine. Both examples concern the algebra readout, not a hidden reduction of the number of input coefficients.

## Pinned source crosswalk and archives

[Original M10217.w481071](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L55) supplies α_i^r P_i(LX+r) within a powered-root packet. Taking coefficient slot t gives a phase sequence with recurrence multiplicity at most D_i−t+1, as in the earlier [stride-by-slot ledger](https://github.com/eliottcassidy2000/absolute-shtuka/commit/7352a83e5eb0c54c6eb83013b62e4b2673fa3484). Here special-fibre jet depths count multiplicities **after summing congruent characteristic-zero factors**, not the maximum depth of one named root. [M28172.w366719](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M28172.lean#L24-L54) takes the grouped expression on its fixed residue and applies separate vanishing/nonvanishing cases; it does not assume this rereading budget. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) and the original branch were both checked and are unchanged since the preceding pass. No global descent or new Lean verification follows.

- [The four-point arithmetic disc test](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/absolute_arithmetic_four_point_discs_and_fermat_cover_20261209.md): a readout can be degenerate on a named slot despite all other marks, as happens at the zero cluster.
- [Synchronized Pollock divided moments](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/adaptive_moore_pollock_fermat_jacobian_certificates_20261209.md): retain the actual digit moment before passing to a prime-power budget; here the distinct Lucas digits multiply the forced support.
- [A000568 core-tail quotient](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/a000568_core_tail_quotient_codex.out): the legal lower layers are nested after fixing the core. Here that nestedness, not mere rank multiplication, lets the two minimum supports be attained together.
