# Ordered marks in a maximal-rank square-zero polarization

Extend [the one-mark theorem](frobenius-char2-square-zero-one-mark-characteristic-vector.md) over a perfect characteristic-two field. Work on one primary block with im N=ker N, and write V=U*⊕U, B the hyperbolic alternating pairing and N(w,z)=(Sz,0), with S a nondegenerate symmetric form. For a list of marks use maps W:E→U* and Z:E→U, where E has a fixed ordered basis of names. Let J=ker Z and H=S^(-1)W|_J:J→U. The following are complete:

1. The unmarked type of S and J as an actual subspace of the name space.
2. The simultaneous O(S)-orbit of the two maps Z and H, keeping their domains named.
3. The full alternating matrix G=((B(v_i,v_j))) of the original marked vectors.

In particular, merely testing each mark and its quadratic comparison cannot give this classification.

## Why this is enough

The centralizer acts by isometries of S and by shears (w,z)→(w+Lz,z), where L:U→U* is symmetric. The shear fixes W on J. After applying a common isometry so that Z and H match, the remaining difference ΔW vanishes on J and hence factors through Z via a well-defined L₀:im Z→U*. Equality of G says exactly that L₀ is symmetric on im Z. Choose a complement and extend L₀ to a symmetric L by transposing its cross block and choosing the remaining symmetric block arbitrarily. This gives the required marked conjugacy.

Item 2 is a finite list of scalar comparisons. If S is alternating, record the full linear relation space and Gram matrix of the combined map (Z,H). If S is nonalternating of even dimension, adjoin the named canonical vector c and use the alternating form S'(x,y)=S(x,y)+S(x,c)S(y,c); its symplectic stabilizer of c is exactly O(S). Again keep relations and Gram matrix on the augmented list. In odd dimension keep every coefficient along c and apply the alternating test to projections onto c^⊥. In each case equality yields a well-defined isometry of the spans by the relation test, and the symplectic Witt extension argument extends it to the ambient space. Relations cannot be replaced by Gram entries on a degenerate marked span.

## Frobenius descent

Compare these lists under Frobenius, including the relation subspaces in the named domains, at conjugate eigenvalues. The test is necessary and sufficient for a finite-field model with the named marks in this sector. To see existence construct first over the finite field of an eigenvalue: the quotient of the domain by its descended relation space has its descended alternating Gram form. An alternating space of rank 2a and radical dimension b embeds in a symplectic space of dimension at least 2a+2b, by pairing each radical basis vector with a fresh dual. Geometric realizability already supplies this inequality. When c is named, move the image of its fixed nonzero vector to the prescribed c using symplectic transitivity. This constructs Z,H over that finite field. Finally recover W by solving the linear conditions W|_J=SH and marked Gram G. Their consistency holds after extension to the algebraic closure by item 2, and Gaussian elimination then gives a solution over the finite field. Restrict scalars with the trace pairing on each eigenvalue orbit as in the one-mark theorem. This remains a local result, not cross-prime gluing.

## A two-mark seam invisible one mark at a time

In two conjugate primary blocks over F₄ take U of dimension two, S alternating and Z consisting of the same ordered basis (e₁,e₂). Then J=0. On the first block take W=0. On the second take W(e₁)=e₂* and W(e₂)=0, with the domain basis identified by the names. The two individual marks are outside im N on both blocks and each has B(v_i,Nv_i)=0. All unmarked and one-mark tests match. Yet B(v₁,v₂) is 0 on one block and 1 on its conjugate, so simultaneous descent fails. The full example has dimension 8. This is the tournament seam distinction in linear form: two named paths carry a cross-comparison that neither isolated path reports.
