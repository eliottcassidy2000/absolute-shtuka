# Fixed versus adaptive entry reads for cyclic spectral repair

Following the [spectral-cut source audit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/68f0612e53ce0ec8d1bc66cbf2a9f17c65fae526) and the [integral cycle repair](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4477e0e63053c7c0336a6e8e7709367fe5cfedc8), consider \(m\) atoms on each of two shores. The forward matching is known and identifies their labels. The return matching \(\sigma\) is unknown. Each isolated pair read from the two-atom spectral cut recovers one entry of its permutation matrix, after subtraction of the known forward contribution. For equal positive atom sizes and invertible edges, the repair rank is proportional to \(2m-c(\sigma)\). Thus the target is **the number of cycles**, not the return matching.

For \(m\ge2\), the exact worst-case cost is
\[
 \binom{m}{2}\ \text{adaptive reads},\qquad
 m^2-3m+3\ \text{fixed reads}.
\]
Both lower bounds already hold for the parity of the cycle count, and the stated banks give the full count.

## Adaptive: even a one-bit target cannot beat reconstructing the matching

Query row by row. With \(k\) available columns, \(k-1\) queries determine the row, giving the upper bound. For the lower bound, answer no whenever some permutation remains possible without that entry; otherwise answer the forced yes. The compatible permutations at all stages are just the perfect matchings of the board after deleting the edges receiving no. At termination, take any compatible \(\sigma\). For each pair of distinct rows \(i,j\), at least one of \((i,\sigma(j)),(j,\sigma(i))\) must be deleted. Otherwise swapping those outputs gives a second compatible permutation; its cycle count changes by one (one cycle splits or two join). Each deleted cell here serves exactly one unordered row pair. Hence at least \(\binom m2\) explicit no answers are needed. This is a worst-case entry-query result, not a bound for aggregate queries.

## Fixed: a mod-four cycle obstruction

Let \(H\) be the bipartite graph of unqueried cells. If \(H\) contains a cycle of length \(4k\), its two alternating matchings extend by any common matching on the other rows and columns. The resulting distinct permutations give identical readouts and opposite signs because their relative permutation on the affected rows is a \(2k\)-cycle. Thus they have opposite cycle-count parities. Conversely, without such a cycle, the symmetric difference of any two indistinguishable permutations consists only of alternating cycles of length \(2\bmod4\); each switch is sign-even. **No cycle divisible by four is therefore an exact criterion for preserving parity.**

The bipartite extremal bound of Győri, Li, Salia, Tompkins, Varga and Zhu ([Lemma 9, original paper](https://arxiv.org/pdf/2312.09999#page=7)) gives \(|E(H)|\le3m-3\). To attain the bound *for exact cycle count*, leave unread precisely the triples of cells \((0,i),(i,i),(i,0)\) for every \(1\le i<m\). This is a book of length-three paths between the two copies of the same marked hub 0. Any two indistinguishable permutations differ, if at all, on one six-cycle: all cycles in the book contain both hubs. For internal labels \(i,j\), its two alternating matchings are the transpositions \((0\,i)\) and \((0\,j)\) on the same three labels, each with two cycles. The remaining rows and columns match identically to one another and contribute the same other cycles. Thus the extremal unread book despite its nontrivial ambiguity preserves the exact repair rank.

This is a precise place where planarity controls a *measurement budget*: the known extremal edge theorem governs what can be left unread by a fixed bank, whereas adaptivity uses the permutation promise. The claimed costs use the named two-atom reads after calibration and invertible equal-size transports. Unequal Smith packets can change the target even when the cycle count stays the same; nothing here reconstructs the source-defined cancelling subspace from rank data.

[Replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e597636ef3e64b19875d98ed43458a9f72ffeb0/replay/project11-cycle-repair-entry-query-bank.cjs) checks the explicit fixed bank on all permutations through size eight, and all candidate small fixed banks through size four. Compare the [rooted tournament seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/483b46ca9b50929fea00bdb86cf8f40ff9ff2c3e/abstract-concepts/tournament-rooted-integral-seams-carry-and-precision.md) for the distinction between a rooted report and a compressed count.
