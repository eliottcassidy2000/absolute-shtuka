# Shared clipping moments miss mixed ranks, even at every cap

## Pinned symbol ledger

The reading edition was checked at [fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6), unchanged from the last published source pass. It is not the proof evidence here. In [original Project Zeros, M99878.lean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L34-L59), `w823686` gives the convolution step via intersections and left regularization, `w360990` identifies the mixed inner product with the integral of the pair coordinate product, and `w743507` / `w387374` give 1-Lipschitz clipping and its exact squared tail cost. [Lines 114–133](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L114-L133) identify `v311397` with `comp` of the scalar clamp (`w789865`, using `w664324` and `w900059`), then give the exact distance between two reparametrizations of a single filtration (`w559687`, forwarded to `w927665.w559687`). The finite calculation below is an independent consequence in the co-split model, not a Lean build or an identification of absolute shtukas.

## Sharp kernel

Let both weights have the same named nonnegative support a₁<⋯<aₘ, m≥2, and known marginals. In a common split basis the joint law is the table of normalized dimensions of the weight spaces; a rational probability table is realized by taking integer multiplicities after clearing denominators. Clipping is f_c(x)=min(c,x) on this support. The squared metric after clipping both filtrations, and the second moment of their clipped convolution, both reduce, after subtracting known marginal terms, to the mixed moment E[f_c(X)f_c(Y)]. Differences of symmetric joint tables with fixed marginals have zero row sums. Write r=m−1, d_i=a_{i+1}−a_i, and let H_ij be the difference of upper-tail masses P(X≥a_{i+1},Y≥a_{j+1}). Upper-tail differences are invertible coordinates on zero-marginal differences by taking adjacent finite differences in both variables.

Modulo constants, on interval [a_i,a_{i+1}] the cap has tail coordinates (d₁,…,d_{i−1},c−a_i,0,…,0). The shared-cap mixed difference is the quadratic form of H on this vector. Its vanishing for all c is equivalent to
`H_ii=0` for all i and `sum_{j<i} d_j H_ij=0` for i≥2.
Indeed the quadratic and linear coefficients force these, and the constant term is the preceding interval's terminal value, starting at zero. The off-diagonal equations concern disjoint sets of variables (one per lower row of H), so the invisible symmetric space has dimension (m−2)(m−3)/2, interpreted as zero at m=2 or 3. Any skew-symmetric difference is also invisible, regardless of cap. This is an exact linear kernel, not a count of different laws with a prescribed zero entry.

The first symmetric loss is m=4. On weights 0,1,2,3, put H₁₃=H₃₁=1 and H₂₃=H₃₂=−1, with other entries zero. Taking adjacent differences gives the joint table perturbation
```
 0  0  1 -1
 0  0 -2  2
 1 -2  2 -1
-1  2 -1  0
```
Add this to the integer all-twos table to obtain two distinct 32-dimensional rational split models with identical marginals and all shared-cap second moments. Independent caps (1,3) distinguish them: the unnormalized mixed difference is 1. In general the mixed difference of the moment at caps (a_i,a_j), (a_{i+1},a_j), (a_i,a_{j+1}), (a_{i+1},a_{j+1}), divided by d_i d_j, recovers the named upper-tail rank. Thus r² independent cross reads, with the boundary caps contributing known marginal terms, recover every entry; fewer fixed rational reads cannot recover all rational tables of unrestricted dimension, by rank and perturbation about a strictly positive table.

The *full* shared-cap convolution spectra are stronger. For c strictly between a_i and a_{i+1}, the atom a_j+c, j≤i, has weight equal to the combined (j, >i) and (>i, j) mass, provided c avoids finitely many collisions with fixed lower sums. Its rank can be read because the slope-one atom is distinct from the other slope-one atoms and from 2c. Subtract consecutive tail readings to recover every symmetrized off-diagonal entry and use the known sum of marginals for the diagonal. One generic cap per gap suffices, independent of the table. Swapping coordinates is still invisible. This separates “every cap” from “every coefficient of the rank law”; the lost dimension cannot be repaired merely by finer sampling of a shared cap's second moment.
