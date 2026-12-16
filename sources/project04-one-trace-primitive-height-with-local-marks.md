# A low-height integral trace in one fixed global and local frame

In the [denominator trace chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d32c7032271ca2c6c8c38d1593f47254db3f4ff6/sources/project04-denominator-trace-two-fixed-menu-budgets.md) assume the ground field has characteristic zero. There are \(s\ge1\) distinct ground pole factors and the marked coefficient basis has \(d\ge2\) members. A weight is written as an integer row in the fixed trace-dual basis; its size below means the maximum absolute **coordinate**, not the intrinsic height of the basis or of the denominator.

**Claim.** There is one primitive integer row of size \(O_d(s^{(d-1)/d})\) whose trace sees all maximal exponents. This exponent is best possible uniformly, even for constant polar vectors. Moreover, if a finite bank of independent prime-power conditions specifies a primitive local projective line at each modulus, and their product is \(M\), then one can satisfy all these local marks in the same row with size \(O_d(Ms^{(d-1)/d})\). The last bound is an upper bound; no sharp dependence on \(M\) is asserted.

The exponent without local constraints is the integer-hyperplane covering exponent of [Bárány, Harcos, Pach and Tardos, as stated in §1.2 of Balko–Cibulka–Valtr](https://arxiv.org/abs/1703.04767). The proof below uses a direct count that also works on the marked affine coset, and the lower bound is realized by actual divisorial polar data.

## Count without changing the local frame

At each factor, the bad **rational** coordinate rows form a proper \(\mathbf Q\)-linear subspace: the residue equation is linear and at least one standard basis row survives. Enlarge that subspace to one rational hyperplane with primitive integral normal \(v\), and deduplicate repeated hyperplanes. For local marks choose a unit-primitive representative at each prime power and use CRT to write the simultaneous congruences as \(w=a+Mz\), with \(a\) chosen in \([0,M-1]^d\). Use \(M=1,a=0\) when there are no local constraints. In \(z\)-coordinates each excluded hyperplane is affine, with the same normal \(v\). If distinct original hyperplanes had proportional normals they were equal, so the list of normals is distinct up to sign.

The number of points of an affine hyperplane of primitive normal \(v\) in the integer cube \([-B,B]^d\) is
\[
O_d\!\left(B^{d-1}/\|v\|_2+B^{d-2}\right),\qquad B\ge1.
\]
Indeed, translate by an actual lattice point in the cube. If the differences have rank at most \(d-2\), choose that many ordinary coordinate projections injective on their span. This gives the second bound. Otherwise there are \(d-1\) independent lattice difference vectors of length \(O_d(B)\). The lattice \(v^\perp\cap\mathbf Z^d\) has covolume \(\|v\|_2\): extend by a lattice vector with \(v\)-pairing 1 and compute the height of the resulting unit-volume parallelepiped. The independent short vectors span a sublattice with covering radius \(O_d(B)\); the full lattice has covering radius no bigger. Place disjoint Voronoi cells of volume \(\|v\|_2\) at the points under count. They fit in a \((d-1)\)-ball of radius \(O_d(B)\), giving the first bound. No coordinate change of the probe row was used.

For \(s\) distinct primitive normals, \(\sum\|v\|_2^{-1}\ll_d s^{(d-1)/d}\) by ordering integer points by norm. Thus all the bad affine hyperplanes together contain \(O_d(B^{d-1}s^{(d-1)/d}+sB^{d-2})\) integer grid points. Choose \(B\) a sufficiently large dimension-dependent multiple of \(s^{(d-1)/d}\). Both terms are then a strict fraction of the full cube (use \(s/B^2=O_d(1)\) for \(d\ge2\), and increase the constant). This produces a good integer \(w=a+Mz\) with the stated size. Divide by the gcd of the coordinates: it is a unit at every marked prime because the local representative was primitive there. The projective local lines and good trace property therefore persist.

## A matching obstruction by actual poles, without local constraints

For any integral \(w\) of size at most \(H\), pick \(L\) of order \(H^{1/(d-1)}\) with \((L+1)^d>dHL+1\). The dot products of \(w\) with all vectors in \([0,L]^d\) are integers in an interval of length at most \(dHL\). Two coincide. Their difference gives a nonzero integral normal of size at most \(L\) killing \(w\).

There are only \(O_d(L^d)=O_d(H^{d/(d-1)})\) such normals. Assign their primitive representatives as constant leading polar vectors at distinct linear ground factors, and set \(g=\sum_f u_f/f\) in the given coefficient extension. This gives a legitimate polar ledger on at most that many actual factors where every row of size \(H\) fails. Add duplicate-direction poles to reach any prescribed larger \(s\). Taking \(H\) a small dimension-dependent multiple of \(s^{(d-1)/d}\) proves optimality of the exponent.

For degree three this gives coefficient size of order \(s^{2/3}\), rather than the \(s^2\) scale of the shortest moment-curve menu. A full bounded-height integer box generally tests far more rows than the optimal cardinality menu. Height and number of tested rows are separate resources. Neither result bounds the original arithmetic witness height, the trace-dual basis height, or a Frobenius descent.
