# Project 03: exact adaptive protection on the two parity sheets

After the [named-shift reindexing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e355a675d3a8cd586e78d8bfea5e0c8d5dfd50fe/notes/project03-shifted-packets-active-root-recovery.md), restrict the possible roots to alpha and −alpha with alpha nonzero and L even. Divide phase t by the known alpha^t. Then even phases read U=P_++P_−, odd phases read V=P_+−P_−. Values lie in a characteristic-zero coefficient space. It is enough for the lower bound to allow at most one nonzero weight: the four possibilities U,V independently in {1,−1} already belong to that model.

With e arbitrary whole replies wrong and z erased, the exact worst-case number of physical reads is:
- **adaptive: 3e+2+z;**
- **fixed: 4e+2+2z.**

Repeated addresses are allowed. The same numbers hold with fresh addresses if each parity has at least 2e+z+1 available, and recovery is impossible in the fresh model if either parity has fewer. This prices recovery of both active coefficients, not just testing whether one vanishes.

## Proof including the adaptive lower bound

For the upper bound, read one parity until the same non-erased value has appeared e+1 times. That value is correct. If it took e+1+d non-erased reads, exactly d of them were lies. Recover the other parity by majority in 2(e−d)+1 non-erased replies. This spends 3e+2−d non-erased reads and at most z more erased ones. Total reads per parity cannot exceed 2e+1+z. The fixed proof is the independent-parity distance argument in the [fixed fault note](https://github.com/eliottcassidy2000/math/blob/7b48dbcd6316652252562f1620d0a44022f0ab5a/research/project03-fault-tolerant-shifted-active-roots.md): two valid hypotheses may differ in only U, or only V.

For the adaptive lower bound, restrict both answers to binary signs. A history has e minus the sum of the smaller two sign counts as residual fault budget E. For either parity the gap between its two counts is the extra cost to switch that parity from the more frequent sign. Both values are still possible whenever this gap is at most E. First give a consistent sign on each parity, until some parity has e+1 answers; no reader can have finished earlier. Write k≤e for the number of answers on the other parity. Reply there with k opposite values, bringing its counts to a tie. Then give e−k alternating pairs, preserving a tie after each pair; on the first answer of a pair the count gap is one and the remaining budget is at least one. Keep the first parity consistent if the reader probes it again. It still takes one more answer on the other parity, for at least (e+1)+k+k+2(e−k)+1=3e+2 reads. An adversary can erase the first z probes. Finally, if one parity has only 2e+z addresses, erase up to z of those and split the rest between the two signs so that neither sign ever needs more than e lies; the other parity cannot distinguish them. The [minimax replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4b19085dfbcb5bee8e539d142397b7b17cd338d/replays/project03_parity_packet_adaptive_faults.js) checks the binary recurrence for 33 fault budgets.

## Fixed one-sparse observers for arbitrary composite L

For D>=2 possible roots over the same powered base and at most one active weight, let m be the smallest multiplicative order of alpha_i/alpha_j over all distinct candidate roots. Set d=2e+z+1. Then the exact fixed budget is
```
ceil(d m/(m−1)).
```
Consecutive phases attain it, with repeated addresses if necessary. Indeed two nonzero one-sparse descriptions with distinct roots agree only in a single residue class modulo their ratio order (or never); hence n consecutive phases give distance at least n−ceil(n/m). This is sharp for *every* n-row bank: choose a pair of order m, pigeonhole its largest occupied residue class, and choose the two weights to agree on that class. For distinct-address reads, the formula applies when the resulting budget is at most L; otherwise no distinct-address bank can suffice. For order two this gives the fixed 4e+2+2z above. None of these observers sees a root with zero weight or reconstructs the omitted source discriminant field.
