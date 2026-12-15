# Exact pair-read cost one below each dyadic cube order

[The order-13 result](https://github.com/eliottcassidy2000/math/blob/179c9464609114e69b6e2d3cd796e0102d51a33e/research/chowla_order13_optimal_two_pin_taps_and_error_erasure_20261215.md) reaches the Hamming bound even with fan-in two. The next near-dyadic family is different. For N=2^k≥4 and cube order s=N−1, with the cube tensor trusted, the exact number of extra fixed reads of at most two actual orientations to correct one wrong return is
```
N + 1 + ceil((N+1)/5).
```
Thus s=15 needs **21** (not the unrestricted Hamming lower bound 20); s=31 needs 40. This is asymptotically (6/5)N, not N+O(log N).

## Graph model and upper bound

Lucas identifies the residual gauge on the N addresses with the even-weight binary words: the only missing monomial is the full mask, whose coefficient is the XOR of all N entries. Add a ground vertex g with value zero; one- and two-pin reads are graph edges. The required distance is at least three on every nonempty even subset of the N addresses, with the ground outside that subset. Parallel edges may be allowed in the lower bound; the attaining construction for N≥4 is simple.

Take a 3-edge-connected cubic core on h=2ceil((N+1)/5) vertices, including ground. For h≥6 a circular prism works (any cut of size ≤2 cannot partially cut both rim cycles; partially cutting exactly one also requires a rung cut); h=4 uses K4 and h=2 uses three parallel core edges. Subdivide exactly N+1−h different core edges once; this is between zero and 3h/2. The resulting graph has N+1 vertices and exactly N+1+h/2 reads. In the h=2 case N=4, all three parallel edges are subdivided, leaving the final graph simple. Any cut separating core vertices crosses at least three original core edges, each demanding a distinct crossing on its subdivided path. If it does not separate core vertices, an allowed nonempty side consists of at least two degree-two vertices, giving at least four crossing edges.

## Lower bound, including the ground boundary

Write m for the number of reads. The all-one gauge on the N addresses is allowed, so deg(g)≥3. Every pair of address vertices is also allowed. Thus at most one address is a leaf, and degree-two address vertices are pairwise nonadjacent. A degree-zero address would force every other address to have degree at least three, whence m≥3N/2, enough for the claimed bound. Loops/read-zero rows can be discarded.

If there is no address leaf, let l count all degree-two addresses. The inequalities 2m≥3N−l+3 and m≥2l give 5m≥6N+6. If there is one address leaf, it cannot touch a degree-two address. The leaf together with the l degree-two addresses forms an independent set, and
```
2m≥3N−l+1,   m≥2l+1,   5m≥6N+3.
```
Write N=5q+r. A power of two has r∈{1,2,3,4}. The proposed bound is 6q+r+2. For r=3 or 4 the displayed lower bounds reach it. In the no-leaf case they also reach it for r=1,2. In the one-leaf case r=1 or 2, falling one short forces equality in the degree sum and l=3q or 3q+1, respectively. Thus ground has degree three, and all non-leaf, non-degree-two addresses have degree three. The leaf must be adjacent to ground: attaching at any degree-three address gives a two-address cut of size two. Among the high-degree vertices (including ground) there are only one or zero internal edges, respectively, as counted by m−(2l+1). At least one of ground’s other two incident edges therefore goes to a degree-two address v.

Now put ground and the leaf on one side and all other addresses on the other. The address side is odd and the boundary has size two. Moving v to the ground side makes the address side even and nonempty while not increasing the boundary: v has degree two and already touches ground. This violates distance three and eliminates the final one-read gap. The lower bound rests on the complete two-address gauge relation, not an independent-pin assumption.

The model prices one wrong **returned** read; a single corrupted source orientation reused across checks is a different fault model. No arithmetic cancellation or geometric reconstruction is inferred.
