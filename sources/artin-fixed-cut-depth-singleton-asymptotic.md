# Every fixed cut depth has asymptotic cost π/2 per port

The [large-port all-cut bound](https://github.com/eliottcassidy2000/math/blob/1eaeb25a40bf4344d5bc4993a23d062202e96715/research/artin-all-cut-clock-linear-gap-above-singleton.md) forces at least 1.6515 radians per port in the limit. In contrast, for **each fixed s**, exact cancellation on all cuts of sizes 1,…,s and on their complements is achievable at
```
T = π r/2 + O_s(√r).
```
The singleton lower bound gives equality of the leading constant π/2. Thus keeping any fixed number of levels of the subset register, no matter how many named subsets each level contains, cannot give the linear gap. The construction uses exact positive weights and a fixed total time, not asymptotic cancellation on a variable horizon.

## Use the binomial moments, not the whole binomial tail

Let K have the binomial law Bin(r,1/2), and conditional on K take a uniform sign vector having K minus signs. Every nonempty product of distinct signs then has mean zero. For a fixed subset of size j its conditional mean given K is
```
[ Σ_(i=0)^j (−1)^i binom(K,i) binom(r−K,j−i) ] / binom(r,j).
```
This is a polynomial of degree at most j in K. So all desired tests will remain exact if the weight K is replaced by any positive law matching its first s moments.

To keep T fixed later, demand that K have one parity, say even. We can match those moments *exactly* with integer K of that parity all within r/2 ± C_s√r, as follows.

## Finite positive moment replacement on a prescribed parity

For Z_r=(2K−r)/√r the first s moments converge to those of a standard normal. One elementary proof expands the powers of r^(−1/2) times the sum of r independent signs: odd moments vanish, and at even order 2j only the pair partitions survive in the limit, giving (2j−1)!!.

Take s+1 real nodes of positive Gaussian quadrature for the standard normal; these nodes are distinct and finite. For completeness, take the zeros of the monic degree-(s+1) orthogonal polynomial. It must have s+1 distinct sign changes on the real axis: otherwise multiply it by the polynomial of its real sign-change locations, of degree at most s, to contradict orthogonality by a single-sign integral. The integrated Lagrange interpolation weights are exact through degree 2s+1 by polynomial division and orthogonality. Each weight is strictly positive since it also equals the integral of the square of its Lagrange basis polynomial. The normalized weights sum to one.

Round each node to (2k−r)/√r with k an even integer. The mesh is 4/√r, so for sufficiently large r the nodes stay distinct, and their square Vandermonde matrix on orders 0,…,s converges to the invertible original one. Solve the moment equations using the actual binomial moments of Z_r. The solution converges to the positive quadrature weights and is therefore positive for all sufficiently large r. In particular its maximal K is r/2+O_s(√r). This argument only uses a fixed s; it does not claim that the constants or the positivity threshold are uniform as s increases.

## Convert to a positive clock without changing any cut

Take M to be the largest K in the replacement support. Assign phase π to the K minus ports and phase zero to the others. Allocate the remaining (M−K)π to a single port (any fixed one suffices). Because K and M have the same parity, this is an integer number of full turns and changes no cut character. The sum of physical times is now always T=Mπ. Uniformity of the chosen sign set and polynomial moment matching kill every cut of size ≤s. Their complements also vanish because the full character exp(iT) is fixed and conjugation preserves zero. This is an exact construction on the π mesh, although the physical allocations themselves need not be exchangeable; randomizing the marked port gives an exchangeable version if desired.

For the lower bound, each singleton notch obeys E a_j≥π/2, from the [nonnegative scalar supporting line](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0592e8177040372995a438586f06f5e5e7cfa70/sources/artin-finite-character-port-budget.md). Summing gives T≥πr/2. With the positive moment replacement this establishes the exact leading constant even when all individual cut names at every fixed depth are tested. A linear obstruction for all cuts must use cut sizes increasing with r, not merely extra precision or more reports at bounded sizes. This is about finite phase clocks, not divisor location.
