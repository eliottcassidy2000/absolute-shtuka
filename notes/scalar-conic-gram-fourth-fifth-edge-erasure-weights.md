# The fourth through sixth conic Gram erasure weights are 13, 14, 15

For n≥6 distinct marked scalars in an odd field, take the hollow conic Gram matrix S_ij=(t_i−t_j)². To hide **four** independent residual first-digit directions by erasing edges needs exactly **13** edges; to hide **five** needs exactly **14**. The previous [6,9,10 ladder](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f7ffce1ce223f39a6dfb8e26a81ebfc728d83e00) covered the first three. To hide **six** directions needs exactly **15**. The witnesses erase K₆ minus two edges, K₆ minus one edge, and all of K₆, respectively. No generic-position assumption on the parameters other than distinctness is needed.

Here an erased set hides a space W of symmetric forms if it contains the union of supports of the edge evaluations of those forms. This is a first-digit result on the specified scalar chart. Equivalently, by the [complementary conic rigidity identity](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e40b21987cbc94998a7e79e16e4f772c7aed3349), it prices four or five independent self-stresses on an erased-edge graph.

## Row counts and common kernel

The radical rows form an independent-row arc of rank r=n−3. One explicit basis is evaluation of monomials through degree n−4 with barycentric multipliers 1/P′(t_i), P(T)=∏(T−t_i): the parabolic kernel conditions follow from the degree ≤n−2 Lagrange coefficient identity.

If z marked rows lie in the common kernel of W, quotient by them. The remaining R+3 marked rows form an independent-row arc in rank R=r−z. For each, let τ_i=dim{B v_i:B∈W}. Since no R−τ_i+1 marked rows can lie in the annihilator of this image, there are at least 2+τ_i nonzero off-diagonal positions in its row. Thus the union edge support is at least
    
    ceil((3(R+3)+Σ_i(τ_i−1))/2).

Common rows have been removed, so every remaining τ_i≥1. A subspace of dimension four or five needs R≥3.

## Rank three after the quotient

If R=3, there are six remaining marked rows and, up to nonzero row scalings, their coordinates are (1,t_i,t_i²). Indeed in the original polynomial basis, the annihilator of the common rows consists of polynomials divisible by the product of their z linear factors. The remaining polynomials have degree at most two after that product is stripped.

The symmetric edge tensors are a Veronese image of the unordered-pair coordinates (s,u)=(t_i+t_j,t_i t_j). Up to an invertible basis change the six entries are (1,s,u,s²,su,u²): the original entries use t_i²+t_j²=s²−2u, t_i²t_j+t_it_j²=su, and t_i²t_j²=u². Different unordered pairs give distinct (s,u). Any three distinct such Veronese images are linearly independent. To isolate one of three points, multiply two affine linear forms, each vanishing at one other point but not the chosen point. This proves independence by degree-two interpolation, even for three collinear pair coordinates.

Thus the two-dimensional annihilator of a four-dimensional W can contain at most two edge tensors. The one-dimensional annihilator of a five-dimensional W contains at most one. The bounds here are 15−2=13 and 15−1=14, attained by taking the common annihilator of the desired two edges or one edge. With the other n−6 marks in the common kernel, these are the claimed K₆ witnesses.

## Four directions: excluding all smaller higher-rank supports

The basic row bound gives at least 14 edges when R≥6. For R=4, if at most three rows have evaluation rank one, at least four others contribute an extra unit and the bound is at least 13. Otherwise choose four independent rank-one rows as basis. The map from W into its four column image lines is injective and hence onto. A symmetric matrix supported on one basis column must be diagonal there, so W is exactly the diagonal space in this basis. Every outside arc row then has rank four, giving a still stronger bound.

For R=5 the baseline bound is 12. If any row has rank ≥2 the integer bound becomes at least 13. Suppose instead every row has rank one. Choose five basis rows. Write column i of a form as λ_i(B)w_i and group the basis indices by proportional nonzero λ_i. Symmetry forces entries between distinct groups to be zero; each group block is a fixed nonzero symmetric matrix times its single functional. The number g of groups is at least dim W=4, since the group functionals together determine the form. Among the three outside marks, a group of size a can be inactive at at most a−1: its nonzero block already kills the 5−a basis rows outside the group, and a nonzero pairing has a kernel containing at most four arc marks. Total inactive group/mark incidences are at most 5−g. But a rank-one outside row can have at most one active group, since two different group functionals are independent and give output on disjoint coordinates. Three such rows would require at least 3(g−1) inactive incidences, a contradiction.

## Five directions: excluding all smaller higher-rank supports

For R≥6 the basic bound is at least 14. For R=5, at most four rank-one rows already give the four extra units needed. If five rows are rank one, choose them as basis; as above surjectivity into the five column image lines forces the diagonal space, and the outside rows have full rank.

For R=4, three rank-one rows are impossible: fixing their columns leaves only one symmetric coordinate, so dim W≤3+1=4. With at most one rank-one row there are six extra units and the integer bound is 14. It remains to handle exactly two rank-one rows. Make them the first two basis rows. Prescribing their columns uses at most two dimensions, and the remaining symmetric 2×2 block has dimension three. Since dim W=5, W contains the entire Sym₂ supported on the last two coordinates. Any of the five other marked rows projects nontrivially to these coordinates, and evaluation by the full Sym₂ already gives rank two there. If such a row has evaluation rank just two, its first output coordinate must therefore vanish for every B. A nonzero first-column direction can vanish on at most three marked rows. Thus at least two of these five rows have rank ≥3, giving at least seven extra units and in particular the required 14 edges.

All lower bounds count the union of changes on the same chart; independent optimizations per edge or per residual direction would not suffice. Only the first six weights are claimed here.

## Six directions: the pair argument at rank four

At R=3, W is all of Sym₃, so every edge on the six remaining vertices appears in its support. R≥7 gives 15 by the basic row count. At R=6, six rank-one rows would force the diagonal space and full rank on the outside rows; with fewer rank-one rows there are at least four extra units, also enough. At R=5, four rank-one rows are impossible, since prescribing their columns leaves only a single diagonal coordinate and would give dim W≤5. At least five extra units then give 15.

At R=4, two rank-one rows are impossible: prescribing both columns leaves at most a Sym₂ block, giving dim W≤5. If there is exactly one rank-one row and at least one rank-two row, make them the first two basis rows. The kernel of their joint read has dimension at least 6−1−2=3, so W contains the entire Sym₂ on the last two coordinates. Every other marked row then receives rank two in those coordinates. To have only rank two its first component would have to vanish for all B∈W; the nonzero first-column direction can vanish on at most three of those five rows. Thus at least two rows have rank ≥3, giving the eight extra units needed. If there is one rank-one row and no rank-two row, the bound is immediate.

With no rank-one row, the only potentially lower case is when all seven rows have rank two. If any pair of column reads has joint rank at most three, taking that pair as first basis rows gives the full complementary Sym₂ as before. Its five other marked rows cannot all have their first components zero, since the first-column image is nonzero and each of its nonzero vectors vanishes on at most three marks. This contradicts the all-rank-two assumption. Hence every pair would have joint rank four, making its read onto the product of the two column image spaces. Symmetry says the common cross-entry agrees from both columns. Surjectivity allows either column separately to vanish, so that cross-entry must always be zero. Doing this for every pair makes every edge evaluation zero, impossible by the one-direction distance. Thus the final edge bound is 15 as well.
