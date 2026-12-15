# Fixed-column digit loss has a full Smith profile

This continues the [kernel toll for marked columns](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2107af093cf67180e5f43adbcec4a77a68068d4c/sources/riemann-marked-frobenius-column-repair-kernel-toll.md). The [Witt completion caller](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) does not assume the finite groups below. This is an exact algebraic comparison test.

Let R=W(F_(p^m)), with a finite marked semilinear group G acting on a finite free lattice L. Let K be its linear kernel, H its coefficient image, and R0=R^H. Use R0-linear coordinates for the stacked generator defect matrix
```
D : v -> ((g_i-1)v)_i .
```
Its kernel is the exact fixed lattice. Write the nonzero Smith factors of D over R0 as p^a_i, allowing a_i=0. Then:

- For every precision k, approximate fixed columns modulo p^k, modulo the exactly fixed reductions, form the R0-module direct sum of R0/(p^min(k,a_i)).
- If these columns are then reduced to b digits, 0<=b<=k, the remaining ambiguity relative to exact fixed reductions has invariant lengths max(0,b-max(0,k-a_i)).
- The positive a_i are exactly the elementary-divisor lengths of H^1(G,L). Thus the generator matrix directly computes the optimal repair for each fixed-column coordinate; the largest a_i is only the worst-case toll.

In a Smith basis for the source, approximate fixedness in a nonzero column is the condition p^a_i v_i=0 mod p^k, so v_i lies in p^max(0,k-a_i) times the residue ring. Exact fixes have zero in these columns. This proves both formulas, including at p=2. For the cohomology assertion, the connecting map from approximate columns sends v to the cocycle (gv-v)/p^k. Its image is H^1(G,L)[p^k], and its kernel is exactly the reductions of fixed columns, by the short exact sequence for multiplication by p^k. Take k at least the kernel toll; this identifies the full list of positive Smith lengths.

**The quotient disappears from the entire spectrum, not just its maximum.** For every i,
```
H^i(G,L) = H^i(K,L)^H,
R tensor_(R0) H^i(G,L) = H^i(K,L)
```
as modules, by restriction in the first line and coefficient descent in the second. The natural action on K-cohomology is semilinear and factors through H: conjugation by an element of K with its action on coefficients induces the identity in K-cohomology. The Hochschild–Serre spectral sequence collapses because higher cohomology of H vanishes on *every semilinear R-module*, including torsion. Here is the explicit reason: choose alpha in R of unramified trace one. On H-equivariant homogeneous cochains, insert a first variable x and sum over x with weight x(alpha). This operation commutes with the H-equivariance by reindexing, and the alternating deletion coboundary gives ds+sd=1 in positive degrees since the weights sum to one. The second line is finite étale module descent over the unramified coefficient extension. In particular the elementary-divisor lengths over R0 are precisely those over R for the linear kernel. Stacking equations over Z_p instead repeats each such elementary divisor [R0:Z_p] times, not [R:Z_p] times.

**Equal worst toll, different ambiguity.** Take K=C_(p²). In both lattices include the augmentation ideal I_(p²) of the regular representation. In A add the regular permutation lattice on C_p inflated along the quotient K->C_p; in B add R plus the inflated augmentation ideal I_p. Both have the same total rank and the same exact fixed rank. H^1 of I_(p²) is R/(p²) by applying invariants to the augmentation sequence: every fixed element of the regular lattice has augmentation divisible by p², and the induced regular lattice has zero H^1. For the inflated summands, H^1 is unchanged by inflation from C_p: the kernel acts trivially and has no nonzero homomorphism to the torsion-free lattice. Thus H^1(A)=R/(p²), while H^1(B)=R/(p²) plus R/(p). The worst toll is two digits in both, but the first-digit ambiguity differs by a factor of the residue field size. To have a nontrivial coefficient clock, take the direct product with any unramified coefficient subgroup acting on scalars only; the same profiles descend to R0.

This calculates error coordinates of local fixed-column repair. It identifies neither the actual global comparison group nor an absolute shtuka.
