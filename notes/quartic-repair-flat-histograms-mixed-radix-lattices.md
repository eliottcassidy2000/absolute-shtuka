# A full quartic repair histogram can hide a chain versus a Boolean lattice

The [base-field operator reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97ce6dc8629feed792268596be40fc4b4806591b/notes/quartic-frobenius-cross-ratio-descends-to-one-base-field-operator.md) replaces the complementary quartic Frobenius median fiber by the invariant-subspace lattice of a single ordinary operator A over k. An invariant j-space gives a repair of ambient rank 2j. The [split rank polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d611c18646e70607d4a4bfac8463a7c4a2000fdc/notes/quartic-frobenius-split-cross-ratio-repair-count.md) and [all-Jordan count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9f967faa0f9fb66fd59cf602f91212a6e2b2802/notes/quartic-frobenius-median-all-jordan-types-exact-rank-count.md) compute the histogram. Here is a sharp inverse in one primary sector and a complete nonuniqueness family when different sectors may be combined.

## One primary sector: recover the entire Jordan partition

Suppose A is f-primary, f irreducible of degree d over a field of q elements. Set Q=q^d, π=f, and write M=direct sum of k[t]/(f^λ_i). Let B_j be the histogram count at module length j (ambient repair rank 2dj), and c_j=Σ_i min(j,λ_i). If d is not known, it is half the least positive repair rank. Truncation M[π^(j−1)] has known type as soon as the first j−1 column lengths of λ are known.

A length-j invariant submodule either lies in that truncation, or has an element of exponent exactly j and is therefore cyclic of length j. Its cyclic count is exactly
$
\frac{Q^{c_j}-Q^{c_{j-1}}}{Q^j-Q^{j-1}},
$
by counting generators of exact exponent j and dividing by the number of generators in one cyclic module. Subtract from B_j the length-j submodule count in the already known truncation. The result gives Q^{c_j}, hence the next column c_j−c_(j−1). This recovers all block sizes, without needing to assume split semisimplicity. It does not identify the label f among irreducibles of the same degree.

## Different primary sectors: exact classification of the flattest histogram

Assume there is **one and only one invariant subspace at each dimension 0 through r**. Each primary module must be cyclic: if a primary irreducible of degree d has two blocks, its socle already supplies at least q^d+1 distinct invariant d-spaces. For a single cyclic block k[t]/(f^a), the invariant subspaces form a chain indexed by the powers of f, at dimensions 0,d,…,ad. Distinct primary blocks split by the polynomial idempotents, so the ranked lattice is a product of chains.

List the degrees nondecreasingly, with block lengths a_i≥1. To achieve every dimension exactly once, necessarily
$
d_1=1,\qquad d_{i+1}=1+\sum_{j\le i}a_j d_j=\prod_{j\le i}(a_j+1).
$
Indeed, earlier blocks give the entire initial interval by induction. A smaller next step duplicates a dimension, and a larger one leaves a gap no later block can reach. Conversely these equations are mixed-radix expansion and give every dimension exactly once. Hence the ranked invariant lattices correspond precisely to **ordered factorizations of r+1 as a product of the numbers a_i+1**. The ranked lattice determines that ordered factorization: the atom dimensions are the distinct d_i in order, and the last length follows from r. This does not classify the actual polynomial labels.

For r=2^s−1, the number of ranked lattices with that single histogram is exactly 2^(s−1), since the block radix logarithms form compositions of s. A single nilpotent block gives a chain; the distinct simple blocks of degrees 1,2,4,… give a Boolean lattice. In particular at r=3 one has one dimension-one and one dimension-two choice on both sides. They are nested for the length-three Jordan block and incomparable for the degree-one plus degree-two blocks. This is the first possible incidence difference with a flat histogram: 1 and 2 have only one ordered factorization for r+1 (ignoring the empty rank-zero case).

## Realize all of these as actual quartic chart repairs over F₅

Use k=F₅ and its quartic extension K. Pick η in the quadratic subfield with η²=2, hence η^5=−η. For any chosen A take T=A/η+I/2. The only excluded primary polynomial over k is t²−3, since T(T−I)=A²/2−I/4 must be invertible. For each desired degree choose an irreducible, using t for degree one and t²−2 for degree two; the other degrees cannot hit the excluded quadratic. Use the [finite-algebra norm surjectivity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97ce6dc8629feed792268596be40fc4b4806591b/notes/quartic-frobenius-cross-ratio-descends-to-one-base-field-operator.md) to choose α in K[A] with norm T(T−I), and put b=α⁻¹σ for ordinary coefficient σ. Then bTb⁻¹=I−T and b⁴=[T(T−I)]⁻¹. The [complementary four-chart criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md) realizes this as a descended cyclic four-chart configuration and identifies the optimal repairs with the chosen A-invariant subspaces.

In particular the Jordan and Boolean examples agree on every chart subset rank, the repair cost, and the *entire* repair rank polynomial. The first missing read is already an incidence: does the particular rank-two repair lie in the particular rank-four repair? Counting additional ranks cannot answer it. This is a finite same-prime result, not cross-prime gluing.
