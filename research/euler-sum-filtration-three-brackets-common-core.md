# The flat three-chart read is the common core of the three brackets

Continue [the three-line associator](shannon-sum-filtration-three-line-associator.md). Let A,B,C be subspaces with positive two-step weights a,b,c, and fix a threshold t>max(a,b,c). Let F be the flat simultaneous read: the sum of the intersections for subsets of the three charts whose weights total at least t. A pair contributes iff its weight sum reaches t; the triple can also contribute. Write R_A for A outside the bracket B⋆C, and likewise R_B,R_C.

Then R_A is F unless t≤a+min(b,c); in that case
```
R_A = F + [A∩(B+C)],     R_A/F ≅ K/R,
```
where K/R is the symmetric three-way relation quotient in the earlier note. Moreover **any two distinct bracketings intersect in exactly F** at this threshold. In particular equal bracket ranks do not certify coherence: with equal weights w<t≤2w and three distinct lines in a plane, the three brackets have rank one, are three distinct lines, and their common flat read has rank zero.

The inner flag B⋆C can be written as the sum of its named steps: individual B and C at weights b and c, B∩C at b+c, and their pooled join B+C at min(b,c), with the ambient at zero. In meeting it with the outer chart A, the only nondistributive possibility is at thresholds where both B and C are present together, namely when the required inner weight t−a is positive and at most min(b,c). At all other positive inner thresholds the active locations are nested (one single chart and/or B∩C). Their contributions are flat. The ambient outer step at weight zero simply gives the original inner flag at threshold t; since t exceeds b,c it introduces only the eligible pair. This proves the formula for R_A. If the extra term appears, both A∩B and A∩C already belong to F. Any other summand of F is in B∩C (or in the triple); if its contribution is in A after subtracting the first two pieces then it is in A∩B∩C. Hence the intersection of A with F is exactly (A∩B)+(A∩C), giving the claimed quotient.

If either bracket is flat the intersection assertion is immediate. If A and B both have extra terms, all three pair weight sums reach t, so F is the sum of those three pair intersections. A shared coset in R_A/F and R_B/F has representatives x in A and y in B with x−y=u+v+w, where u is in A∩B, v in A∩C, and w in B∩C. Then x−u−v=y+w lies in A∩B; the coset is zero. The same argument works for each pair of outside charts.

Thus at the specified thresholds the common flat read can be recovered without identifying any of the three differing extra copies. This is a finite lattice-filtration identity, not an associator or a cross-prime descent construction.
