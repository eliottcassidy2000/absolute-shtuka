# One erased tuple: optimal read count at optimal shared-clock height

In the [root-coset shared clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md), let M be the largest local rank. With one flagged erasure and no silent errors, **M+1** distinct reads suffice at maximum physical time **2M−1**, simultaneously optimal. This complements the [one wrong reply](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0fdf7d16e2fa28f40e01131539a6792419078bdb/sources/project03-one-wrong-shared-clock-sharp-physical-height.md) result. The observer must be allowed to query earlier time indices after later ones; the budget counts physical indices accessed, not elapsed time in a streaming sensor.

## Strategy

Try times M,M+1,…,2M−2 in order.

* If the first erasure occurs at M+j, stop that sweep and read j,j+1,…,M−1 instead. No erasure remains. The successful times are exactly the M consecutive indices from j to M+j−1.
* If the sweep has no erasure, read M−1. If that reply is erased, use time 2M−1 instead. The successful times are then either M−1,…,2M−2 or M,…,2M−1.

For M=1 the sweep is empty and the second branch reads 0 and, if erased, 1. Any interval of M consecutive integers meets all residues modulo each local rank ≤M, so every local recurrence chart recovers at the original clean precision. There are M valid reads plus at most one erased read, and nothing exceeds 2M−1.

## Sharpness

A rank-M factor has a genuine coefficient-difference witness supported on any one prescribed time class, with the other factors held fixed. Below height 2M−1, at least one class appears at most once, and erasing that one time hides the target difference regardless of feedback. Likewise at least M successful reads are necessary in the rank-M chart; erasing the first read proves the M+1 count. No common period, exact repeats, or relation among the local ranks is required.
