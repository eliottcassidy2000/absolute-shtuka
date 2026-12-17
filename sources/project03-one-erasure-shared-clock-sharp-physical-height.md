# Sharp physical height for one flagged erasure on shared root-coset clocks

In the [shared root-coset clock model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md), the local ranks may be different, and M is their maximum. With one flagged erasure and no wrong tuple, the optimal **adaptive** read count M+1 and optimal **maximum physical time** 2M−1 can be achieved simultaneously. Unlike repeating the initial tuples via a common period, this bound is independent of the lcm and of the p-adic digit depths. The proof works simultaneously for *all* ranks at most M. This is the erasure complement of the [one-wrong-tuple height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0fdf7d16e2fa28f40e01131539a6792419078bdb/sources/project03-one-wrong-shared-clock-sharp-physical-height.md).

### Strategy: complete a consecutive window selected by the erasure

Query M,M+1,...,2M−2 in that order, with an early switch if time M+j is erased. Immediately switch to querying j,j+1,...,M−1. All previous good reads are M,...,M+j−1, so the final successful set is exactly the consecutive interval [j,M+j−1]. There are M successful reads and the one flagged erasure; no time is repeated.

If none of those high times is erased, query M−1. Success gives [M−1,2M−2]. If this last planned query is erased, instead take 2M−1, giving [M,2M−1]. Again there are at most M+1 reads and no time exceeds 2M−1. The same construction handles M=1 with its empty initial run.

Every consecutive window of M nonnegative times visits every residue class modulo each local rank m<=M. Choose a surviving representative per class. The corresponding recurrence row matrix is a diagonal-unit permutation modulo p at each factor, and is therefore invertible integrally. It is not necessary that the first and replacement tuples are equal at the full p-adic precision.

### Both lower bounds

For the largest factor, every panel must be observed on an all-zero transcript: the root-coset theorem supplies a primitive coefficient change supported only on the missing time class. Erasing the first query forces at least M further successful reads. If H<2M−1 there are fewer than 2M available times, so a rank-M panel appears at most once. The adversary erases that time if queried, and the same one-panel ambiguity survives. The height obstruction thus holds even if the budget on the number of reads is removed, provided times are distinct.

The repair chooses a shared physical time window, as in the [coherent-grid atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/coherent-dyadic-tensor-cover-and-well-founded-recursion.md); no independent retiming of CRT coordinates is used. This establishes the joint budget for one flagged erasure only, not a finite-bank arithmetic gluing result.
