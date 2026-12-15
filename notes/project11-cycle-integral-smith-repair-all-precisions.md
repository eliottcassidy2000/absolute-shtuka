# Integral spectral repair on a directed cycle: the Smith bottleneck

This extends the [source audit and invertible-cycle rank repair](https://github.com/eliottcassidy2000/absolute-shtuka/commit/68f0612e53ce0ec8d1bc66cbf2a9f17c65fae526) to singular, possibly rectangular edge maps and every precision over a DVR.

**Source crosswalk, checked separately.** In the original Project 11, [M14511](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M14511.lean#L135-L156) uses \(w839227\) to turn stability for both pieces of an idempotent split into exact commutation, and \(w457093\) to pass from the two closed rays to the cells. In [M39365](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M39365.lean#L276-L286), \(w233240\) actually invokes that ray-to-cell theorem. [M41338](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41338.lean#L429-L446) constructs its grid with strict opposite cuts and restores the opposite closed cut under the zero-atom premise. The calculation below is a quantitative toy model for such named pieces, not a replacement for the source's exact submodule data.

## Exact theorem

Let \(R\) be a DVR with uniformizer \(\pi\). A named directed cycle of \(m\ge2\) atoms has arbitrary fixed maps \(A_i:V_i\to V_{i+1}\) between finite free modules, and no other off-diagonal maps. Only the blocks \(S_i:V_i\to V_i\) of a commuting approximation may be chosen. In precision \(R/\pi^n\), put \(W_i=\operatorname{im}(A_i\bmod\pi^n)\); let its invariant lengths \(\lambda_{i,k}\) be sorted decreasing with zero padding. Then
\[
 \min_{S\ {\rm block\ diagonal}}\operatorname{len}\operatorname{im}(T-S\bmod\pi^n)
 = \sum_{i,k}\lambda_{i,k}-\sum_k\min_i\lambda_{i,k}.
\]
Moreover **one integral block-diagonal choice works at every precision**, not separately optimized lifts.

### Lower bound: shorten first, then find the common cycle module

Work in \(R/\pi^n\). For any completed correction let \(I\) be its image and \(Z_i=I\cap V_i\) its single-atom vectors. Quotient \(I\) by \(\bigoplus Z_i\) inside \(\bigoplus_i(V_i/Z_i)\). The quotient \(I'\) has no nonzero single-atom vector: one could cancel the other coordinates with their corresponding named elements of \(Z_j\).

The image of the \(i\)-th block column in \(I'\) is supported on atoms \(i,i+1\). Its projection to either atom is injective by the preceding fact. In particular it is isomorphic to \(W_i'=W_i/(W_i\cap Z_{i+1})\), by projection to the outgoing atom. These column images generate \(I'\). The kernel \(H\) of their sum map injects into **each** of the \(W_i'\): if one component is zero, cancellation at its neighboring atom forces the adjacent component zero, and the argument travels around the cycle. Thus \(H\) is a submodule of a quotient of each \(W_i\).

For finite modules over a DVR, the sorted invariant lengths of a submodule or a quotient are coordinatewise at most those of the original module. For injection, use \((\pi^{k-1}M)[\pi]\); for surjection, use \(\pi^{k-1}M/\pi^kM\), to see the corresponding counts of parts of size at least \(k\). Hence \(\operatorname{len}H\le\sum_k\min_i\lambda_{i,k}\). Finally,
\[
 \operatorname{len}I=\sum_i\operatorname{len}Z_i+
       \sum_i\operatorname{len}W'_i-\operatorname{len}H
 \ \ge\sum_i\operatorname{len}W_i-\operatorname{len}H,
\]
since the terms removed from \(W_i\) lie in \(Z_{i+1}\).

### A single integral optimizer

Smith-diagonalize the edges over \(R\), using **independent** row and column bases within each atom: each row block belongs to just one incoming edge, and each column block to just one outgoing edge. Such independent bases preserve the class of arbitrary allowed diagonal corrections. Within one aligned Smith coordinate use the weighted difference \(x_{i-1}-x_i\) in output atom \(i\), with the weight of its incoming edge. If a coordinate is absent at an atom, its bottleneck length is zero and one leaves those edges uncoupled. In a full cycle, the image of the weighted difference has one constraint: after identifying each incoming image with \(R/(\pi^{\lambda_{i,k}})\), the sum of the entries is zero modulo \(\pi^{\min_i\lambda_{i,k}}\). That is necessary, and sufficient because representatives with zero sum can be chosen iff their sum vanishes in this smallest quotient. The chosen difference uses only integral coefficients and does not depend on \(n\). Thus the whole profile is optimal simultaneously. In Smith notation for this chosen correction, at each coordinate one drops a single largest valuation from the list of cycle-edge valuations (zero edges have valuation infinity).

The unweighted field theorem is the special case of lengths 0 and 1. The first new distinction is already modulo 4: \(\mathrm{diag}(1,0)\) and \(\mathrm{diag}(2,2)\) have equal image length 2, but their two-cycle correction costs **3**, whereas using \(\mathrm{diag}(1,0)\) on both edges costs **2**. Equal scalar masses are not equal shared Smith packets. This is an integral version of the [quotient-interval repair distinction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1401301dfa13171dc48dc118a42e86e8e397d2d8) and the [marked seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/483b46ca9b50929fea00bdb86cf8f40ff9ff2c3e/abstract-concepts/tournament-rooted-integral-seams-carry-and-precision.md). Chords or several outgoing edges are genuinely outside this calculation because a missing component then need not kill the entire kernel by propagation.

[Exhaustive replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/71ac1ad67486f54d6a9fab03b51eb45b0a805bc3/replay/project11-cycle-smith-repair.cjs) covers 365 scalar and matrix cycle fixtures and 599,120 diagonal completions modulo 4. It is independent of the Lean claims, which concern exact commutation.
