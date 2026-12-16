# Sharp modular erasure with several specified torsion components and a free remainder

Continue the [strict modular-only complete-clock erasure problem](complete-clock-genuinely-modular-winding-sharp-erasure-price.md). Now require b distinct surviving components with exact positive winding gcds r_1,…,r_b, each r_j≥2. Let all **other** components be unrestricted. This is a different optimization from requiring the *whole* board to have vanishing winding modulo r. It has a phase transition: spare vertices can be better spent on a separate unrestricted clock.

Set R=sum_j r_j and m_i=n_i−R. Feasibility requires m_i≥0 for all i. The maximum retained edge count is C plus the largest of the following scores:
```
C = M R + sum_i [ binom(m_i,2) + m_i*m_(i+1) ].
all extras join torsion components:    3 sum_i m_i − min_i m_i*m_(i+1)
proper subset S of labels joins:      3 sum_(i in S) m_i − sum_(i|i+1 crossing S) m_i*m_(i+1).
```
The empty subset is allowed and gives zero. The formula depends on the sum of the prescribed orders, not their distribution among the named components. Subtract the maximum retained count from the original number of edges to get the deletion budget. If a cut-score computation is wanted instead of subset enumeration, force a chosen label outside S and solve the resulting weighted binary cycle problem (only the previous label decision and then the closing interaction are needed). Minimize the deletion bill over the forced labels and the all-joined option.

## Proof

Each designated component can be given phases modulo r_j by its winding gcd. Its integrally winding cycle visits every lift label on the r_j M-clock, hence it needs at least one vertex per lift label. Restore all compatible edges inside the designated components. They now contain a simple r_j-turn cycle by taking one point from each lift label, and all their windings remain multiples of r_j, so their winding gcd is exactly r_j even after this restoration. Merge all unrestricted vertices into one free group and restore all its edges. This changes no designated component and only adds edges.

For this optimization each original class has r_j mandatory phase buckets for each designated component j and one unrestricted bucket with minimum zero. Each mandatory bucket has lower bound one. At a maximum, strict convexity of the within-label edge count under transfer between any two buckets implies that all m_i extras of label i lie in *one* bucket. Cross-label terms are affine during such a transfer. Thus every class has just two strategic possibilities: extras go to the unrestricted group, or extras go to a single phase of one designated component.

The reserved vertices contribute M R edges. Extras among themselves have the within-label constant sum of binom(m_i,2), and a seam can retain their full m_i*m_(i+1) if the buckets at the two labels are compatible. Each extra placed in a torsion bucket retains exactly three additional edges to reserved vertices: one within its label and one on each neighboring side. A free extra retains none of these. At a seam across S and its complement, the extras cannot connect, so the full seam bonus is lost. For proper S every run of joined classes is a path; choose one designated component per run and align phases through it. Thus no seam bonus inside S is lost, nor inside the free region. For S all labels, one seam of extras must fail if all m_i>0: otherwise the same component and aligned phases go all the way around against its nonzero phase shift. Choose a minimum-product seam for that failure, assigning all extras to one designated component and aligning everywhere else. If a width vanishes, the lost bonus can be zero. These constructions attain each score.

## Uniform case: the packing switches once

If m_i=m for all labels, a proper nonempty S loses at least two seam bonuses and at least one class's three-edge reward relative to the all-joined reward. It never beats all-joined. Therefore the exact optimal bonus above C is max(0,3Mm−m²). For 0<m<3M put every extra in a torsion component; for m>3M put every extra in the separate unrestricted clock; at m=3M both strategies tie. The split illustrates why the minimum ambiguity budget and all lifted coordinates cannot be understood just from the individual torsion orders.

This is exact for complete marked comparison graphs, not an arithmetic gluing theorem.