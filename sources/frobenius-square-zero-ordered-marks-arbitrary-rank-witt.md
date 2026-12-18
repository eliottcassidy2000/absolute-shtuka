# Marked square-zero Frobenius descent without maximal rank

The [maximal-rank repair](frobenius-char2-square-zero-many-marks.md) extends to all square-zero primary blocks. The new register is the symplectic quotient ker N / im N. Keep its marked Gram matrix only on the name combinations that actually land there.

Let N^2=0 be self-adjoint on a symplectic space over a perfect characteristic-two field. Put U=V/ker N and H=ker N/im N. The symmetric form S on U is B(x,Ny). It is nondegenerate. The alternating form on H is also nondegenerate. Write M:E→V for the ordered list of marks, with a fixed name space E. Define:
- Z:E→U, J=ker Z.
- Y_J:J→H, K=ker Y_J inside J.
- R:K→U, obtained from M|K via the inverse of N:U→im N.
- G=M*B, the whole marked alternating form on E.

The complete invariant is the unmarked type, the simultaneous O(S)-orbit of the named maps Z and R, the Sp(H)-orbit of the named map Y_J, and G. Retain J and K as actual subspaces of E. As before, the map orbits reduce to relation spaces and Gram matrices, adding the characteristic vector when the symmetric form requires it.

## Shear proof

Choose a hyperbolic splitting V=U*⊕H⊕U, with N(w,y,z)=(Sz,0,0). Write the marked coordinates as W,Y,Z. The orthogonal and symplectic actions on the two quotient registers lift independently. The centralizer also contains the shears

    (w,y,z) ↦ (w + L* y + Tz, y + Lz, z),

where L:U→H, (L* y)(z)=B_H(y,Lz), and T+T^t is the alternating form (z,z')↦B_H(Lz,Lz'). Such a T always exists by taking one triangular half. The formula preserves B and commutes with N. With L=0 it is the symmetric shear from the maximal-rank case.

After matching Z, Y_J and R by the quotient isometries, use a first L to match Y on all names: the difference vanishes on J and thus factors through Z. Now the residual W-difference on J vanishes on K and takes values in the annihilator of im Z, by comparing G on J×E. It therefore induces a map from im Y_J to (U/im Z)*. Nondegeneracy of B_H means this prescribed pairing can be realized by a second L, now zero on im Z; choose its values on a complement of im Z. This matches W on J without changing Y on E. Lastly the remaining W-difference factors through Z and is symmetric there by equality of G. A symmetric shear finishes. Conversely every listed datum is intrinsic and necessary.

## Finite-field model

On a Frobenius orbit compare all scalar and relation data after twisting. If they agree, realize Z and R over the eigenvalue field using the symplectic Gram-and-relations construction with the characteristic vector where needed. Independently realize Y_J there by the ordinary symplectic Gram-and-relations construction; extend it arbitrarily to E. This extension is harmless, since the first L can match any two such extensions over the closure. With those coordinates fixed the conditions W|_K=SR and M*B=G are linear in W and consistent over the closure by the shear argument, so are solvable over the finite field. Restrict scalars with the trace form. This is a local criterion and does not address integral transport between rational primes.

In particular, the middle quotient is not an extra Gram matrix on all names: the moving chart changes Y by LZ. Only the restriction to ker Z descends canonically. It is the next-quotient version of retaining a seam only when the preceding comparison cancels.
