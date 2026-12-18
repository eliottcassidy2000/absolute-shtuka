# Several primitive marks require symplectic Witt jets

The [one-mark result](littlewood-frobenius-polarized-one-mark-height-depth.md) needs image heights. With two or more marks, even all the individual height sequences can agree and still miss Frobenius descent. In the homogeneous-string sector with a primitive marked tuple, the exact replacement is a polynomial-valued Gram matrix. Here primitive means that the marked columns remain linearly independent after reducing each primary component modulo the nilpotent parameter. This restriction matters; no claim is made for arbitrary nonprimitive tuples or mixed string lengths.

On the λ-primary component suppose all half-carrier strings have length l. In the polarized normal form it is a free module over R=K[t]/t^l, t=A−λ, with perfect alternating R-form Ω. Its given K-form B is the coefficient of t^(l−1) of Ω. The extra Frobenius register is
```
G_ab(t) = Ω(v_a,v_b)
        = sum_(j=0)^(l−1) B(v_a, (A−λ)^(l−1−j) v_b) t^j .
```
Given the unmarked type, the primitive marked pencil descends in a symplectic frame iff these entire matrices transform by coefficient Frobenius along the primary orbits.

## Truncated-ring Witt extension

Two primitive ordered tuples with the same Gram matrix are related by an R-symplectic automorphism. At residue level this is the [field Witt extension lemma](https://arxiv.org/abs/1811.12219) on their independent span, even if its restricted form is degenerate. Now assume tuples agree modulo t^h, h≥1, and let δ_i be the difference in degree h. Equality of the Gram matrices gives
```
Ω̄(δ_i, v̄_j) + Ω̄(v̄_i, δ_j) = 0.
```
The prescribed linear map v̄_i↦δ_i extends to a symplectic Lie-algebra element L: the prescribed columns of the form Ω̄(x,Ly) are symmetric wherever they overlap, so fill out any symmetric matrix on the complement. Lift the correction I+t^h L to an exact symplectic product of upper and lower symmetric shears and a diagonal block `diag(D,D^(−transpose))`. In the first affected degree the three factors add their Lie-algebra blocks. This lifts without division by two, and iterating proves the extension in every characteristic.

For actual descent, on an eigenvalue orbit of degree e a Frobenius-compatible Gram matrix has coefficients in F_(q^e). Construct the tuple over F_(q^e)[t]/t^l: split off each unit Gram pivot pair using alternating elimination, leaving a residual matrix with zero residue. If the symplectic rank left is n, the residual tuple size is at most n, since it is independent and isotropic on reduction. Put the residual vectors on distinct e_i and add f_j coefficients from one triangular half of the residual Gram matrix. This supplies exactly the missing pairings, with primitive vectors and the prescribed ordering after undoing the pivot operations. Take the field trace of the top coefficient pairing to obtain the finite-base-field model for the whole orbit, then sum over orbits. The extension theorem identifies its base change with the original marked tuple. This proves existence of a local finite-field frame, not a fixed-frame or cross-prime gluing result.

## Sharp jet cutoff

Suppose the unmarked type and the first k coefficients of each pair Gram polynomial have been checked. The smallest possible polarized ambient dimension of a hidden failure in this sector is **2(k+1)**: a missing coefficient requires l≥k+1, and there is at least one pair of length-l strings. Attain it with one eigenvalue already in F_q, put l=k+1, and use the two primitive marks e and (1+θ t^k)f for k≥1, where θ lies in F_(q²) outside F_q. For k=0 use θf. Their individual height sequences are exactly those of e,f and all checked jets are rational, but the next cross-pairing coefficient is not. Unlike the one-mark case, there is no need for a conjugate pair of eigenvalues: coefficient Frobenius can already change the mark pairing inside a single rational primary component.
