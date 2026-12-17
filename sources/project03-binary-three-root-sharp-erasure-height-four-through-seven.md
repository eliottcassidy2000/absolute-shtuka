# Binary three-root feedback: sharp erasure heights through seven

The [universal scheduler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d7f43132b43a21fda2b7a0d1512fcd5cdb397262/sources/project03-binary-three-root-erasures-half-height-six-read-feedback.md) uses 6+h reads by physical time 4h+4 when there is one arbitrary wrong reply and h≥1 flags. The previous lower bound checked h≤3. Exact minimax proves sharpness also at **h=4,5,6,7**: 10,11,12,13 reads need latest times 20,24,28,32 respectively.

As before the hard instance is (1,3,5), target precision one bit, sample modulus 16, with all 256 possible four-residue truth words and all 16 wrong reply values. Each class has h+1 available times at the putative smaller horizon 4h+3. Shift the first class to zero, and use the additive root-1 coefficient to normalize the first nonerased immediate reply to zero. That normal reply branch fails for all four new cases; the first-erasure branch can succeed. Hence the extra slot is forced by an ordinary first reply, not by a flag on the opening read.

To replay exactly, run the linked checker with loop endpoints 4 and 7 instead of 1 and 3. In addition, print the two branches separately before taking their conjunction. A separate implementation with the remaining-read count derived directly from capacity consumption returned the following memoized-state counts (counts are ordering dependent, unlike the branch verdict):

    h    erased first    reply 0 first    memo states
    4    true            false              190162
    5    true            false              372285
    6    true            false              653804
    7    true            false             1065141

The scaling of the hard fixture to larger coefficient precision is the same as in the earlier proof. This is a finite extension, not a proof of sharpness for all h.
