# Project 04: the joint trace height law in every dimension and with faults

The previously proved [range \(d\ge2r\) and cubic case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6a4fe7d29f73aec785ed4a3d8718697317aab1b/sources/project04-joint-trace-height-sharp-fixed-polar-marks.md) and [codimension-one construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c8f46b046338d26eeed3c0f3245e98af0abe129f/sources/project04-joint-trace-codimension-one-sharp-height-all-degrees.md) have elementary proofs. Here a short Grassmannian argument closes the **entire** range \(1\le r<d\), including \(d/2<r<d-1\). It uses a published equidistribution input. All heights below are the maximum absolute integer coefficient in the originally marked trace-dual basis.

**Theorem.** For \(s\) prescribed nonzero polar marks in characteristic zero, \(r\) independent integral trace rows recover all the maximal pole orders jointly with optimal worst-case coordinate height
\[
\Theta_{d,r}\!\left(s^{(d-r)/(rd)}\right).
\]
When \(r=d\), height 1 works.

## Dual short planes make the union bound sharp

Put \(k=d-r\), and choose a scale \(R\ge1\). We need rational \(k\)-planes \(K\) whose integral lattice and orthogonal integral lattice are both controlled in shape, not just in covolume. By [Horesh–Karasik, Theorem 1.1 and Theorem 3.4](https://arxiv.org/abs/2012.04508), there are \(\gg_{d,k} R^{kd}\) such planes with covolume at most \(R^k\) and with each of the two *normalized* shapes in fixed compact sets of positive measure and regular boundary. In rank one the shape space is a point. Orientations contribute a factor of at most two. The two saturated orthogonal lattices have the same covolume: their primitive Plücker vectors correspond under the integral orthogonal Hodge star.

On the normalized compact shape sets, largest successive minima are bounded. Thus every such \(K\) has \(k\) independent integer vectors of height \(O_d(R)\); every \(K^\perp\) has \(r\) independent integer vectors of height \(O_d(R^{k/r})\).

For each polar mark, enlarge its proper rational vanishing subspace to a rational hyperplane and choose a nonzero rational normal \(a\). The mark vetoes the test \(K^\perp\) only if \(a\in K\). A candidate \(K\) containing a given such \(a\) is spanned by \(a\) and \(k-1\) of its short integer vectors: choose short vectors whose classes span \(K/\mathbf Q a\). There are at most \(O_d(R^{d(k-1)})\) such tuples, independent of the size of \(a\). For \(k=1\) it says one normal vetoes one line. Hence \(s\) marks veto at most \(O_d(sR^{d(k-1)})\) of the candidates, and choosing \(R\) a sufficiently large multiple of \(s^{1/d}\) leaves a valid \(K\). The short rows in \(K^\perp\) have the claimed height. Dividing individual rows by their gcd keeps both rank and the read. The dimension saving comes from counting in the *normal* Grassmannian; pointwise grid bounds on the primal side can have a larger tail.

## Matching lower bound, using actual rational functions

For any \(r\) integral rows of height at most \(H\), compare their \(r\) dot products on all integer vectors of a positive box of side \(R= C_{d,r} H^{r/(d-r)}\). There are more box vectors than possible \(r\)-tuples of dot products, so two collide. Their difference is a nonzero short common normal. Assign the primitive normals through this radius as leading vectors at distinct ground linear poles, using simple partial fractions in the given coefficient extension. There are \(O_{d,r}(H^{rd/(d-r)})\) marks and every row bank of height \(H\) misses one. Padding by extra poles of the same direction realizes arbitrary larger \(s\). This proves sharpness without assuming the candidate rows have a prescribed basis or determinant.

## Sharp fault-height law for prescribed marks

Now let \(N\) be the number of report positions, permit \(t\) wrong whole traces and \(h\) erasures, and put \(r=N-2t-h\). For \(1\le r<d\), the same exponent \((d-r)/(rd)\) is sharp for joint pole-order certification with those faults. If \(r\ge d\), height \(O_{d,N}(1)\) suffices. If \(r\le0\), no finite-height fixed list of that length can guarantee recovery even for a single pole whose leading coefficient is unknown.

For the upper bound start from \(r\) good short rows in the theorem (or \(d\) coordinate rows when \(r\ge d\)). Expand their observations by the \(N\)-row integer Vandermonde bank with evaluation points \(0,\ldots,N-1\). For every pole its leading packed observation is a nonzero polynomial of degree at most \(r-1\) (at most \(d-1\) in the constant-height case), so at least \(2t+h+1\) positions attain the maximum. The \((t+1)\)-st largest exponent recovers it. The new coefficients are integer combinations with bounded multipliers depending only on the fault/report parameters and dimension.

For the lower bound assign the short-normal family above. For any \(N\) bounded rows, some mark is killed by its first \(r\) rows, so that mark attains the maximal exponent at most \(2t+h\) times. The two pole ledgers differ only in this direction's pole term: delete that simple pole, or keep it. Their trace transcripts disagree at most at those \(2t+h\) rows, and the adversary can erase \(h\) and split the rest into at most \(t\) wrong positions per input. Thus a fixed bank of that height cannot certify all ledgers on the prescribed family. This is the same distance obstruction as the [fixed probe code criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d32c7032271ca2c6c8c38d1593f47254db3f4ff6/sources/project04-denominator-trace-two-fixed-menu-budgets.md), now applied to the prescribed polar marks rather than to all possible vectors.

This controls the archimedean size of integral probe coefficients, not the size of certified functions, the trace-dual basis, or the global Frobenius descent. Neither the Grassmannian counting argument nor the Reed–Solomon wrapper treats spurious numerator factors created after probe selection.
