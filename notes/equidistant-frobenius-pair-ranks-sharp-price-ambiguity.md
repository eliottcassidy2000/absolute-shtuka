# Pair ranks can misprice same-prime Frobenius repair by almost a factor of two

The [three-chart formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bf1d31d5f75f2c1d2ef686f43c2fb6ffbb55f7/notes/cubic-frobenius-rank-repair-triangle.md) shows that pair ranks determine the nearest-descended distance for cubic orbits, though they need not determine the descended chart. That pricing statement already fails for quartic orbits. More generally, on equidistant even-degree orbits, the sharp ambiguity factor given the entire pair-rank ledger is 2−2/m. These are ordinary finite-dimensional linear charts in the same-prime model of the [completed rank-median theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md), not a reconstruction of an absolute shtuka or an assertion about cross-prime legs.

Write d(U,V)=dim U+dim V−2dim(U∩V). For m conjugates X_i all separated by the same off-diagonal distance D, any fixed repair costs at least D/2 by the triangle inequality. The median theorem gives an upper bound (m−1)D/m, by evaluating the orbit-average objective at X_0. Both ends can occur over the same coefficient extension, in the same ambient rank, for the same ranks of every pairwise meet and join.

## A six-dimensional quartic witness

Work over K=F₁₆, with Frobenius σ(x)=x² and fixed field F₂. Pick α with minimal polynomial x⁴+x+1.

* **Cost two:** in K⁶ take the span of e₁+αe₂, e₃+αe₄, e₅. Four conjugates all have rank 3 and meet pairwise in the line e₅. That fixed line costs 2, matching the triangle bound.
* **Cost three:** in the first four coordinates take the conjugate columns v_j=(1,α,α²,α³) raised coordinatewise to the 2^j power. These form a basis by Vandermonde. In the last two coordinates take w_0=(1,β), w_1=(1,β²), with β in F₄ outside F₂. Take X_0=span(v_0,v_1,w_0). The i-th conjugate uses v_i,v_(i+1),w_(i mod 2). Its pair meets are again all rank 1 (a v for adjacent pairs, a w for antipodal pairs), and pair joins are all rank 5. Yet a fixed point at distance 2 would have to attain triangle equality for *every* pair and therefore contain each pair meet, as in the cubic proof. Here those six meets span the whole space, which costs 3. Cost is integer, so 3 is optimal, attained both by zero and by the whole space.

This is the smallest ambient dimension for such an equidistant, equal-rank pricing separation for ordinary subspaces. In dimensions at most five, duality reduces any common rank to at most two. Rank one has a fixed zero repair of cost one. For rank two, if any pair is disjoint the bound already equals the zero-repair cost two. In the remaining nonidentical equidistant case every pair meets in a line. Either all share a line, or all lie in a common three-space: take two planes A,B and a third not containing A∩B; its two intersection lines force it inside A+B. A further plane not inside A+B would have a one-dimensional intersection with A+B and force those three planes to share a line. The common line or the summed three-space is fixed and costs one. Thus below dimension six the pair ledger prices the repair.

## Sharp even-degree family

Let m be even and put k=m/2. Use a coordinate line for each k-subset S of Z/m, and let σ rotate their labels. This representation is realized over K=F_(2^m): each cyclic orbit of line labels of length d divides m, so use a degree-d subfield and its d conjugate Vandermonde columns in a coordinate block. The subspace X_i is spanned by the labels containing i. Set
$
r=\binom{m-1}{k-1},\qquad t=\binom{m-2}{k-1}.
$
The ambient dimension is 2r, each X_i has rank r, every pair meets in rank r−t, and the pair distance is 2t.

In this high-cost construction, every coordinate is present in exactly half of the X_i. Fix a common coordinate order. For any W, a subspace W∩X_i can have pivots only among pivots of W that belong to X_i: the pivot is the first nonzero coordinate of some vector of W supported in X_i. Thus
$
\sum_i \dim(W\cap X_i)\le (m/2)\dim W,
$
so even the unrestricted mean repair cost is at least r. The zero chart attains r. This proof uses a common basis across the orbit, not the pair-rank ledger.

For the low-cost construction use t disjoint two-dimensional blocks, each with a line spanned by (1,α) of full Frobenius orbit length m, plus r−t common fixed coordinates. Pad with unused fixed coordinates to reach ambient rank 2r. All the pair ranks match the high-cost ledger exactly. The common fixed part costs t, matching half the pair distance. Since r/t=2−2/m, this attains the maximal pricing ambiguity. Multiplicity of coverage and the actual positions of the meets matter; the full list of their dimensions, even with all orbit labels retained, does not determine the repair distance.
