# Project 04: signed trace heights via flat specialization at any auxiliary prime

The [projective numerator-curve screen](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1d005e066ee13b2d430e4bd0e0f6b7a91c4387f/sources/heraclitus_project04_projective_numerator_curve_joint_trace_height.md) detects both clearing factors by avoiding the whole primitive direction image. The [temporary-prime lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ed45162b107cc9c677a8f9c93b5c7fe85ec89df/sources/project04-all-rank-trace-height-via-temporary-finite-field.md) becomes degree-only for that task if one specializes the **flat closure of the direction image**, not the coefficient parametrization.

**Result.** For an image of dimension at most m and total geometric degree Δ in a marked rational coefficient chart of dimension d, r>m joint integral traces suffice at height
```
O_{d,r,m}((1+Δ)^((d−r)/(d(r−m)))).
```
Iterating rank-one drops gives the stronger exponent
```
sum_{j=r+1}^d 1/(j(j−1−m)).
```
For a curve this is (1/(r−1)+1/r−1/(d−1)−1/d)/2. Thus two rows in dimension three cost O((1+Δ)^(1/3)) without logarithms, and in dimension five O((1+Δ)^(21/40)), versus the earlier curve-flag exponent 3/4. No coefficient-height, pole-count, or good-reduction hypothesis enters. These are upper bounds, not sharpness or descent claims.

## 1. Specialize the actual image

Let X be the projective direction closure over Q. Take its schematic closure in P^(d−1)_Z by contracting the homogeneous ideal. In each degree the quotient graded group is finitely generated and torsion-free, hence free. Therefore the projective special fibers have the same Hilbert polynomial as X. For each integral component, the closure is integral and dominates the DVR at every prime. The [fiber dimension lemma](https://stacks.math.columbia.edu/tag/0B2J) gives equidimensional special fibers of the same dimension. After base change to an algebraic closure and taking reduced supports, the sum of degrees of their components is at most the generic degree. For a union apply this separately to the irreducible components and add.

A rational row space whose reduction has full rank and whose kernel avoids this closed special fiber has kernel disjoint from X over Qbar. Indeed the intersection of the relative projective kernel and the closure is projective over Z_p. If its generic fiber were nonempty, the image would contain the closed point as well. The special fiber may be reducible, singular, or nonreduced; the argument does not ask for good reduction.

For example, (M S, M T, S+T) maps to the line x+y=Mz. At any p dividing M the specialized parametrization collapses to a single point wherever defined, and has a base point. The closure still specializes to the full line x+y=0, exactly the set that must be avoided for this argument.

## 2. The finite-field screen and the short lift

Let Y over an algebraic closure of F_p have dimension ≤m and total component degree Δ. Draw r independent uniform coefficient vectors over F_p before conditioning on linear independence. The probability that all r hyperplanes have a common point on Y is O_r(Δ/p^(r−m)) when r>m. One elementary proof is the following induction on dimension and remaining hyperplanes.

For an irreducible component Z of dimension e and degree δ, the chance a row contains Z is at most p^(−e−1): its projective span has dimension at least e, and equations over an extension impose at least as many independent conditions on rows over F_p. If the first row does not contain Z, the section has dimension at most e−1 and degree at most δ, so the remaining r−1 rows fail with probability at most C_(r−1)δ/p^(r−e) by induction. If the first row contains Z and r=e+1, use the trivial upper bound 1 for the remaining event. If r>e+1, apply the induction with r−1 rows and multiply by p^(−e−1). Both containment bounds are O_r(δ/p^(r−e)). At e=0 a point is missed by r rows with probability at most p^(−r). Sum over components. Conditioning on full row rank changes the bound by a dimension constant.

Take a prime p of order (1+Δ)^(1/(r−m)) with a sufficiently large dimension-dependent factor. Then a uniform r-plane W avoids the special fiber with probability greater than 3/4. In the inverse image L_W in Z^d the index is p^(d−r). A fixed nonzero integral vector of size ≤ε p^((d−r)/d) is nonzero mod p and belongs to L_W with probability less than p^(r−d). A union bound gives probability less than 1/4 of any vector so short, choosing ε small. Thus some W passes both tests. The index and shortest-vector bound give a full short generating set of height O_d(p^((d−r)/d)), by the packing and fundamental-parallelepiped construction in the linked temporary-prime proof (or by successive minima and a short lattice basis). Pick r of the short generators whose reductions form a basis of W. The projective kernel of their row space has the good specialization and avoids X.

## 3. Signed valuations and the flag

Write the witness in its marked basis as (U/D) B, with coprime U,D and primitive polynomial tuple B. At every ground irreducible f some coordinate of B survives at its generic point. Its projective residue lies in X, so kernel avoidance ensures some trace has the exact signed valuation v_f(U)−v_f(D). The minimum over the traces then gives both the gcd of reduced numerators and the lcm of reduced denominators. This argument also works for multivariate primitive tuples with a higher-codimension base locus, as it only tests generic points of divisors.

A linear projection with center disjoint from a projective component is a morphism whose image has dimension at most m and degree at most the original degree. For the degree assertion take a generic complementary linear section of the image, pull its linear equations back, and, if necessary, add generic source hyperplanes to meet the fibers. Consequently one can apply the direct estimate at each step j→j−1 and compose short integer matrices. The exponents sum to the claimed flag bound. For m>0, splitting a direct step a→b at c strictly improves its exponent by m(a−c)(c−b)/(a c (b−m)(c−m)); for m=0 it leaves the exponent unchanged. This compares only the stated lifting constructions, not all possible proofs.

For fixed full-rank marked local row planes, one can use the finite-transport trick from the [earlier curve flag](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1d005e066ee13b2d430e4bd0e0f6b7a91c4387f/sources/heraclitus_project04_projective_numerator_curve_joint_trace_height.md): avoid the union of inverse transported images, saturate the composed row lattice and choose a short basis, then transport to the marked congruence classes. A fixed ordered basis can then be matched by an integral change of rows invertible at those primes, with a bounded matrix. Whole-report faults use effective rank r=N−2t−h and the earlier Vandermonde packing of the clean rows, if r>m. No growing-modulus optimum is claimed.

Archive inputs: the [short-projection flag](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9f9f5bc038f6dc621e25e8b0fc00540c94d5c8a/sources/project04-elementary-flag-joint-trace-height-all-ranks.md) supplies composition; the [critical-pole tiling atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/596697b9a513afa41387c49bad865a7b6b7bad79/translations/absolute-shtuka/project04-critical-pole-nuclei-generic-threshold.md) separates a finite-field incidence set from the chosen observers; the [Smith-profile atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md) reminds us that a scalar reduction cannot replace the full local profile. The flat closure here is a bounding device for a fixed chart, not a global shtuka.

## Codimension-one sharpness for a common bank across a family

For r=d−1, the degree exponent 1/[d(d−2)] is sharp when the same row bank must work for a family of one-variable witnesses, even if each separately has primitive degree one and no denominator. This extends the [three-coordinate family lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2b6d0e8d9eaf2322400e8ffd82ff802d35113b5/sources/project04-cubic-rich-lines-log-free-sharp-family-height.md) to every dimension.

Fix a row height bound H≥1. For each independent (d−2)-tuple of integral rows of height at most H, let L be their common kernel, a rational two-dimensional space. Take a rational basis v,w and put the two polynomial vectors v+Tw and w+Tv in the family. Their coordinate gcds are 1, and their two affine charts cover all of P(L). The full family has at most O_d(H^(d(d−2))) degree-one inputs.

For any independent bank of d−1 rows of height ≤H, its first d−2 rows have a named L. Its last row cuts L in precisely one rational line. Some finite parameter of one of the two vectors gives that direction, producing a common linear factor in the d−1 projected polynomials. The correct numerator content is 1. A dependent bank can be extended by coordinate rows without exceeding H and cannot do better. Thus for total family degree S the worst-case common height is Θ_d((1+S)^(1/[d(d−2)])), by the flat-closure upper bound applied to the sum of the individual degrees. No single rational curve has been forced to pass through all these missed directions.

The same construction with r−m short rows and a projective m-plane in their common kernel also gives the sharp geometric avoidance cost for families of m-planes in codimension one. For m>1 this last observation is only for full geometric avoidance: an isolated common zero in m ground variables need not yield a divisor.
