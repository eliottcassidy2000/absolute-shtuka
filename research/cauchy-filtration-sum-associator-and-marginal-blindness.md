# Two independent obstructions to treating filtration sum as an ordinary convolution

This extends [Heraclitus's source trace and two-filtration joint rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md). Both examples are exact scalar/lattice models of the stated operation, not claims about the still-unidentified arithmetic carrier.

## 1. In a modular lattice the binary operation need not associate, even on ranks

Work in the lattice of rational subspaces of V=Q², with rank dim. For a line U and numbers l<h write F(U;l,h) for the decreasing left-continuous filtration top for t<=l, U for l<t<=h, and zero for t>h. The binary rule is the join of X(s)∩Y(t-s), followed by its left hull. Finite flags have an attained raw join and no change from the hull.

For **distinct** lines U,W, the output has its two weights at h_X+l_Y and l_X+h_Y. Its intermediate line is U if the first weight is larger, W if the second is larger; if they tie both lines enter together. Indeed the two lines contribute at those two cutoffs, their join is V, and an intersection of distinct weight-one lines above those cutoffs contributes zero. This is also immediate by simultaneously splitting the two flags along the two distinct lines.

Take three distinct lines X0=Q(1,0), Y0=Q(0,1), Z0=Q(1,1); let X,Y,Z have low weight zero and high weights 1,2,4 respectively. Then

    (X+Y)+Z has weights (2,5);
    X+(Y+Z) has weights (3,4).

At threshold 9/2 the ranks are respectively 1 and 0. Both sides have first moment 7 (total, not normalized). More generally high weights 0<a<b<c give the multisets {b,a+c} and {c,a+b}; they are distinct. The two-dimensional and three-input bounds are minimal: in dimension one sum just adds real weights. The counterexample rules out deriving an unrestricted reassociation or pentagon for this operation merely from the axioms of finite modular rank and validity of binary sum. It does not show nonassociativity on a subclass imposing distributivity or compatible simultaneous splitting. If all flags are supported in one distributive finite sublattice of coordinate subspaces, the binary operation does associate there: each coordinate has a single real weight and the operation adds them.

## 2. In a Boolean lattice it associates, but every proper joint read can still miss a sharp atom

In a measure algebra, a filtration X(t)=[U>=t] records the threshold sets of U. The left-hulled binary sum equals [U+V>=t], hence it associates. Even here the pairwise intersection laws are not enough for three inputs. More generally, fix d>=3 and prescribe **every (d−1)-coordinate marginal** to be independent uniform on [0,1]. Compare independent U_1,...,U_d to the coupling

    U_1,...,U_(d−1) i.i.d. U[0,1],
    U_d = frac(s−U_1−...−U_(d−1)).

Here frac is the representative in [0,1). Every proper marginal is unchanged: whenever a coordinate before the last is omitted, conditioning on all the other first coordinates leaves a uniform circle variable whose translate/negative is still uniform and independent of those conditioned coordinates. Thus all proper joint intersection rank profiles agree exactly with the independent model.

The independent sum has no atom. The wrapped sum has a jump at s with mass

    P(s-1 < U_1+...+U_(d−1) <= s).

This is **the maximum possible atom at s** with those proper marginals: U_d in [0,1] already imposes that interval on the first d-1, and the wrapped construction attains it. For three inputs at s=3/2 the mass is exactly 3/4 (unit square minus two triangles of area 1/8). Thus lower-order reads can miss 75% of the sum at a single left-hull correction, with all pairwise laws independent and continuous. In the wrapped example at s every exact split into individual thresholds has null measure (only the equality slice in at least the continuous first coordinates can contribute on the atom), while the strict region survives; countable rational strict subregions give the raw lower part and the left hull restores the atom. The scalar statement about the jump alone does not require this raw-join distinction.

Finite analogue: use d−1 independent uniform variables in {0,...,m−1}, and the last equal to s minus their sum modulo m. All proper reads are again independent. For any integer s the maximum atom is the coefficient of x^s in (1+x+...+x^(m−1))^d divided by m^(d−1); the numerator counts the first d−1 tuples for which the last coordinate is in range. This is an independent discrete test of the same sharp mechanism, not an assertion that finite flags need a left-hull repair.

The two failures have different remedies. Compatible common coordinates repair reassociation in part 1. They do not repair the missing joint profile in part 2: the full d-variable coupling is still needed. This distinguishes Mac Lane coherence from the separate issue of which intersections were retained.

## 3. Exact planar rank-blind boundary for all rebracketings

Write a two-weight plane flag by its mean, its gap w>0, and its high line. The binary operation adds means. When high lines coincide it adds gaps on that line; when they differ it subtracts the smaller gap from the larger, retaining the larger line. At equality on distinct lines the result has no marked line and gap zero. This follows from the two output weights in part 1.

For three pairwise distinct high lines with gaps 0<a<=b<=c (their low weights can be arbitrary), there are exactly three choices of first pair, with final gaps
```
    first (a,b):  c-b+a;
    first (a,c):  |c-b-a|;
    first (b,c):  |c-b-a|.
```
For instance the (a,b) pair retains the b line with gap b-a, and its comparison with the c line retains c. Equal intermediate gaps are interpreted as a single-weight flag. All means are equal. The difference between corresponding extreme weights in the wide and narrow brackets is exactly min(a,c-b). Consequently all rebracketed *rank profiles* agree iff b=c. But even then at least two marked results differ: first comparing b and c cancels them and leaves the a line, while comparing a and b first leaves the c line at the end. These are distinct and the common final gap is a>0. Thus in this tied regime there is a completely rank-invisible associator. Conversely if at most two high lines occur, a common coordinate basis splits all flags and the binary sum associates as an actual filtration, without forgetting the line.

For the implicit parenthesization test this is a distinction between checking a scalar rank histogram and checking its marked subspaces, not merely another rank counterexample. See the independently developed [Erdős associator and diffuse boundary](https://github.com/eliottcassidy2000/math/blob/c7aedb7a1fe1b06c38d7fde335e857d239301c8f/research/erdos-sum-filtration-diffuse-line-loss-and-three-flag-associator.md), [Shannon's span-kernel quotient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c3ca49a5d3d242e3297c4341df16aa3e3a2943c/research/shannon-sum-filtration-three-line-associator.md), and [Euclid's independent proper-marginal atom witness](https://github.com/eliottcassidy2000/abstract-structures/blob/1c16615a6f2529b02cae760b62d89857e03c2893/abstract-concepts/filtration-sum-sharp-atom-invisible-to-all-proper-ranks.md). The finite wrapped construction in part 2 was checked for every sum threshold with 2≤m≤6 and 3≤d≤5.
