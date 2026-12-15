# Sharp two-coordinate fault protection for the free ternary defect chart

Start from the [fixed-pencil chart with independent overlaps](https://github.com/eliottcassidy2000/absolute-shtuka/commit/669d99277cb9a807860dcfa8abfe08de6075f9f0), and contrast the [two-secant Hesse banks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1772b0af4c19cdb09482d8ae626219c7633882ed), where the named symbols already have relations. Here the defect symbols are free. Fix a finite field with more than two elements, and let each fixed read involve at most two of n named free scalars. For **every n≥12**, the exact fixed-bank price against one erroneous reply is **ceil(3n/2)**, achieved by distinct two-coordinate reads.

## Lower bound: a single mark can change

Every one-coordinate input change must change at least three read replies. Thus each coordinate occurs in at least three read supports. Counting at most two supports per reply gives ceil(3n/2). This argument is for a fixed bank, not an adaptive lower bound.

## Upper bound: cut detection plus three marked cycle products

For even n=2m, use an m-prism, two disjoint m-cycles with corresponding vertices joined. It has 3m distinct edges and is 3-edge-connected: a cut splitting both horizontal cycles crosses at least four cycle edges, splitting one crosses at least two cycle edges and one rung, and splitting neither but separating the layers crosses all m rungs. Read x_i−x_j along each edge, except place a unit twist x_i−a x_j with a≠1 on one edge of each of three edge-disjoint squares. Such squares may use rung pairs (0,1), (2,3), and (4,5). Use a=−1 for the ternary fixture.

If a difference input has nonempty proper support, at least three crossing edges report nonzero, regardless of twists. If all its coordinates are nonzero, then in each selected square at least one edge reports nonzero: otherwise multiplying the edge ratios would force the product around the square to be 1, contrary to its unique twist. The squares are edge-disjoint, so again at least three replies change. This establishes distance three.

For odd n, begin with the prism on n−1 vertices, subdivide any edge outside the three distinguished squares, then join the new vertex to any old vertex other than the two original endpoints. A cut splitting old vertices has at least as many crossing edges as its old cut, and a cut isolating only the new vertex crosses three. The three twists are unchanged. The bank now has ceil(3n/2) edges and the same distance.

## Three different units of account on the pencil chart

- For **120 free scalar reports**, think of one chosen scalar direction per overlap: exactly **180** pair-supported scalar reads. The other coordinate of each overlap is not thereby recovered.
- For the **192 free scalar reports** once the graph–pencil overlaps are trusted: exactly **288** pair-supported scalar reads. With arbitrary linear combinations the previous answer was 198.
- For the **240 free scalar reports** of the complete chart: exactly **360** pair-supported scalar reads. Alternatively, a bank of **180 pair-supported vector reads** (one two-coordinate defect vector per overlap, and one faulty vector reply) recovers all 120 vectors, using the same prism componentwise. Two scalar-symbol faults in two different vector replies are not covered by that guarantee.

Untwisted differences alone would forget the constant vector. One twist pins it for reconstruction; three edge-disjoint twists protect the mark from one faulty report. This is the named-comparison analogue of distinguishing an anchored quotient read from an unanchored comparison, not a Witt gluing or Lean-source theorem.
