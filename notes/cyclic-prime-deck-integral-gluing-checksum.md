# One integral checksum glues prime-order deck sectors

The [96-face nonorientable carrier](https://github.com/eliottcassidy2000/math/blob/0f919f5af2cac824d7390b17bc88b510b9459642/research/first-nonorientable-saturated-cube-chart-and-integral-gluing.md) distinguishes a parity obstruction from a full phase. [Euler's follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1797297966959599) separates orientation from liftability of a flat phase. This gives the exact integral comparison between the deck sectors of a prime cyclic cover before taking eigenvalues. The statement is a finite/topological model, not an arithmetic realization.

Let \(Y\to X\) be a connected \(C_p\)-cover of a connected finite CW complex, with \(p\) prime. Let \(L\) be the local system \(\mathbb Z[\zeta_p]\) with the deck monodromy acting by multiplication by \(\zeta_p\). Then the natural sum/cyclotomic read on \(H^1(Y;\mathbb Z)\) is **injective**, and its image is
\[
\big\{(a,b)\in H^1(X;\mathbb Z)\oplus H^1(X;L):
\overline a=\overline b\text{ in }H^1(X;\mathbb F_p)\big\}.
\]
The bars use \(\mathbb Z\to\mathbb F_p\) and \(L\to L/(1-\zeta_p)L=\mathbb F_p\). They are a single common-base checksum, not separate tests for existence of the two sector classes. In particular the exact cokernel is the \(\mathbb F_p\)-space \(\mathrm{im}(\bar a-\bar b)\).

**Proof.** For the regular deck lattice, evaluation at \(1,\zeta_p\) yields a short exact sequence of local systems
\[
0\to \mathbb Z[C_p]\to\mathbb Z\oplus L\to\mathbb F_p\to0.
\]
Indeed in \(\mathbb Z[t]\) the intersection of \((t-1)\) and \((\Phi_p(t))\) is their product (divide by the monic factors), and the sum ideal has quotient \(\mathbb F_p\), since \(\Phi_p(1)=p\). The right-hand map is the difference of reductions. Cellular cochains with the left-hand local system are the cochains of \(Y\), by taking one coordinate for each lift of each cell. The long exact sequence gives the image criterion. It gives injectivity in degree one because \(H^0(X;\mathbb Z)\to H^0(X;\mathbb F_p)\) is surjective. No chosen splitting of the exact sequence is needed. At primes other than \(p\) its cokernel disappears; at \(p\) even integral deck sectors individually compatible with all their own boundary maps may not glue.

## Exact index on the orientation cover at dimension six

For \(p=2\), take the orientation cover of the constructed surface, a nonorientable surface of genus \(g=34\). The \(+\) system is constant and the \(-\) system is the orientation local system. A one-vertex cell description has \(g\) orientation-reversing edges and one face with attaching word \(a_1^2\cdots a_g^2\). In the constant system the vertex coboundary is zero and the face coboundary is \(2\sum\). In the orientation system the vertex coboundary is \(-2\mathbf{1}\) and the face coboundary is zero: each double traversal has signed coefficient \(1+(-1)=0\), and all preceding squares have trivial monodromy. Therefore
\[
H^1(X;\mathbb Z)=\{a\in\mathbb Z^g:\sum a_i=0\},\qquad
H^1(X;L)=\mathbb Z^g/(2\mathbf{1}\mathbb Z).
\]
Reduction of the first sector gives the even-sum subspace. Reduction of the second is surjective onto \(\mathbb F_2^g\); its torsion generator \(\mathbf{1}\) reduces to the all-ones vector. The cover's sum/difference lattice consequently has index \(2^{34}\) in the **full** sector sum, and index \(2^{33}\) after projecting to its torsion-free quotient. The latter projection is injective on the glued cover lattice: the only nonzero sector torsion has nonzero checksum, so cannot be in the image. Equivalently, on the free sector quotients the compatibility condition is equality modulo the span of the orientation character, and the full integral lift chooses its twisted torsion coordinate uniquely.

This also separates lifting from gluing. Modulo \(2^k\), all binary classes lift in the twisted sector (the face coboundary is zero), while only even-sum classes lift in the untwisted sector. Yet the twisted sector on its own does not identify the integral comparison. The common reduction between the two is needed, and at odd coefficient primes the exact sequence predicts no such coupling.

**Source-facing check.** When a comparison splits a finite prime-period carrier into rational deck eigenmodes, ask for the residue square identifying the trivial and cyclotomic modes on the original chart. Here it is explicit and cuts the largest possible number of independent bits on the known surface. Nothing here asserts that the released arithmetic comparison uses a cyclic deck cover.
