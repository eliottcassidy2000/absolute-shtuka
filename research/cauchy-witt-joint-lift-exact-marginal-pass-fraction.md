# Exact joint-lift acceptance after both marginal tests pass

[The named extension test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0cc0f244cfc3e110ae7ecc8b47eca24c767943f/research/weil-witt-joint-subgroup-quotient-lift-obstruction.md) says how to check one pair of maps and counts its lifts after it passes. For homocyclic boundaries it also gives an exact answer to a different question: **of the pairs that pass the two marginal tests separately, what fraction pass together?**

Consider a fixed finite abelian extension with H=(Z/p^a)^r and Q=(Z/p^b)^s. Put c=min(a,b), R=Z/p^c. The named extension coordinates give a matrix E:R^s→R^r, one column per lift of the named generators of Q. Set M=im E. Let A be the subgroup automorphisms that lift with *some* quotient map, and B the quotient automorphisms that lift with *some* subgroup map. Then both A and B have surjective homomorphisms to Aut(M). The jointly compatible pairs are their fiber product over this common group. Thus for uniform independent choices from A and B,

```
Pr(joint | each marginal) = 1/|Aut(M)|.
```

This is an exact finite count; each compatible pair still has p^(c r s) ambient lifts. A split extension E=0 gives compatibility probability one, whereas a maximal scalar-coupling rank k with M=(Z/p^c)^k gives 1/|GL_k(Z/p^c)|.

## Proof

Reduction of endpoint automorphisms modulo p^c is onto GL_r(R) and GL_s(R), since determinant invertibility is already decided mod p. Write their images as U,V. The joint test is UE=EV. Necessarily U preserves M and V preserves ker E. Such U acts on M by restriction, and such V acts on M through the isomorphism R^s/ker E≈M.

First, any automorphism of a quotient of a finite free R-module lifts to an invertible automorphism of the free module. For the quotient π:F→N, a free lift of fπ exists by choosing generator images. Modulo p its induced map on F/(pF+ker π) is already invertible. The residue image of ker π is the whole kernel of F/pF→N/pN: for any y with π(y)∈pN subtract p times a lift of π(y)/p. Thus the free lift can be adjusted on generators, by elements in ker π, to prescribe an invertible map on that residue kernel, while keeping fπ. The resulting map is invertible modulo p, hence over R. In particular the quotient action of the stabilizer of ker E is onto Aut(M).

Second, dualize the inclusion M⊂R^r as a finite abelian group via characters into Q/Z. Its dual is a quotient of a finite free R-module: the ambient free module identifies with its character dual, and every character of M extends to the ambient group (check on Smith coordinates, where characters of a cyclic subgroup extend to its cyclic container). The preceding quotient-lift argument applies to the dual map; dualizing again gives an automorphism of R^r extending the marked automorphism of M. Thus the restriction action of the stabilizer of M is onto Aut(M).

Consequently the marginal sets A,B are precisely the pullbacks of these two stabilizers, not smaller subsets: for either eligible boundary map, the other side can realize its induced automorphism of M. Equality of the two induced actions is equivalent to UE=EV, since E is onto M. Surjectivity makes both actions uniform and independent under independent uniform marginal choices. This yields the stated fiber product and fraction. The compatible-pair lift count is the known Hom(Q,H) count.

If E has nonzero Smith entries p^t, the corresponding M factors have order p^(c−t). For clarity the exact denominator for multiplicities m_j of length-j factors is
```
|Aut(M)| = p^[Σ_i (Σ_(j≥i)m_j)^2] · Π_j Π_(i=1..m_j) (1−p^(−i)).
```
The exponent counts all endomorphisms by the min of source and target length for each pair. A mod-p endomorphism in exponent order is block triangular, and invertible precisely when its equal-length diagonal blocks are invertible. Those free residue blocks give the product.

## Exact small replay

For p=2, a=b=r=s=2, take E=diag(1,2). Both marginal groups have 32 elements among 96 possible boundary matrices. There are 128 compatible ordered boundary pairs, so among pairs selected from the marginal groups the passing fraction is 1/8, agreeing with M=C_4×C_2. A direct replay needs only four entries per matrix:
```python
from itertools import product
G=[a for a in product(range(4),repeat=4) if (a[0]*a[3]-a[1]*a[2])%2]
def mul(A,B):
    return tuple(sum(A[2*i+k]*B[2*k+j] for k in range(2))%4
                 for i in range(2) for j in range(2))
E=(1,0,0,2)
X=[(A,B) for A in G for B in G if mul(A,E)==mul(E,B)]
assert (len(G),len({a for a,b in X}),len({b for a,b in X}),len(X))==(96,32,32,128)
```

## Crosswalk and limits

- [March Cayley-address monoid](https://github.com/eliottcassidy2000/math/commit/6c6b64fb5ed6f611e8ace53795fc2275590d025f): distinguish the object from the coordinate used to encode it. Here the matrix description depends on generators but the probability depends only on the invariant factor type of M.
- [August Smith partition](https://github.com/eliottcassidy2000/math/commit/da47b4211a1de67f1fcd86726f3f0c6352d4aeb2): graded torsion types can price a census without naming individual elements. Their role here is to count the common group after the two actions are shown to be onto.
- [Autumn endpoint stabilizers](https://github.com/eliottcassidy2000/math/commit/059aed6d2975d73d09433b389cd784a7d88166e2): retain the two endpoint stabilizers until the common read is compared, instead of multiplying marginal retention rates.
- [Affine-line torsion gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/affine-line-torsion-gluing/README.md): exact gluing needs a named common observable before one prices a successful pair. Here that observable is an automorphism of M, not a scalar or a pointwise choice of lift.

The homocyclic hypothesis is used on both sides; in heterogeneous exponent blocks the two actions need not be surjective onto the same unrestricted group. This is an ordinary finite local extension count, prior to any separate transport / Frobenius return check and not a cross-prime construction.
