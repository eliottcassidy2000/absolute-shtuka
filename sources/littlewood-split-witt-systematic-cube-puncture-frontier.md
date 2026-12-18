# Systematic cube lifting has an exact five-puncture mark frontier

The finite [two-bit lift criteria](split-witt-two-coordinate-mixed-mark-singleton-exact-criterion.md) treat specific projected supports. At the Hamming redundancy boundary, a projection missing at most five words has a uniform answer, independent of **which** words are missing. The proof combines a systematic syndrome code with the [nonlinear two-hole completion theorem](https://github.com/eliottcassidy2000/math/blob/7b12fbb5800b2fa8e0d7386b037af74c3dca96b7/research/split-witt-two-hole-completion-all-binary-hamming-lengths.md).

## Full projection: a single mark can cost one more coordinate

To lift every word of Q_n once, append r binary coordinates and write D=n+r. A legal mixed packing has distance-one components of size at most two and no distance-two pair. Its D-point open neighborhoods are pairwise disjoint: equal-parity neighborhoods meet only for centers at distance two, and opposite-parity neighborhoods live on opposite shores. Furthermore an isolated center is outside their union. Therefore m marked centers require
```
D·2^n + m ≤ 2^D .
```
It follows that r can suffice for an arbitrary such lift iff `n+r≤2^r`; it can suffice with **any positive number of marks** iff `n+r≤2^r−1`. Both bounds are attained. Choose n distinct checksum column vectors in F_2^r, excluding the r unit vectors, and append the linear checksum. A one-bit input change gives a contact only if its column is zero. Two-bit changes cannot give distance two because the columns are distinct. Include zero exactly when needed for the larger bound; at the smaller bound use only columns of weight at least two, making every center marked. At equality D=2^r, one isolated center requires one more coordinate, and that extra coordinate permits all of them to be isolated.

## Punctured boundary: exactly one mark per omission up through five

Fix r≥3 and n=2^r−r. Delete **any** set E of k≤5 projected words and append exactly r bits to the rest. The exact maximum number of marks is k.

For the upper bound, each lifted parity shore fits at most N=2^(D−1)/D centers. Write their deficits as a,b, so a+b=k. One deficit is at most two. Its shore can be completed to a perfect open packing by the two-hole theorem and its zero/one-hole cases. (For the one-hole case delete one more center and apply two-hole completion: a different possible re-addition would have to put its D-neighbor set inside the union of the two omitted neighborhoods, meeting each in at most two points, impossible for D≥8.) Every center of the opposite shore has a unique neighbor in the completed shore, and distinct centers there meet distinct neighbors because their distance is at least four. So at most a of them miss the original shore, if it was the a-deficit shore that completed. Thus at least N−b−a contacts survive, and 2N−k centers have at most k marks.

For the matching lower bound, choose which base coordinate gets the single zero checksum column. In the full systematic lift every contact is in that input coordinate. An omission kills one contact and leaves one mark unless its partner is also omitted. For k nonempty omitted words, all coordinate directions of edges between them lie in the F_2-span of k−1 differences from one fixed omitted word. Those directions are distinct standard basis vectors, so at most k−1 directions are used by omission pairs. Since n≥5, choose an unused direction for the zero column. Then k distinct contacts break and all k surviving partners are marked. The empty omission case is the saturated lift.

In fact the construction gives k marks for any prescribed k≤n omissions, though above five the nonlinear upper bound can fail to follow from completion: six omissions permit two shores each missing three. This is a systematic-projection version of the near-perfect mark obstruction, not an unrestricted higher-mark classification or a gluing result.
