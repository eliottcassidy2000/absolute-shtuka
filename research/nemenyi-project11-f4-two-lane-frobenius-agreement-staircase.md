# Exact Frobenius agreement at the cheap packed cutoff

For a set retraction F_4²→F_2² let D bound the total degree of every reduced fiber indicator. Count a source point as agreeing when its image equals the image of its coordinatewise square. The maximum agreement is exactly:
```
D ≤ 2   no retraction
D = 3   4/16
D = 4   4/16
D = 5  12/16
D ≥ 6  16/16
```
Thus nonlinear transport improves agreement at degree five but **cannot improve it at either cheap cutoff**. The degree-five endpoint agrees with the [general one-monomial agreement law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/51d1492c326eefcab24aca315605cb356a19e571/research/shannon-project11-witt-nonlinear-frobenius-one-monomial-threshold.md).

## The obstruction at degree four

At D≤4 a fiber indicator omits x³y³, x³y² and x²y³. Expanding point indicators 1+(x+a)³ and 1+(y+b)³ shows that the corresponding three coefficient constraints are, respectively, that the fiber has even size and that the sums of its x and y coordinates vanish.

Each fiber contains one target fixed point. The other source points form six Frobenius pairs. Call a pair *split* if its two points are sent to different fibers. For a single fiber the number of split points in it is odd, because the full size is even and each intact pair contributes two points. Apply coordinatewise relative trace to the two coordinate-sum constraints. A fixed point or an intact pair contributes the zero trace vector. Each split point contributes a **nonzero** trace vector in F_2² (the simultaneous zero trace locus is exactly F_2²). A fiber therefore cannot have exactly one split point. Its odd number of split points is at least three. Across four fibers this requires all twelve nonfixed source points to belong to split pairs. Hence only the four fixed points agree.

## Attainment and weighted extension

Degree three is attainable by [packing x+αy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md). Degree at most two is impossible by the smallest-fiber degree bound, or the [exact weighted minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4668f32e265d166ce763de1767fc12074c61f634/research/nemenyi-project11-witt-packed-two-weight-phase-transition.md). At degree five only parity of the sizes remains. Each fiber needs at least one split point, so at least two pairs split. Split the pair with x=0 and both y nonbinary between (0,0),(0,1); split the pair with x=1 and both y nonbinary between (1,0),(1,1). Assign all four remaining pairs intact to (0,0). The fibers are even and exactly two pairs split. Assign all pairs intact for full agreement at degree six.

For arbitrary positive weights a≤b on x,y, the same argument gives agreement 4/16 from the first feasible degree min(3b,2a+2b) up to (but excluding) 3a+2b, then 12/16 up to 3a+3b, then full agreement. The two-pair construction has even cardinality in **every** x-slice of every fiber: the split point and the fixed point have the same x, and the four intact pairs, all assigned to one label, contribute four points at each nonbinary x. Consequently its whole y³ coefficient polynomial vanishes. All remaining monomials have weight at most 3a+2b even for highly unequal weights.

## Exact finite check

The twelve nonfixed points each choose one of four labels. Encode the fiber of each label by its twelve-bit mask, with the unique corresponding fixed point added. For each of the 4^12 disjoint covers, XOR the coefficient arrays of its point indicators and take the largest degree among its four fibers. The numbers with exact maximum degrees 3,4,5,6 are respectively 2,254,2,094,848,14,682,112, summing to 4^12. Counting intact pairs in those covers reproduces the four agreement maxima. This is a finite point transport statement and does not require additivity or imply integral descent.
