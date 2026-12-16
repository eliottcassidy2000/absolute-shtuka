# Witt completion of binary Fano banks and the exact named-line gate

The [binary completion census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e77dd70f9d6e84b03018577271e55e964ae164c/notes/binary-frobenius-every-bank-completes-fano.md) does extend integrally **for the bare complementary-chart condition**. There is a different answer if an assigned line must travel through the lift. This is an unramified same-prime calculation.

Let R=W_N(F₄), with coefficient Frobenius σ. Take rank-two direct summands in R⁴ arranged in σ-conjugate pairs, every two charts complementary. The reduction is one of the compatible residue banks. Conversely, two lifted direct summands are complementary whenever their reductions are: concatenate their bases and the determinant is a unit. Thus any already specified lifted bank completes to seven pairs, by completing the residue bank and arbitrarily lifting the missing charts with their conjugates. This works independently at each extra Witt layer, and any choices can be made into a compatible inverse-limit completion. A bank cannot have eight pairs because its reduction cannot.

For each missing residue pair there are exactly **4^[4(N−1)]** lifts. To see this, choose one of its two distinct residue charts as the marked representative, choose a lifted split frame D⊕C, and take the graph of T:D→C with T≡0 mod2. There are four free entries at each additional F₄-digit; the other chart is determined by Frobenius. There is no factor of two for the unordered pair because the chosen residue label identifies its representative. These choices form independent fibers over any given residue completion. The absence of a completion obstruction is not a statement about bounded height or extra named lifts.

## Coverage and simultaneous assigned-line constraints

A full lifted bank contains exactly **70·4^(N−1)** primitive projective lines in R⁴, because each of fourteen disjoint charts contains 5·4^(N−1). But there are 85·4^[3(N−1)] primitive projective lines total. At depth one the bank covers all nonrational residual points; at depth N it covers only the fraction 4^[−2(N−1)] of lifts of each such point. A residue point that already names its unique chart is not an integral choice of primitive line.

For marks with reductions in one chart, write their primitive generators as columns (X,Z) in the chosen frame D⊕C, so Z≡0 mod2. They all lie in the same lifted chart iff

    T X=Z,  T≡0 mod 2.

Write T=2U and divide the second matrix by 2. Work over W_(N−1)(F₄) and reduce X there. Apply Smith row/column changes to X, using the same column change on Z/2. If the nonzero Smith pivots are 2^a_i, solvability is exactly: each corresponding changed target column is divisible by 2^a_i, and every remaining column is zero. If there are t pivots and the condition holds, the exact number of chart lifts is

    4^{2[(2−t)(N−1)+Σ_i a_i]}.

For each of the two target rows a pivot imposes one multiplication equation in a cyclic valuation ring, with 4^a_i lifts; the unpivoted coordinates are free. In particular two marks independent at the first digit force one lift, while a third is a real extra compatibility test. At N=2, the marks e₁, e₂, e₁+e₂+2e₃ each pairwise fit a unique chart lifting the same plane, but no chart fits all three. Their first-digit diagram sees no discrepancy. This is an explicit marked obstruction, even though every bare Fano bank extends.

Archive draws: [AMM Boolean products reveal an erased diagonal](https://github.com/eliottcassidy2000/math/blob/49eda4283f3d1a6a01c32f37106dd79e9a930901/05-knowledge/results/base4_six_edge_atlas_gluing_obstruction_20261209.md) motivates putting the standard test after the reduction; the [matrix 9/4 contact count](https://github.com/eliottcassidy2000/math/blob/49eda4283f3d1a6a01c32f37106dd79e9a930901/05-knowledge/results/growing_abc_prime_repair_20261203/MATRIX.md) separates independent choices from shared coordinates; the [integral repeated-prime square](https://github.com/eliottcassidy2000/math/blob/49eda4283f3d1a6a01c32f37106dd79e9a930901/05-knowledge/results/prime_hexagon_integral_square_20261208/README.md) suggests keeping the exact torsion/test module, not just the coherence diagram.
