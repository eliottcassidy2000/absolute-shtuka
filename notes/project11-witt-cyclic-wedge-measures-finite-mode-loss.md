# The cyclic wedge measures finite Witt comparison loss

[Hadamard's marked multiplier computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f67548b716b8f8b064ddce4a3d88ba06b0cf90fb/notes/project11-witt-marked-multiplication-exact-projection-and-stable-kernel.md) compares finite normalized maps at one prime. The [four-flag marked wedge](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7525e8d80e18198ce06acf1be34a0cfb95ed8003/sources/project11-four-flag-single-prime-repair-density-and-wedge.md) detects a different, global ideal-class obstruction. The local calculation below gives an exact dictionary between the first comparison count and a cyclic determinant. It assumes the multiplier and stride are marked in one common unramified chart; it does not assert there is such a chart for the released arithmetic data.

Let O=W(F_(p^f)), σ be Frobenius, and let θ∈O generate its fraction field over Q_p. Put v_j=v_p(σ^jθ−θ) for 1≤j<f. For any v∈O\{0}, choose an integral Z_p-basis and form the determinant Δ(v,θ) of the columns v,θv,…,θ^(f−1)v. Then
```
v_p(Δ(v,θ)) = f v_p(v) + (f/2) Σ_(j=1)^(f−1) v_j.
```
Apply all f embeddings to the columns. Their matrix is a diagonal matrix with entries σ^i(v) times the Vandermonde matrix on σ^iθ. The matrix taking an integral basis to its embeddings has unit determinant: the trace pairing is nondegenerate modulo p over the separable residue field, so its discriminant is a p-adic unit. The Vandermonde valuation is Σ_(i<j) v_p(σ^iθ−σ^jθ); count ordered pairs and use valuation preservation to obtain f/2 times the sum. Choosing v a unit minimizes the cyclic-wedge valuation. The statement is independent of the integral basis.

For stride s write g=gcd(f,s). At every depth at least max_j v_j, Hadamard's formula gives the size of the normalized kernel as p^(g Σ_j v_j). Hence
```
 log_p |finite normalized comparisons| = (2g/f) min_v v_p(Δ(v,θ)).
```
When g=f/2 these exponents are literally equal. For θ=1+2t over W(F_16) and stride two, the wedge valuation is 0+1+2+3=6 (the binomial change from powers of t is triangular), and 2^6=64 normalized comparisons at finite depth, all disappearing at the prior level. The risk here is discarding the wedge before measuring its integral defect, not failure of the local normalized automorphisms to be counted. This local defect does not detect the four-flag global obstruction: all completed lattices might still have a unit comparison.

## A concrete next problem for several multiplier marks

For θ_i, Hadamard's count uses min_i v_p(σ^jθ_i−θ_i) at each j. If the θ_i jointly generate the extension, can a single Z_p-linear combination attain all these minima? After dividing each conjugate difference by its common minimal valuation, a failure at j is a proper F_p-linear subspace of the coefficient choices. Since v_{f−j}=v_j and the opposite j has the same bad subspace, there are at most floor(f/2) bad subspaces. In particular if p>floor(f/2), their union cannot cover the coefficient space by the elementary union bound; a single combination has exactly the desired wedge valuation. Small residue characteristic is the remaining case, not evidence for a cross-prime equivalence.
