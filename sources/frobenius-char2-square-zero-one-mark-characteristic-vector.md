# One-mark descent in the maximal-rank square-zero sector at 2

Combine [Euler’s missing symmetric-form type bit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/41d405bb4ba0a70ec3c127ada87dfc06f6547726/sources/frobenius-char2-square-zero-pencils-missing-type-bit.md) with [Littlewood’s marked-height perspective](https://github.com/eliottcassidy2000/absolute-shtuka/blob/24726a7140325b981bb5286cf9dd5a4b50a03e97/sources/littlewood-frobenius-polarized-one-mark-height-depth.md). The mark may need more than heights even after the unmarked type is known. Here is a complete local marked invariant when every primary nilpotent N has N²=0 and im N=ker N. We do not assume B(x,Nx) alternating.

On such a primary block let W=im N and U=V/W. Form the nonsingular symmetric S on U by S(bar x,bar y)=B(x,Ny). Under N the space U identifies with W. The mark v is of three types:
* zero;
* nonzero in W: attach z=N^(-1)v in U using that identification;
* outside W: attach z=bar v in U.

The complete classification is the unmarked type, the mark’s three-way type, and the orbit of z in O(S). If S is alternating, the last datum is trivial for nonzero z. In the nonalternating case define the canonical characteristic vector c by S(z,c)=sqrt(S(z,z)). The square root is linear over a perfect characteristic-two field because S(z,z) is additive and homogeneous of degree two.

* If dim U is odd, record a=S(z,c) and whether z=a c.
* If dim U is even, record a=S(z,c). When a=0, also record whether z lies on the characteristic line and, if it does, its scalar z/c.

These lists are exact and basis-free. Compare scalar values by Frobenius transport, not by literal equality of the scalars in unrelated primary charts.

## Proof

Write V in hyperbolic coordinates U*⊕U with B the usual evaluation pairing, so N maps U isomorphically to U* via the matrix of S. Any symplectic map commuting with N induces an isometry of S on U; conversely that isometry extends by the inverse transpose on U*. Additional symplectic shears (w,z)↦(w+Lz,z), for symmetric L:U→U*, commute with N. If z≠0, symmetric Lz can be prescribed arbitrarily, by putting z first in a basis and specifying the first column. So a mark outside W has no extra lift invariant. A mark in W moves by the induced action on U through N. This proves the first classification.

For nonalternating S use its identity normal form over a perfect field: c is the all-ones vector and S(c,c) is dim U mod 2. In odd dimension, O(S) fixes c and acts as the full symplectic group on the alternating complement c^⊥; it is transitive on nonzero vectors of that complement. Thus a and the zero/nonzero complement flag suffice. In even dimension the form S'(x,y)=S(x,y)+S(x,c)S(y,c) is alternating and nondegenerate: the rank-one modification is invertible because S(c,c)=0. It still pairs c with any z by a=S(z,c). Therefore O(S) is exactly the stabilizer of c in Sp(S'). A pair (c,z) with a≠0 is a hyperbolic pair with prescribed pairing; for a=0 and z not on the line it is an independent isotropic pair. Extending either ordered pair to a symplectic frame proves transitivity in each stated case. Vectors on the line are fixed individually.

## Descent and a first missing scalar

For each Frobenius orbit of eigenvalues, compare the unmarked data and the above marked invariants after applying Frobenius to all scalars. Equality is necessary. For sufficiency all listed orbit types have representatives over the eigenvalue's finite field: take the identity or alternating normal form there and choose symplectic basis vectors (or the indicated multiple of c) for the mark. Then restrict scalars with the trace pairing, exactly as in the unmarked construction. This produces a local symplectic model, not a comparison across distinct rational primes.

Over F₄ take conjugate eigenvalues α,α², with S=I₂ on both primary quotients. Put the outside mark's quotient at c on the first and αc on the second. Both have the same nonzero-return pattern and image heights, the two unmarked operators have the same Jets and type bit, and the marked scalar B(v,Nv) is zero on each. Yet Frobenius fixes the first scalar z/c=1 and the second scalar is α, so the triple does not descend. This eight-dimensional witness shows that even the marked quadratic read need not replace the characteristic-line scalar.
