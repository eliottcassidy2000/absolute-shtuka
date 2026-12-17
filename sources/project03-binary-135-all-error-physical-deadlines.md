# Physical deadlines for arbitrary-error binary (1,3,5) feedback

In the [full binary report code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7dcf6eba5686d0caadb4a723a1451f231073cb56/sources/hardy-project03-binary-135-all-error-feedback-upper.md) for (1,3,5), modulus 16 and first coefficient digit, let e>=1 be the number of wrong replies.

- With no erasures, the sharp latest time is **4e+2**, achieved in at most 4e+2 adaptive reads.
- With one flagged erasure, at most **4e+3 reads by time 4e+4** suffice. Any possible deadline is at least 4e+3. At e=1 the remaining one-time gap is known to be necessary by the [first-digit decision tree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e71544ec4e7f3d087e8080d1780ce60157fe637/sources/project03-binary-135-sharp-erasure-height-and-chronology.md). We do not claim sharpness of the upper read budget for e>=3, or of the upper one-erasure deadline for every e.

### A one-mixed-class branch cannot be ambiguous

First take e successful reads in each of the four mod-4 time classes. In any branch with opposite-target survivors, both differed in exactly two classes and have spent all e lies, by the [truthful final-stage argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7dcf6eba5686d0caadb4a723a1451f231073cb56/sources/hardy-project03-binary-135-all-error-feedback-upper.md). A mixed class must be one of those differing classes for every opposite-target pair, and a truthful read there distinguishes any such pair. If exactly one class were mixed, either candidate would spend strictly between 0 and e lies in that class. Every uniform class costs either 0 or e, so neither could spend exactly e overall. Thus a mixed ambiguous branch has *at least two* mixed classes.

At zero erasures, read the initial interval 0,...,4e-1. The next three physical slots provide classes 0,1,2; class 3 alone is exhausted. A mixed branch therefore has an accessible mixed class. In a uniform branch, a same-parity matching or parity defect leaves at most two candidates whose corrections occupy different classes; either class distinguishes them and at least one is fresh. If only the top-bit syndrome is broken, test both even classes with the fresh times 4e and 4e+2. These arguments spend at most two final reads.

### Reserve one extra even slot for a late flag

For one erasure use 0,...,4e+4 as the pool: class 0 has e+2 slots and the others e+1. The first stage of e successful reads per class is always feasible.

If the erasure has already happened, at most one class is exhausted. A mixed branch still has a fresh mixed class, a two-correction uniform branch at least one distinguishing class, and an ambiguous top-bit branch a parity with both classes fresh. If the erasure has not happened, in a mixed branch use a different mixed class if the first choice is erased; in a two-correction uniform branch use the second distinguishing class after a flag. For the uniform top-bit syndrome, query class 2 first and class 0 second. If the first query is erased, switch to the two odd classes. If the second is erased, retry it using the second reserved class-0 slot. Either way there are at most two successful final reads, with at most one erased read total.

### Height lower bounds

If the entire available prefix fails as a fixed bank, no adaptive selection from it avoids the ambiguous transcript: realize that transcript for both targets on the full prefix and restrict it to the queried indices. Apply the [exact fixed mixed-noise budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md): the minimum fixed sizes are 4e+3 and 4e+4 for zero and one flagged erasure, respectively. Hence latest times below 4e+2 and 4e+3 are impossible. The upper strategies use physical class choices rather than an abstract reread. The [erasure-repair atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/erasure-location-feedback-repairs-a-marked-bank.md) similarly distinguishes a repair after a known flag from a bigger common bank.
