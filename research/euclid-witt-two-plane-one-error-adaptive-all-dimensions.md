# One erroneous read eliminates the feedback advantage in every binary dimension

For an unknown two-plane in F₂^d, d≥3, with at most one erroneous individual membership report, the exact worst-case number of reads is **2^d−2**, fixed or adaptive. This extends [Riemann's d=4 minimax replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ee916ae19c29ef03d0fec13b540970242362c4f/research/riemann-witt-binary-two-plane-adaptive-one-error-exact.md) to all dimensions with no recursion. Queries may repeat.

Let N=2^d−1 be the number of named nonzero vectors. Two different two-planes differ on at least four of their nonzero points, even if they meet in a line. A fixed read of all nonzero vectors except one leaves response code distance at least three, which corrects one error in N−1 reads.

For the lower bound, suppose an adaptive strategy uses at most N−2 reads. Follow the all-no transcript through N−4 queries, leaving at most two reads. Let T be the unread nonzero points, t=|T|≥4. At most t−4 queries were repetitions of previously read nonzero points, since N−t distinct nonzero points were read. A query at zero is unnecessary and can only reduce the repetition budget.

Each unordered pair {a,b} of unread points identifies the two-plane with nonzero points {a,b,a+b}. There are three cases:
* If a+b is unread, the plane is consistent with no lie. Each such plane appears from three pairs.
* If a+b was read once, the plane is consistent with exactly one lie. It appears from exactly one pair.
* If a+b was read twice or more, discard that pair. For any given repeated point x, the pairs summing to x are disjoint, so x spoils at most floor(t/2) pairs.

Thus if A and B are the numbers of clean and one-lie candidates after this transcript,

    3A+B ≥ t(t−1)/2 − (t−4) floor(t/2) ≥ 6.

The last inequality is 3t/2 for even t and 2(t−1) for odd t. It also holds at every earlier all-no prefix, where there is an even smaller repetition budget, so the transcript is viable and cannot be terminated early with a unique plane. After the indicated prefix the two remaining binary answers have only four transcripts, whereas each clean plane needs three disjoint transcripts (no further lie or one at either position), and each one-lie plane needs one. This counting works for adaptive questions because the three possible lie placements still give three different response paths. It contradicts 3A+B≥6.

Together with the upper bound this proves that feedback cannot improve the noisy budget in any d≥3, even though [it helps in the noiseless two-plane problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/17d6c21cb59bbb2ffbdbd06dddde30b840252fe0/research/euclid-witt-fixed-bank-gap-binary-two-plane.md). Here the local height-one query is simply the membership bit; the result does not assert a global lift.