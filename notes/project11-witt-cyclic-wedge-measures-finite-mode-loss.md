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

For θ_i, Hadamard's count uses min_i v_p(σ^jθ_i−θ_i) at each j. If the θ_i jointly generate the extension, can a single Z_p-linear combination attain all these minima? After dividing each conjugate difference by its common minimal valuation, a failure at j is a proper F_p-linear subspace of the coefficient choices. Since v_{f−j}=v_j and the opposite j has the same bad subspace, there are at most floor(f/2) bad subspaces. In particular if p>floor(f/2), their union cannot cover the coefficient space by the elementary union bound; a single combination has exactly the desired wedge valuation. The small-characteristic obstruction begins in degree eight, as follows.

## Smallest binary counterexample: degree eight, wedge valuation gap four

Take nested residue fields F₂⊂F₄⊂F₁₆⊂F₂₅₆. Let t,s,u generate the respective nontrivial fields over F₂ and write [ ] for Teichmüller lifts. Mark
```
 θ₁=[t]+2[s],      θ₂=[t]+4[u].
```
For odd j both valuations are zero and the two leading differences agree, so attaining the joint minimum requires coefficient parities a+b=1. At j=2,6 the joint minimum is one, contributed by θ₁ alone, so a=1. At j=4 the minimum is two, contributed by θ₂ alone, so b=1. These three binary requirements are inconsistent, even allowing arbitrary 2-adic coefficients. The sum of pointwise minima is 4, predicting wedge valuation 16 if it could be attained. The actual optimum among single combinations is 20: if the parities are (1,0), the j=4 defect adds at least one to the sum, and θ₁+2θ₂ attains it (j=4 has valuation 3); parities (0,1) fail both j=2,6, parities (1,1) fail all four odd j, and parities (0,0) raise every nonzero conjugate difference. A nonprimitive choice simply has zero determinant. Thus the multi-mark count cannot in general be recovered from any single cyclic wedge of a rational linear combination without loss.

This is minimal in binary extension degree. Conditions depend only on gcd(f,j), since the fixed subrings of σ^j and σ^gcd(f,j) agree modulo every power of 2, including for each combined multiplier. For f<8 only f=6 can have three distinct proper-divisor conditions. For f=6 consider the bad subspace for gcd 1, i.e. first nonbase residue. If it has codimension at least two, it cannot cover the complement of two proper subspaces: two distinct hyperplanes leave an affine quarter without zero, and an at-most-quarter subspace through zero cannot contain that quarter. If it has codimension one, the first nonbase digit vectors span a single nonzero class t modulo F₂. A representative t lies in at most one of F₄,F₈. For the other fixed subfield, its bad subspace is therefore exactly the gcd-1 bad subspace (all first nonbase digit vectors have the same class or are zero). There are then only two distinct bad subspaces, which cannot cover the binary coefficient space. This argument also covers arbitrary lists of jointly generating marks, not only two marks.
