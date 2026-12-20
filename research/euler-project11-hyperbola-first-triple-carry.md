# The first triple carry is forced by the most evenly spaced three marks

The [first double-carry result](https://github.com/eliottcassidy2000/math/blob/6b3303709facefe36b53f2201c074f514e15e8a2/research/project11-hyperbola-first-double-carry-quadratic.md) isolates a quadratic orbit at its entrance degree. The first cubic orbit has an equally exact threshold. Write g=3m+r, r∈{0,1,2}, and q=2^g, with g≥4. The first line-even invariant exponent orbit with three common bits occurs at degree

    q + 2^(g−m) + 2^(g−2m−1[r=2]).

At that degree there is **exactly one** triple-carry bit, and no orbit with more carries. Its three common positions have cyclic gaps m,m,m for r=0; m,m,m+1 for r=1; and m,m+1,m+1 for r=2. Over F32, triple carry first occurs at degree 52, after double carry starts at 40.

## Proof: optimize the first two gaps at the top bit

For a triple of common bits, rotate it to maximize total degree. The top position must be occupied: otherwise rotating all its positions upward without wrap increases the degree. When the top bit is occupied and the next two backward gaps are a,b, its degree is q+2^(g−a)+2^(g−a−b). The maximum over rotations is determined by the lexicographically *smallest* consecutive pair (a,b) among the three circular gaps. A smaller first gap beats every possible second term for a larger first gap (the latter term is less than its own first term); at equal first gap a smaller second gap wins.

Some first gap is at most floor(g/3)=m. If any gap is smaller, its rotation already exceeds the maximum for the displayed balanced gaps. So a minimizer has all gaps at least m. The sum g leaves zero, one, or two extra units. For two extras, the alternative gap multiset m,m,m+2 has two consecutive gaps m,m somewhere around the circle, so it loses to m,m+1,m+1, whose smallest consecutive pair is (m,m+1). At zero or one extra unit the multiset is forced. Each of the resulting multisets has only one circular arrangement up to rotation. This proves the threshold and uniqueness for three shared bits.

Adding any extra occupied position to any such triple, or adding an exclusive position, strictly increases the degree at the rotation maximizing that triple. Thus at its entrance no triple can carry extra positions. The three-mark orbit is line-even since g≥4 leaves some position unused.

## The named cubic read

In the empty-exclusive block substitute Z=XY. For 3 dividing g the orbit is the trace, from F_(2^m) to F₂, of the cubic relative norm from F_q to F_(2^m). There are exactly m distinct cyclic monomials. Otherwise the rotation period is g and the bit is the full field trace of Z^E, where E has the three displayed occupied positions. At F32 one may take positions 0,1,3, i.e. Tr(Z^11). These formulas identify the coefficient entering at the threshold, not its blindness for all observers. In particular the lower-degree one- and two-carry strata can still grow at the same degree; no total-dimension claim is made.

This is a finite degree and incidence statement. Degree-30 retractions and integral descent are separate problems.
