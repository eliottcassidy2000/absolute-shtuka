# Project 11: exact integral Ferrers losses under a homogeneous guard

This combines [the guarded lossless grid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8def86a17786bb3fbf15b5f288728ed274b73eec/sources/project11-guarded-lossless-ferrers-grid.md) and [the unguarded unit-grid Smith formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/307a746fb989dd56582da3ef2872fdaaaace5291/sources/project11-marked-unit-ferrers-exact-evaluation-loss.md). It applies below the lossless first-digit threshold and keeps the graph guard, for every homogeneous integral guard Φ in two variables. It is an independent Project 11 interpolation step, not the source's auxiliary Witt polynomial.

Let I be a finite Ferrers downset such that for (i,j)∈I and 0≤k≤j also (i+j−k,k)∈I. In particular the total degree triangle satisfies this. For p put
```
C_p = {u ∈ F_p^× : Φ(1,u) ≠ 0 mod p}, c_p=|C_p|.
L_p(d,c) = Σ_{h≥0} floor(d/(c p^h)).
```
Suppose c_p>0. The exact elementary divisor valuations for explicitly named legal nodes, and the irreducible losses even with *all* legal p-adic nodes, are
```
L_p(i,p−1) + L_p(j,c_p),   (i,j)∈I.
```
There is one common named integer grid for any finite such prime bank, at all precisions. When c_p=0 there are no legal unit nodes at that prime. Separate external conditions such as p∤D remain separate.

## Diagonalizing with the slope while preserving integral polynomial degree

Use u=y/x. The coordinate x is a unit by the condition already imposed in Project 11. Homogeneity gives Φ(x,y)=x^degΦ Φ(1,u), so legal nodes become the Cartesian product of all unit x with the allowed slope classes C_p. Storing u rather than y is the essential move. A usual independent y-grid cannot represent the same condition on a non-rectangular allowed set in (x,y).

Order the positive integers in the permitted residue classes at each axis. For a set of c allowed residues modulo p, the sequence is periodic in each modulus p^h, with each permitted higher residue once per block of c p^(h−1) sites. A degree-index d Newton column therefore has universal valuation at least L_p(d,c), with equality at its own node. For finitely many primes mark the x nodes by CRT, and independently mark the slope nodes u, retaining enough modulus digits to distinguish all named nodes. On all higher digits the valuation of every marked diagonal is unchanged and the universal column bounds still apply. The physical graph points are the named integers
```
(x_a, y_ab, Φ(x_a,y_ab)),   y_ab=x_a u_b,   (a,b)∈I.
```
If each axis's CRT modulus is bounded by M_X,M_U, the resulting first and second coordinates are at most M_X and M_X M_U. On every guarded leg these same integer addresses meet the unit constraints, with no address replacement by precision.

The interpolating basis is not the naive substitution of monomials in x,u. It is the homogeneous product
```
N_ij(X,Y) = ∏_{a<i}(X−x_a) · ∏_{b<j}(Y−u_b X).
```
Its leading monomial is X^i Y^j. Terms with lower y-degree k have x-degree ≤i+j−k, so the assumed closure of I keeps the entire expansion in I. Lexicographic comparison first in y-degree then in x-degree proves an integral unitriangular transition. At a legal node the second product is x^j times a Newton product in u. The unit x^j has no valuation cost. Dividing by the named column valuations gives a lower-triangular invertible evaluation matrix in any linear extension of the Ferrers order. Every additional legal node is still divisible by the same factors, so no bank of extra points can improve the loss. At precision p^n the unread cardinality is p raised to the sum of min(n, loss) over the named columns, with the same per-column Newton coordinates.

For a concrete hostile small prime, Φ=X−Y at p=3 forces the single slope class 2. For total degree ≤4 the valuations are 0,1,2,3,4,5 with multiplicities 2,4,5,1,2,1. In particular the top slope column loses five digits, not the two of the unguarded unit comparison. The stated loss is sharp without increasing the Witt degree or assuming an auxiliary-polynomial height theorem.

This is the marked-gluing distinction: reading two marginal unit sets is not reading the allowed graph. Here a homogeneous change of basis restores an explicit product of guarded coordinates without leaving the integral polynomial support.

## Weighted homogeneous chart

The identical comparison works when Φ is homogeneous for weights (1,k), k a positive integer. Set u=Y/X^k; then Φ(X,Y)=X^m φ(u), with m the weighted degree, so the exact same allowed slopes and valuation formula apply. Replace each linear slope factor by Y−u_b X^k. The precise support condition is now that (i,j) imply (i+k(j−l),l) for 0≤l≤j; in particular each weighted-degree truncation i+kj≤D satisfies it. The common graph coordinates are y_ab=x_a^k u_b, with integer height at most M_X^k M_U on y. For example the parabola guard Φ=Y−X^2 at p=3 is genuinely nonhomogeneous in ordinary degree; it becomes a one-slope obstruction in the (1,2) chart with the stated losses. The ordinary-degree support bound is not invariant under this shear, which is precisely why the marked weighting matters.
