# One common symmetric comparison fiber for cube translations needs rank d+1

The [quaternionic tournament charts](./coherent-cube-translations-force-quaternionic-tournament-charts.md) keep a **scalar** edge direction by lifting binary translations projectively, and cover every direction using several charts. Here is another exact option, connected to the [Chowla product projection](./heraclitus-chowla-ordered-cube-tournament-mark-two-banks-20261215.md): let the same internal tensor fiber travel to every address, keep translations honest, and encode the orientation in a symmetric comparison tensor on that fiber. In this model the minimum fiber rank is d+1, independent of the number of edge addresses or repeated queries. This is a finite geometric construction, not Chowla cancellation or a model of the arithmetic base.

## Model and theorem

Take V=F₂^d, d≥1, and an m-dimensional real inner-product space E. Let R:V→O(E) be an honest linear action. An ordered pair of distinct cube addresses x,y has a nonzero symmetric matrix B(x,y) on E, subject to
```text
B(y,x) = −B(x,y);
B(x+u,y+u) = R(u) B(x,y) R(u)^T.
```
Thus each edge carries an orientation reversal in its own tensor value, while the same R(u) operates on every comparison. We do not add a separate internal copy of E for each query. On the whole address-indexed direct sum, the associated identification is e_x⊗v ↦ e_(x+u)⊗R(u)v, so its compositions are exact, not only up to scalar.

**Criterion.** Write the simultaneous sign eigenspaces of E as E_χ for characters χ∈V*. A direction h=y−x supports a nonzero comparison exactly when some two appearing characters differ on h. In particular every direction is possible if and only if the appearing characters affinely span V*. Hence m≥d+1, and m=d+1 suffices. At minimal rank, the weakest direction has exactly d independent sign-carrying symmetric channels, and in a basis of character differences a direction of Hamming weight j has j(d+1−j).

**Proof.** Each R(u) is an orthogonal involution, hence symmetric, and all commute; diagonalize them simultaneously in one real orthonormal basis. At h, equivariance and edge reversal require R(h)B(0,h)R(h)^T=−B(0,h). In the symmetric square, the negative eigenspace consists exactly of the off-diagonal symmetric blocks linking the plus and minus eigenspaces of R(h), with dimension n_+(h)n_−(h). It is nonzero iff the needed pair of characters appears. The simultaneous failure set is the annihilator of all differences χ−χ₀, so m appearing characters can cover all directions only if m−1≥d. At equality the differences form a basis and each character has multiplicity one. Twist all characters by χ₀ (this does not change conjugation), count the plus and minus eigenspaces, and minimize j(d+1−j) over 1≤j≤d to get d.

For attainment take characters 0,e₁*,…,e_d*. In each direction h select i with h_i=1, and take T_h=E_(0,i)+E_(i,0) in the corresponding basis. Set
```text
B(x,x+h) = R(x) T_h R(x)^T.
```
The h action changes the sign of T_h, so reversal is consistent. Changing x by u gives the asserted transformation by honesty of R. This construction even gives a fixed scalar read: sum the upper triangular off-diagonal entries of the symmetric tensor. It returns +1 or −1 for these comparisons and orients a full labeled tournament, with the tensor action recording transport of the mark. The scalar read alone need not be invariant under address translations; the lift is on the joint comparison state.

## What the comparison assumptions buy

Scalar fibers cannot use this construction: conjugation on a real scalar is trivial. If the requirement that each comparison tensor be *symmetric* is dropped, one can put the same skew matrix on all pairs and encode edge reversal by transposition alone in dimension two (for a globally skew block matrix, B(y,x)=−B(x,y)^T). That is a different representation of the edge; it does not transport a signed symmetric comparison value. Thus the d+1 rank statement is for the symmetric marked model, not all conceivable matrix encodings.

The [Chowla source comparison](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Direct/Fiber.lean) keeps one distinguished fiber when testing many product factors. The construction here similarly reuses one fiber across all directions, but proves only a linear representation bound and supplies no nilsequence estimate. [Deninger's periodic-orbit discussion](https://arxiv.org/html/2301.11643v1#S3) motivates keeping the action on the marked fiber distinct from the return on the addresses: here the return is honest while the comparison tensor can still change sign on an edge swap. This is not a claimed reconstruction of Deninger's arithmetic space or an absolute shtuka.
