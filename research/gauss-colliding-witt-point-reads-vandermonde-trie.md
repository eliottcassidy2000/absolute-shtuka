# Exact precision for colliding point reads by a weighted residue trie

This takes a complementary route to [Weil's heterogeneous one-pivot rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c056fc6cf8487a1007a8902ba4bfefb99a3694ac/research/weil-heterogeneous-witt-jet-precision-one-congruence-pivot.md): keep **point values only** (no higher Hasse coefficients), but allow arbitrarily many anchors, arbitrary unequal depths, and arbitrarily many collisions at any residue level. This is an exact local interpolation statement, not global shtuka descent.

Let O be a DVR, v(π)=1, and let P have degree at most d with integral coefficients. Observe P(a_i) modulo π^k_i and seek the exact forced precision of P(y). Work with differences of compatible polynomials. Repeated anchor positions can be collapsed to the deepest read. Define

    C(S) = Σ_{i<j in S} v(a_i−a_j) − Σ_{i in S} k_i.

Then the largest guaranteed precision is exactly

    min_{|S|≤d} [C(S) + Σ_{i in S} v(y−a_i)] − min_{|S|≤d+1} C(S).

Take v(0)=∞, so a coincident target-anchor cannot enter the first minimum. Both minima permit S empty. The formula uses only relative valuations and reading depths, not interpolant coefficient magnitudes or any choice of transport through unit residue charts.

## Determinantal proof

Let A be the ordinary monomial evaluation matrix, b the target evaluation row and D=diag(π^k_i). The full-rank lattice L=im[A,D] is the range of the augmented observation map. The full-rank joint lattice L'=im[[A,D],[b,0]] projects onto L. Its kernel is the ideal of possible target values of compatible differences. Length additivity in

    0 → O / (target ideal) → O^(m+1) / L' → O^m / L → 0

shows that the target precision is the valuation of the maximal-minor ideal for L' minus that for L. To compute the latter, expand a maximal minor along the chosen diagonal slack columns. If rows S remain, the evaluation minor is alternating in their anchor variables and so divisible over the integers by their Vandermonde product. Equality of minimum valuations for that row set is attained by the first |S| consecutive monomials. The diagonal slack columns contribute Σ_{i outside S} k_i. The same argument in L' keeps the target row in every residual evaluation minor, so it adds Σ_{i in S} v(y−a_i), and only d other rows can be selected. Both determinants have the common baseline Σ k_i. Subtracting proves the formula including attainability of the resulting ideal. This need not hold unchanged for nonconsecutive Hasse observations.

## Greedy implementation on the residue tree

For integral anchors the pair term is exactly Σ_B binom(|S∩B|,2), where B ranges over residue classes at every positive depth, up to the last shared level for distinct anchors. Compress unary stretches by their lengths. In a node containing j selected anchors, each repeated positive-depth class contributes binom(j,2); on the marked target branch the first minimum adds j as well. Give leaf i cost −k_i if selected. Equivalently, for the marked solve one may place the whole extra target distance directly on each leaf; coincident leaves are disabled.

At a node, combine child cost lists by sorting and merging their successive marginal costs. This is valid by induction: each child marginal list is nondecreasing, and ties within a child may be taken in prefix order, so taking the j smallest available marginal costs minimizes the child sum for j selections. Then add the node's own marginal charge, a nonnegative multiple of j−1 plus a constant on the marked branch. This keeps the list nondecreasing. At the root read the best cumulative cost through the degree cap. This produces nested optimizing banks for each cardinality, so neither subset enumeration nor a dense Smith computation is necessary.

## A collision example over Z₃

Take d=2, anchors (0,3,9,1,4,17) at depths (4,2,3,1,3,1), target 6. The unmarked minimum is −8 at the anchors {0,3,4}; the marked minimum is −6 at {0,4}. The answer is **two digits**. Exhaustive enumeration of the 81³ integral coefficient classes modulo 81 gives 81 compatible differences. The example 15X+3X² satisfies all six observations and has target value 198, valuation 2, verifying sharpness. In particular samples sharing the target residue do not all have to be treated as separate pivots: the trie charges each shared level once for each selected pair.
