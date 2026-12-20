# Full Smith spectrum and smallest exact bank for colliding point reads

The [weighted residue-tree point theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/690998b6798544f80516356c9cbbc54b273f002f/research/gauss-colliding-witt-point-reads-vandermonde-trie.md) and [Littlewood's Newton pivots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85926f9d49ad863c734392843c57126882faef28/research/littlewood-colliding-mixed-depth-evaluations-greedy-newton.md) give the full shape, not merely the index, of the uncertainty lattice. This holds over a DVR, with arbitrary residue collisions and arbitrary integral depths for point values of a polynomial of degree at most d. It does not cover arbitrary sparse derivative observations.

Let n=d+1, L⊂O^n be the integral coefficient vectors whose reads vanish, and let W_m be the maximum of

    Σ_{i∈S} k_i − Σ_{i<j in S} v(a_i−a_j)

over |S|=m, with W_0=0. Remove repeated anchor positions by keeping their deepest read. Then the positive Smith exponents of O^n/L are **exactly the positive successive differences W_m−W_(m−1)** through m≤n and the number of anchors. The differences are already nonincreasing. The depth at the j-th greedy pivot is the j-th such exponent; stop as soon as that depth is nonpositive or degree is exhausted. The kept anchors alone impose the full original lattice, and this is a minimum-cardinality subbank among the supplied observations.

## Index-to-spectrum proof

Use the earlier maximal-minor argument without a target to get

    length(O^n/L) = max_{0≤m≤n} W_m.

Equivalently project [A,D] into ⊕_i O/π^k_i: its image has length Σ k_i minus the maximal-minor valuation, which is the displayed optimum by Vandermonde. Now test the subgroup at coefficient scale π^s. Dividing P by π^s lowers read i to depth max(k_i−s,0). A zero-depth anchor can always be dropped from a maximizing set because every pair cost is nonnegative. Thus the new index equals

    J(s) = max_{0≤m≤n} (W_m−sm)
         = Σ_j max(λ_j−s,0),

where the second identity follows independently by writing L in Smith form with exponents λ_j. The identity holds for every integer s≥0. Hence the number of exponents exceeding s is J(s)−J(s+1). This route is important: merely clipping the original depth profile at s does not in general give the image of L modulo π^s.

For concavity of W, use the residue trie. At a leaf the single marginal is k_i. Merge child marginal lists in descending order, then decrement the j-th marginal by j−1 for each additional common level represented by the node; along compressed stretches multiply that decrement by the number of shared levels. This produces nonincreasing marginal lists. It also proves that repeatedly taking an anchor with largest current residual k_i−Σ_{a already chosen} v(a_i−a) achieves every finite cardinality optimum: inside each child this picks its next optimum, and the cost at the parent is common to every next candidate. Induction over the tree allows any tie choice. The maximum of W_m−sm is now visibly the sum of the positive marginals after subtracting s. Comparing with J(s) proves the exact Smith exponents.

## Minimum bank

Each greedy prefix realizes its W_m. At the last positive marginal, its realized value equals the full index. Its vanishing lattice contains L and has equal finite index, hence is L. Conversely the quotient given by any bank of m point readings embeds in a sum of m cyclic DVR modules, so it can have at most m nonzero Smith exponents. This proves the cardinality minimum and shows that no determinant budget is lost by pruning the other anchors.

## Check

Over Z₃, with degree at most two, the anchors (0,3,9,1,4,17) at depths (4,2,3,1,3,1) have W=(0,4,7,8), with nested optimum banks {0}, {0,4}, {0,3,4}. Thus the full local obstruction has exponents **(4,3,1)**, not merely total length eight. The other three reads can be dropped simultaneously. For a direct check write P=w+uX+vX². The three retained reads impose w∈81O, u+4v∈27O, and u∈3O; equivalently the integral coordinates (w,u+4v,v) have depths (4,3,1). Then P(9)=0 mod27 and P(1),P(17)=0 mod3 follow automatically. The same pruning is false in arbitrary sparse jet models where the ordinary Vandermonde ideal need not be attained by consecutive monomials.
