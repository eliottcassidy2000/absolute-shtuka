# Cubic trace avoidance: a single smooth curve is already sharp

The [cube-root bound for two rows](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2b6d0e8d9eaf2322400e8ffd82ff802d35113b5/sources/project04-cubic-rich-lines-log-free-sharp-family-height.md) is sharp even for a **single smooth geometrically integral plane curve**, when arbitrary projective curves are allowed. A second construction gives an exponent 1/6 lower bound for a single *rational* curve of degree at most e. The sharp exponent for one rational curve is still open.

## Smooth the actual intersections, not a union of witnesses

Fix an integer H≥1. Take all distinct rational lines in the projective plane of normals of the form u·x=0, where u is primitive and ||u||∞≤H. Write these m=Θ(H³) lines as L_i=0. Every pair of independent allowable trace rows has one normal at the intersection of two of the lines. Let S be the finite set of **all distinct** intersections of at least two lines, including higher-order concurrences.

Consider the space of forms of degree m vanishing on S. Its geometric base set is exactly S. At an exterior point off the arrangement use the full product; at an exterior point on only line L_i use the product omitting L_i times a linear form not vanishing there.

At P∈S, retain exactly one of the lines through P and multiply its equation by the product of all lines *not* through P. This vanishes at every Q∈S: if Q≠P, at most one line through Q also passes through P, so there is a retained line through Q even without counting the one chosen at P. At P the product has simple vanishing. Multiply by an appropriate power of a rational linear form not vanishing at P to reach degree m. Thus the forms singular at each named P occupy a proper linear subspace. This handles arbitrary concurrency without asking that the old product itself be smooth there.

By [Bertini smoothness away from the base set](https://stacks.math.columbia.edu/tag/0FD4) in characteristic zero, a general section is smooth outside S. One can also apply this directly using the m-th degree products omitting a line: away from S their linear multiples give local first-jet separation wherever the underlying product is nonzero. Avoid also the finitely many singularity subspaces at S. Rational points in the coefficient space are Zariski dense, so a rational form in the resulting nonempty open set gives a geometrically smooth curve. It is geometrically integral: two positive-degree plane components meet by Bézout, making the union singular, and nonreduced components also violate smoothness.

Every height-H pair of independent rows therefore has its kernel on one degree-m smooth curve. This is a lower bound Ω(e^(1/3)) for one smooth integral curve, matching the existing upper bound. If desired for arbitrary degree cap e, choose H a suitably small multiple of e^(1/3). This does **not** make the curve the image of a primitive tuple of rational univariate functions: the smooth curve has positive genus once m≥3.

## A single rational witness: the elementary 1/6 lower bound

Let T_H be the distinct normals of all independent integral row pairs of height at most H. This is a finite set of rational points of cardinality O(H⁶). Choose a rational line at infinity not meeting T_H. In that affine plane, make a rational linear change so that the first coordinates a_i of all (a_i,b_i)∈T_H are distinct; exclude the finitely many slopes identifying a pair. Interpolate a polynomial P(a_i)=b_i over Q of degree at most |T_H|−1. The graph (1,T,P(T)) is primitive and parametrizes a rational curve of degree O(H⁶); it actually attains all the normal points at finite rational parameters. After swapping the coordinate frame back by the invertible rational transformation, its primitive tuple still forces a spurious common numerator factor on every height-H row pair. Hence for one rational input the optimal worst-case exponent is between 1/6 and 1/3. The smooth-curve argument does not close that gap.

## Archive connection and scope

This uses the [finite seam principle](https://github.com/eliottcassidy2000/abstract-structures/blob/main/matrix-tournament/binary-seam-syndrome-decoder.md): mark the shared contact as a named input. Each concurrence only has to survive once with first-order multiplicity, not once per incident pair. This is a projective trace-height result in a specified frame, not a global arithmetic height or descent theorem.
