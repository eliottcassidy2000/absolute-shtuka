# Multiple CRT periods price two-rank erasures exactly

Consider two qualifying root-coset registers at coprime ranks M>m≥2, with adaptive random access to distinct nonnegative times. Write s=M−m+1 and h=q s+r, with 0≤r<s. Assume m≥s+1 and q≥r+1. With h flagged erasures and no wrong replies, the exact joint optimum is
```
reads = M+h,       latest time = q M m + r m .
```
This extends the [single-period pivot theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cdc5dd4d3a46bdacfd8000d45771adf13ad775f2/sources/project03-two-coprime-ranks-boundary-erasure-sharp-height.md). For adjacent ranks it covers every positive even h and every odd h≥5. The lower bound below does not require q≥r+1; that condition is used only in this scheduler. The rank list here has just the two ranks (divisor ranks are automatically covered).

## Necessary last-column multiplicity

Each time is an edge between its residues modulo M and m. At the optimal read budget, no new successful read may repeat a used M-residue, since the adversary can use up all remaining erasures and force fewer than M successes in distinct panels. On an all-success path, pause just before the last unseen m-residue is about to be covered. At least m−1 M-residues are already occupied, leaving at most s available.

Through height qMm+rm−1, every bipartite edge occurs at most q times before the final partial CRT period. That partial period supplies at most r extra slots for any single m-residue (its slots are consecutive times, in an interval of length rm). Thus the remaining last column has no more than qs+r=h slots across the unused M-residues. Erase every query from that column. The lack of a target observation is genuine because the root-coset representation has a target-changing signature supported on the missing m-class. This proves the claimed height lower bound, independently of which right residue was left last.

## Scheduler: release the reserve only as erasures are spent

Through height qMm+rm, every edge has q regular slots, and right residue zero has extra slots at times qMm+jm for j=0,...,r. Their left residues are distinct by coprimality. Initially reserve these r+1 left residues for right residue zero. After e actual erasures, release one reservation per erasure, so max(0,r+1−e) are still reserved. Cover right residues other than zero first, one at a time, choosing regular slots from unused, unreserved left residues until the current target succeeds. Every success moves to the next target and consumes a fresh left residue.

While at least two right targets remain, the number L of unused left residues is at least s+1. If e<r+1, at least s−r+e left residues are usable. Their regular slots to the current target number at least q(s−r+e)>e, even if every erasure so far was concentrated there. If e≥r+1, all L are usable, and qL≥q(s+1)≥h+1, so again there is a fresh choice. The scheduler therefore cannot get stuck covering the nonzero columns.

At the final column zero, there are s unused left residues. They supply qs regular slots and at least max(0,r+1−e_0) of the doubled slots, where e_0 is the number of erasures before attempting zero. None of these slots has been tried. The total is at least h−e_0+1, guaranteeing success. Then fill remaining left residues in any order; each has qm≥h+1 regular slots, of which at most h have been or can be erased. There are exactly M successful reads and at most h erased reads. The latest time is the announced height.

The [archived small simultaneous-rank game](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6c875e2121e847ae87001823c19e9931c8f59dc/sources/project03-two-erasures-shared-clock-small-sharp-heights.md) retains actual good and erased slots. The new scheduling invariant compresses that game only for two ranks: it tracks reserved neighbors of the final column, not merely the length of a successful window. The [June covering archive](https://github.com/eliottcassidy2000/math/commit/58240a3f1373eedddb316a302d4477da893e93a5) likewise distinguishes coupled constraints from locally interchangeable copies. There is no implication for a chronological sensor or for a larger rank list at the same height.
