# Exact Smith tube rises without degree padding

This closes the padding gap in the [named-jet Smith construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8b5ba2ae4a08403f0d775a7737199a9a8cdeab71/sources/project04-smith-tube-depth-sharp-closed-point-packing.md). It also gives a precise boundary for using the [one-polynomial clustered trie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbd774261d2ea942db2f90d49175b090d5dbfffc/sources/project04-clustered-rational-tubes-exact-trie-integer-program.md) to characterize matrix profiles. Here a rise is the valuation change of a determinantal divisor, not of an individual Smith exponent.

## Projective Hessenberg construction

Let O be a DVR with fraction field K and let D be the entry-degree limit. Given any nonzero polynomials P_j in K[T] of degree at most jD for j=1,...,r, there is a polynomial matrix of entry degree at most D whose leading principal determinants are these polynomials up to nonzero constants. Choose b in K avoiding the roots of all P_j. The polynomials
```
Q_j(X) = X^(jD) P_j(b + 1/X) / P_j(b)
```
are monic of exact degree jD. Apply the [Hessenberg division construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85c3778cf7019a04e87d382079c6ce98f0680b3c/sources/project04-sharp-smith-specialization-budget-hessenberg-realization.md) over K to the Q_j. Its degree bound is D. Undo the change of coordinate entrywise:
```
M_ij(T) = (T-b)^D H_ij(1/(T-b)).
```
The determinant on the leading j rows and columns is P_j(T)/P_j(b). This is a polynomial identity, including at T=b. In homogeneous coordinates the direction of padding is moved away from the affine measurement; no extra root has been inserted in any prescribed tube.

Clear all coefficient denominators by one scalar power of the uniformizer. Multiply row i and column i by uniformizer powers with exponent W i. Before the weighting, every nonzero minor has finite generic Gauss value and finite Gauss values on the finite list of tubes. Choose W greater than the maximum positive difference of the leading minor's value minus a competing minor's value, over all sizes and all those Gauss valuations, including the original one. The index increment in a competing minor is at least one. The leading minor is now strictly minimizing everywhere on the list. Thus each prescribed polynomial controls the *exact* normalized rise for its size, without spending any degree to pad it.

## Consequences and boundary

1. **Distinct separable residue addresses.** The earlier threshold criterion is also the exact-rise criterion: size j can realize the prescribed h_f,j simultaneously exactly when the sum of d_f ceil(h_f,j/t_f) is at most jD. Necessity is the old threshold bound. For sufficiency take the old factors F_f^(m−1)(F_f+π^s), now with no padding, and use the projective construction above simultaneously for all sizes.

2. **Clustered rational tubes.** If the scalar trie is feasible in every size bin jD, these witnesses give a single matrix with those exact rises. Moreover this test is necessary whenever there are m named tubes and the residue field has size q with m+1 ≤ q. For each size form an O-linear combination of the integral minors with residue coefficients treated as variables. At each of the m tube valuations and the original Gauss valuation, divide all terms by the common minimum power of π. Cancellation of the resulting minimum is a proper k-linear subspace of coefficient choices: at least one normalized minor has nonzero residue. At most q proper linear subspaces cannot cover a vector space over k (each has size at most q^(n−1) and they all contain zero). Choose a coefficient vector outside their union. Its scalar polynomial attains every minimum at once and has degree at most jD. The same reasoning works with finite unramified coefficient extensions for the tubes, viewing the cancellation kernels over k.

3. **Small residue fields.** For O=Z_2 take T=4X and T=2+4X, and the diagonal matrix diag(T,T−2). Its size-one exact rise is (1,1); its determinant rise is (3,3). A primitive degree-one scalar cannot give the first vector. A unit constant or root outside the shared residue gives zero on both; an integral even root is 0 or 2 modulo 4, giving a rise of at least two on its own tube. Thus the scalar trie is strictly stronger than exact matrix feasibility as a requirement at q=2. The matrix changes which minor supplies the minimum. This is not a padding failure.

**Sharpness for every residue-field size.** Take all q depth-(c+1) tubes centered at the q points π^c u, with u running over residue representatives and c≥1. The rank-two matrix diag(T,T−π^c) gives size-one rise exactly c on every tube. Each of its two linear factors has rise c+1 at one marked child and c elsewhere, and their raised children are different. A primitive linear scalar with rise c on all q tubes would need a root in the common depth-c disk but in none of its q rational children, which is impossible. Thus m=q already fails, at rank two and entry degree one, for every finite residue field. The condition m+1≤q cannot be relaxed uniformly.

For a compact fixture of the projective step take D=1, P_1=T, P_2=1, b=1. Over K the division step gives Q_1=X+1 and Q_2=X², with H rows (X+1,1), (−1,X−1). The reciprocal transform gives rows (T,T−1), (1−T,2−T), with leading determinants T and 1. The nonleading minors are suppressed by valuation weights, not by forcing an unnecessary polynomial root.

This concerns finite local Smith data. It does not supply a global comparison arrow or an absolute-shtuka construction.
