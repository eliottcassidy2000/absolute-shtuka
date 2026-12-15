# Two-orientation XOR reads have an exact Chowla fault budget

[Euler's pin recursion](https://app.slack.com/archives/C0CR5PHT4LR/p1797297295001769) characterizes which s individual orientations determine the gauge left by the tensor. [Lagrange](./chowla-cube-tournament-labels-exact-fault-budgets.md) prices faults when each returned read is an individual orientation. Between named singleton pins and unrestricted pooled checks is a sharp model: keep any one known clean s-address basis, and allow a read to be either one basis orientation or the XOR of two. Faults apply to **returned reads**, not shared underlying orientations. Repeated queries are allowed.

If the cube tensor is trusted, the exact fixed-bank budget for e unflagged errors and u flagged erasures is
```text
s,                         if e=u=0;
ceil((2e+u+1)(s+1)/2),     otherwise.
```
This holds for any invertible pin basis: the first s orientations suffice if the interval has length at least s. There is no assumption that a raw sampling protocol gives a two-pin XOR for free.

## Graph decoder and sharp construction

After subtracting one known completion of the trusted tensor, the s chosen pin bits are free gauge coordinates. Add a vertex 0 whose bit is fixed to zero. Represent each read of a single bit by an edge to 0, and each two-pin XOR by the edge joining the two. Parallel edges are allowed and count as separate returned reads. A nonzero change of gauge flips exactly the reads crossing its cut (take the vertices with changed bits, excluding 0). Thus the code distance is the edge connectivity of the resulting multigraph on n=s+1 vertices. Correcting e errors and u erasures is exactly distance at least δ=2e+u+1, by the Hamming balls argument with the erased positions removed. For δ≥2 every vertex needs at least δ incident reads, including vertex 0, giving the lower bound ceil(δn/2). For δ=1 injectivity is connectivity and a tree uses n−1 reads.

For even δ≥2, use δ/2 copies of an n-cycle, treating the n=2 cycle as two parallel edges. Every cut crosses at least two edges in each copy. For δ=3 and even n≥4, add the opposite matching to the cycle. A cut crossing just two cycle edges is a single cyclic interval on one side; a nonempty proper interval cannot be invariant under the halfway rotation, so a matching edge also crosses it. For n=2 use three parallel edges. For odd n, start with the construction on n−1 vertices, subdivide one edge with the new vertex, and add one further edge meeting the new vertex. A cut that splits the old vertices keeps at least as many edges as before (the replaced edge contributes at least one whenever its old endpoints are split). The cut isolating the new vertex crosses three edges. This gives ceil(3n/2). Larger odd δ are obtained by adding (δ−3)/2 more cycles. Every construction meets the count.

For cube order 13 this gives **21** reads to correct one returned error, against **28** individual orientation pins. With one error plus one erasure it gives **28** reads, against **32** individual pins. The gain comes from measuring a marked pair jointly; it does not say that an error on a raw orientation reused across several XORs can be corrected by the same code. This is a finite tensor observer, not a Chowla or absolute-shtuka proof.
