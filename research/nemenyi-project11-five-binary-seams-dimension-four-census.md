# Five binary seams have a new dimension-five exception

The [five-field-seam theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/13c713d60fd687e071f3f01f91ef7d5cfa3f41db/abstract-concepts/witt-five-field-seams-cross-ratio-rigidity.md) gives localized dimensions four and eight on five field lines in F_16². Five pairwise transverse **binary** four-spaces in F_2^8 can instead have dimension **five**. This occurs even with noncommuting graph maps, and does not require imposing a Frobenius action.

Normalize the first three named spaces to the vertical axis, horizontal axis and graph of I. The two remaining spaces are graphs of A and B, where A, B, A+I, B+I and A+B are invertible. Encode each 4-by-4 matrix by its four binary columns as hexadecimal nibbles, least significant column first. An explicit noncommuting witness is
```
A = 0x5842,  B = 0x326d.
```
Its five punctured spaces have 75 points. The evaluations of the 93 squarefree monomials of degrees 0 through 3 have rank 70 there, so the degree-at-most-four pinned supported space has dimension five. This is not linearly equivalent to any five field lines: ambient linear changes preserve the Boolean degree and punctured support dimension.

## Complete ordered census in dimension four

For the normalization above there are five conjugacy types of A: the companion matrices of the three irreducible quartics; the companion of (x²+x+1)²; and the direct sum of the two equal irreducible quadratic companions. Indeed A and A+I invertible excludes both linear factors, leaving precisely these rational canonical forms. Simultaneous conjugation on A and B preserves the evaluation rank. The table gives counts per representative, separating commuting and noncommuting B:
```
A         dim4 noncom/com    dim5 noncom/com    dim8 noncom/com
3842        1555 / 13             0 / 0             0 / 0
9842        1555 / 13             0 / 0             0 / 0
f842        1555 / 13             0 / 0             0 / 0
5842        1568 / 0             12 / 4             0 / 0
c832        1500 / 72            60 / 15            0 / 1
```
Their conjugacy class sizes are 1,344 each for the irreducible quartics, 1,680 for the cyclic square, and 112 for the direct sum (centralizer orders 15, 12, and 180). Across all ordered normalized (A,B) the totals are 9,132,480 of dimension four, 35,280 of dimension five, and 112 of dimension eight. Of the dimension-five pairs, 26,880 do not commute. These count ordered graph maps, not distinct configurations modulo a permutation of the seams.

## Replay

For each representative above, iterate B as integers 0 through 65,535, discarding it unless all five invertibility tests pass. For each nonzero x in 1,…,15 put (0,x), (x,0), (x,x), (x,Ax), (x,Bx) onto the support in five labeled blocks. A column is evaluated by XORing the matrix columns selected by the bits of x. Encode a point in eight bits, and a monomial with occupied-bit mask s by the test (point AND s)=s. For all s with popcount at most 3 form the resulting 75-bit evaluation rows and eliminate by XOR. Bin the nullity 75−rank by whether AB=BA.

The rank test is exact by Boolean duality: summing the product of a degree≤4 and a degree≤3 polynomial over eight bits always gives zero, and the complementary binomial counts give equality. Restrict the lower-degree evaluations to the punctured support; the kernel is precisely the requested localized patch space. Whole-line constants with XOR zero give a four-dimensional subspace throughout, so dimension five certifies a nonconstant patch without any assumptions about repair objectives or integral descent.
