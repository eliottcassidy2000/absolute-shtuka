# Arbitrary marked tuples on maximal-rank square-zero pencils at 2

Extend [the one-mark characteristic-line classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da425b55d28b59b45ec0fa5049017f91870729a6/sources/frobenius-char2-square-zero-one-mark-characteristic-vector.md) and [the primitive multimark Witt jets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1107d81ba75fbd57ea20b77f48fb582bf8743da/sources/littlewood-frobenius-primitive-multimark-witt-jets.md). This treats an arbitrary ordered tuple of marks, with no independence hypothesis, on a characteristic-two primary block with N²=0 and W=im N=ker N. Both types of the symmetric primary form are allowed.

Let U=V/W, let S(bar x,bar y)=B(x,Ny), and let v:E→V be the linear map whose columns are the marks (E carries the named coefficient coordinates). Write z:E→U for its quotient and R=ker z. For r∈R, define u_R(r)=N^(−1)v(r) using the isomorphism N:U→W. Record:

1. The unmarked primary type and R.
2. The simultaneous O(S)-orbit of the maps z and u_R, keeping the coefficient space E and its subspace R named.
3. The full cross-pairing B(v_i,v_j).

These data are complete. In particular the second map is the return of a **relation among marks**, not another individual return height.

## Proof of the orbit test

Use V=U*⊕U, with v=(w,z), B given by evaluation cross-pairing, and N given by S in the upper-right block. Upon aligning z and u_R by an isometry of S on U and its inverse transpose on U*, the two maps w,w' agree on R. Their difference factors as L₀z for a uniquely prescribed L₀ on im z, with values in U*. The equality of cross-pairings is exactly L₀(a)(b)=L₀(b)(a) for a,b∈im z. Choose a basis extending a basis of im z. The prescribed columns of the bilinear matrix are symmetric on their overlap, so they extend to a symmetric L:U→U*. The shear (w,z)↦(w+Lz,z) is symplectic and commutes with N. Necessity follows because such a symplectic map preserves R and has the specified induced action on U and W.

The O(S)-orbit in item 2 has a scalar test. For alternating S, use all linear relations and the complete alternating Gram matrix of the vectors. Witt extension on their spanned subspace gives completeness. For nonalternating S include the characteristic vector c. At even dim U apply the same test to the augmented tuple under the nonsingular alternating form S+S(·,c)S(·,c). At odd dim U record each coefficient along c and use the alternating test for projections onto c^⊥. These are the canonical reductions from the one-mark note.

## Local Frobenius descent

Given Frobenius-compatible data, choose a basis of R over the eigenvalue’s finite field. Realize the tuple in item 2 over that field: for the alternating reductions, realize its abstract span with the prescribed alternating Gram matrix by embedding its symplectic summands and radical into a symplectic frame. The dimensions required agree with those over the closure. In the even nonalternating case send its named c to the model’s c by a symplectic isometry; in the odd case reinsert its given c coefficients. Once z and u_R are realized, the constraints w(r)=S(u_R(r),−) and B(v_i,v_j) prescribed are linear in w. They have a solution over the algebraic closure by the orbit test, hence over the finite field by elimination. Take the trace pairing after restriction of scalars over each eigenvalue orbit to descend to the base field.

## Why named linear combinations matter

Let U be four-dimensional with alternating S, with independent isotropic vectors e₁,e₂ pairing to zero. In two conjugate primary blocks use v₁=(0,e₁) in both, and v₂=(S(e₁,−),0) on one versus (S(e₂,−),0) on the other. The individual heights, pairings B(v_i,v_j), and one-shot pairings B(v_i,Nv_j) all agree. But Nv₁=v₂ on one side and not the other. The relation map notices exactly this difference because u_R records the second mark after applying the inverse of N:U→W. The source gluing and integral Witt lift remain separate.
