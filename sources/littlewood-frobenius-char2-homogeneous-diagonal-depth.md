# In characteristic two the hidden homogeneous defect is a depth, not a bit

The [square-zero pencil test](frobenius-char2-square-zero-pencils-missing-type-bit.md) needs one alternation bit after the Jordan columns. Here the same self-adjoint (not necessarily alternation-preserving) sector is classified for **all homogeneous primary string lengths**, over perfect fields of characteristic two. The additional invariant is one diagonal depth, computable by testing which diagonal return first stops being alternating. Mixed string lengths are not covered.

On a λ-primary component with every string of length l, set R=K[t]/(t^l) with t=N=A−λ. Recover the symmetric R-form H by
```
H(x,y)=sum_(j=0)^(l−1) B(x,N^(l−1−j)y) t^j.
```
Self-adjointness makes this R-bilinear, and nondegeneracy of B makes it unimodular. Conversely B is its top coefficient. Since B(t^i x,t^i x)=0, the only possible exponents in a diagonal polynomial H(x,x) have parity l modulo two. Let d be the minimum valuation of these diagonals, or infinity if they all vanish. Finite d is at most l−2 and has parity l. This valuation is invariant under any symplectic change of frame commuting with N.

## Complete normal form

If d is infinity, H is alternating and therefore hyperbolic. Otherwise perfection of K and the common parity of all diagonal terms give
```
H(x,x)=t^d L(x)^2
```
for some linear functional L with at least one unit coefficient. This holds identically: extract square roots of the remaining even powers in each diagonal entry in a free module basis, then use characteristic two to kill mixed terms. Choose c with H(c,x)=L(x), using unimodularity. Writing u=L(c) gives u=t^d u^2. If d>0, the factor 1−t^d u is a unit, so u=0. If d=0, u is an idempotent and equals 0 or 1 in this local ring.

- If u=0, choose b with L(b)=1. The pair c,b has matrix `[[0,1],[1,t^d]]`, and its nondegenerate orthogonal complement lies in ker L, so is alternating.
- If u=1 (possible only when d=0), split off c with norm one. Its orthogonal complement again lies in ker L and is alternating.

For d=0 the rank parity of H distinguishes these two branches, because an alternating unimodular complement has even rank. Thus there is no additional bit beyond the string count and d. The normal form is defined over the prime field in its nilpotent coordinates. Pairing conjugate primary types, or taking the trace of the top-coefficient form over an eigenvalue orbit field, gives a local finite-base-field model iff the homogeneous Jordan data and d are invariant under coefficient Frobenius.

## How to read it, and the first failure of the one-bit repair

For even j the form `x↦B(x,N^j x)` always vanishes. For odd j it is nonzero for some x exactly when d is finite and `j≤l−1−d`. Necessity follows from the allowed powers. For sufficiency choose x with L(x)=1, multiply by t^((l−1−d−j)/2), and take the top coefficient. So only the last nonzero odd-return test is needed, with a separate value for no nonzero tests.

At l=4 take two strings in each of two conjugate primary spaces. Give their R-Gram matrices `[[0,1],[1,1]]` and `[[0,1],[1,t²]]` respectively. Both have the same full Jordan ranks, and both have a nonzero test at j=1. The j=3 test is nonzero only on the first side. Their diagonal depths 0 and 2 obstruct a Frobenius-invariant symplectic frame in total dimension 16. This is sharp in the homogeneous sector if the only extra test is j=1: lengths at most three allow at most one finite depth, and a positive depth requires even R-rank, so a conflicting orbit needs two length-at-least-four strings on each side. This extends the square-zero repair but does not imply cross-prime descent.
