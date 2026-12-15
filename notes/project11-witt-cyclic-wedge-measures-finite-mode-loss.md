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

## Sharp first failure in every characteristic: f=2^(p+1)

The relevant count is not the number of conjugates but the number of prime-factor increases in the generated subfields. Let d_r be the lcm of the degrees of all the Teichmüller digits of all named multipliers modulo p^r, so d_0=1 and d_r divides f. The stabilizer of those truncated marks is precisely the subgroup fixing F_(p^(d_r)). The same construction for one linear combination gives d'_r dividing d_r. Attaining all conjugate-difference minima is equivalent to d'_r=d_r at every depth r: the number of initial equal digits of a conjugate difference is exactly its valuation.

Suppose the previous level is already preserved. Then d'_(r−1)=d_(r−1) divides d'_r. If d'_r misses d_r, it divides a maximal proper divisor d_r/ℓ that still contains d_(r−1) as a divisor. Each such ℓ imposes one proper bad F_p-linear subspace: apply σ^(d_r/ℓ)−1 to the marks, divide by p^(r−1), and ask that the combination vanish modulo p. Each divided difference exists because the earlier level was fixed; at least one is nonzero because the marked digits at level r do generate d_r. Higher coefficient digits do not affect this test. Avoiding all these subspaces suffices by induction. The number over all depths is at most Ω(f), the number of prime factors of f with multiplicity, since a prime ℓ can occur only on a level where its valuation in d_r increases. A union of at most p proper linear subspaces cannot cover a vector space over F_p (count their sizes and use the common zero). Thus Ω(f)≤p guarantees a successful single combination.

For sharpness take f=2^(p+1), a chain of p+1 quadratic steps, and select t_j of degree 2^j for each step 1≤j≤p+1. Choose one nonzero row b_j=(b_j1,b_j2) from each of the p+1 projective directions of F_p² and set
```
 θ_i = Σ_(j=1)^(p+1) p^(j−1) [b_ji t_j],  i=1,2.
```
For jth step apply σ^(2^(j−1))−1. Earlier layers vanish, and the first possible nonzero digit of the combined difference is a nonzero scalar times b_j·(a_1,a_2). Attaining every pointwise minimum requires avoiding every projective kernel line in F_p², impossible. Since f<2^(p+1) implies Ω(f)≤p, this is the smallest degree in characteristic p. In characteristic three the first failure is degree 16, not merely a loose counting upper bound. The example needs exactly two marks; retaining both original marks trivially preserves the minima. This is a local common-ring statement and retains the earlier scope restriction.

For characteristic two the [explicit unramified ring replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/replay/project11_witt_primitive_combination_degree8_20261215.js) checks all 256 coefficient pairs mod 16 against the exact valuation defect.
