# Arbitrarily late filtration associators from one linear circuit

The [three-line planar associator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/86d385d98635d122facbd6d3af5a404f56d393f9/research/cauchy-filtration-sum-associator-and-marginal-blindness.md) and [general two-step triple defect](https://github.com/eliottcassidy2000/math/blob/52673750fa83da31f2fd417e403cc976db9c4657/research/gauss-weighted-three-filtration-associator.md) suggest testing smaller compatible subfamilies before rebracketing. No fixed arity of such tests controls all subsequent sums. The exact higher obstruction is visible in a single linear circuit.

Let V have dimension r>=2 over Q, and let e_1,...,e_(r+1) be a circuit: every r of them form a basis, and rescale them so sum e_i=0. Input i has weight w_i>0 on Qe_i and weight zero on a complement (equivalently its intermediate filtered subspace is Qe_i). Every **proper** subfamily has a common coordinate basis; thus all its own sums associate as actual filtrations.

For a full bracketing, let A|B be its top-level bipartition of the inputs. There is a single extra line

    R_(A|B) = Q·sum_{i in A} e_i = Q·sum_{i in B} e_i.

Write a=min_i w_i and b=max(min_{i in A}w_i, min_{i in B}w_i). The final multiset of weights is obtained from the r largest input weights (drop one minimum a) by replacing one occurrence of b by b+a. The extra marked line appears above the baseline exactly on thresholds b<t<=b+a.

## Proof

A proper subfamily sums in a common basis. At positive threshold s its filtered subspace is spanned by precisely those of its lines with w_i>=s; at nonpositive threshold it is V. In the binary join for the final step, a split with one threshold nonpositive gives no more than the baseline H(t)=span{e_i:w_i>=t}, and choosing one threshold zero gives H(t) after taking both choices. With both thresholds positive, the two spanned subsets have zero intersection unless their union is the entire circuit (otherwise the union is independent). When it is the whole circuit, their intersection is the one-dimensional relation line R_(A|B). This line is included by the raw binary rule precisely when t<=min_A w + min_B w=a+b. All flags are finite, so no hull correction is involved.

The baseline contains that line for t<=b because at least one complete part is then present. Above b, neither part is complete. The available subset misses an element of each side. In Q^(r+1) modulo the constant-vector line, the indicator of A can be supported on a subset I only if all missing coordinates have the same indicator value (a constant can be added before changing representatives). Therefore R_(A|B) is not in the baseline above b. Its exact contribution is one rank on (b,a+b]; removing a single global minimum from the baseline and raising b by a gives the stated weight list.

## Consequences

- With strictly increasing positive weights the baseline loses the smallest one and the top bipartition chooses which of the other r weights is raised by that amount. Every one of the r possibilities occurs by choosing the corresponding input alone on the side not holding the minimum. For r=3 and weights 1,2,4,8 the three rank outcomes are (3,4,8), (2,5,8), and (2,4,9), while every proper triple already associates.
- With all weights equal to w, **all** brackets give the same rank profile (r−1 weights w, one weight 2w), yet the top line is marked by the unordered bipartition. There are exactly 2^r−1 distinct filtered outputs. Indeed two indicators give proportional nonzero classes modulo constants exactly when they induce the same unordered partition into their two values. Every nonempty proper split can be the top bracket. Thus scalar ranks, even with exact precision and compatibility of every proper subfamily, can miss exponentially many bracket outcomes.
- In this family a rank test on every three-input subfamily would pass once r>=3. This does not contradict any pentagon criterion testing *composite inputs*: such a criterion needs access to the actual partial sums, not only the original marked triples. The finite source trace proves binary validity, not that this circuit occurs in the unknown arithmetic carrier or that any actual comparison map fails.

## Exact named tests for the equal-weight ambiguity

In Q^(r+1)/Q·1 use the linear functional lambda_{ij}(x)=x_i-x_j, which descends to the quotient. On a top output line R_(A|B), the Boolean test "does lambda_{ij} vanish on the line?" says exactly whether i and j belong to the same side. Thus for a comparison graph H on the named inputs, the nonzero readings form the cut of H selected by the top bracket. This is a finite, ordinary marked readout, not an extra filtration axiom.

**Erasure/error law.** For r>=2 and connected H, the minimum Hamming distance between possible marked outputs under those tests is exactly the edge connectivity lambda(H). Differences of cut signatures are cuts, so no two signatures are closer than a minimum cut. Conversely any nonzero cut is the difference of two nontrivial bipartitions: work in F2^(r+1) modulo constants, choose a class different from zero and the desired difference, then add that difference. Both classes are permissible. If H is disconnected, the same construction on a nonzero kernel cut gives indistinguishable outputs. In particular these tests correct up to t wrong bits and e erasures iff lambda(H)>=2t+e+1. Sufficiency also gives a simple per-bit decoder: delete erased edges, take 2t+1 edge-disjoint paths from a root to the desired vertex, XOR on each path and take the majority.

Without noise, r tests are necessary even for adaptive yes/no tests because there are 2^r−1 outputs, and a spanning tree attains r. For one erasure, the optimal fixed bank is r+1, a cycle (a smaller connected graph is a tree with a bridge). This supplies an exact read budget rather than just a rank counterexample. All ranks remain identical on the entire family. It is separate from the covariance and sum-hull phenomena.
