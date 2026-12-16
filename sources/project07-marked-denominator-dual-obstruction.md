# Exact marked-place optimization after the affine Smith comparison

The [combined affine Smith form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1caae1629d717c9f768a0460da4f3d9e548a4dc8/sources/project07-combined-affine-frame-smith-spectrum.md) gives exponents a_i for an operator T from a finite free DVR lattice to its fraction-field target lattice. Express the source coefficients in the integral Smith basis. Let C be the map to a finite free marked module R^r, written in this same basis, and fix marks m. This covers fixing selected leading coefficients in the original frame: change coordinates in C along with the lattice.

For an integer bill h≥0, set b_i=max(0,−h−a_i). Then h is attainable exactly when
```
  m ∈ H_h = sum_i R · π^(b_i) C_i
```
where C_i is column i. Indeed π^h T(x) integral is exactly coordinatewise divisibility by π^(b_i), and the marked values of all such source points are precisely H_h. If m is not even in H at the unconstrained end (all b_i=0), the chart has no feasible marked polynomial at all.

There is an explicit obstruction in the original marked coordinates. Reduce the matrix with columns π^(b_i) C_i by Smith operations on the target. If its rank is q and its nonzero exponents are s_j≥0, a finite bill fails iff either (i) a null functional of these weighted columns is nonzero on m or (ii) a transformed coordinate of m is nonzero modulo π^(s_j). Equivalently one integral row λ and a prime-power depth t witness failure when λ on all weighted columns vanishes mod π^t but λ(m) does not. In case (i) take t larger than v(λ(m)). Conversely if m belongs to H_h every such congruence passes. Thus a *single named dual read at a suitable depth* certifies each proposed savings failure. Every accepted bill has an exact lift by solving the displayed linear system, and the same witness for bill h rules out all smaller bills by nesting.

The loss distribution on an affine fiber is exact too. Assume C(x)=m is solvable over R, the residue field has size Q, and give the fiber its normalized Haar measure (R complete). Write L for the source lattice, K=ker C, and L_h=diag(π^(b_i))L. If the bill is attainable, the points with bill ≤h form one coset of K∩L_h in the fiber. Their proportion is
```
  [L:L_h]^(−1) [C(L):H_h] = Q^(−sum_i b_i) [C(L):H_h].
```
Both indices are finite since L_h has finite index, and the equality follows by partitioning L/L_h into cosets of (K+L_h)/L_h and its quotient C(L)/H_h. This gives an exact conditional counting law, not just independent probabilities on the individual Smith directions. The marks can change both feasibility and density.

Tiny seam illustrating why the mark must be retained: take operator exponents (−3,−1,0) and fix x₁+x₂=1. A bill of zero forces x₁ and x₂ into πR, so the dual read of the mark modulo π vetoes it. Bill one is achieved by (0,1,0); its conditional probability is Q^−2 because the first coordinate is then required to lie in π²R while the second is determined by the mark. This result is an exact method to price any explicitly given finite local marked chart; no global shtuka realization is inferred.
