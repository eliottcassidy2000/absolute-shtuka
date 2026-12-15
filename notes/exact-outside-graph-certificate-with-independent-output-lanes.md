# Exact outside-graph certificate with independent output lanes

A residual target outside the zero graph need not pay for a separate zero-graph read. In the non-skew chart with independently variable output rows, its exact graph count is a subset rank formula. The formula includes the vertical directions and the tilt of the target rather than only the dimension of its intersection with the zero graph.

## Finite chart

Let k be any field, P a finite-dimensional space, and D=k^b with coordinates e_j. The allowed maps f:P→D have independent output rows: f_j can be any member of a specified linear space L_j⊂P*. The certificate for a marked target S⊂P⊕D is a list of graphs of such f whose intersection with S is zero. Write
`A_j={(l(x)−e_j(y))|_S : l∈L_j} ⊂ S*`
and put `B_j=span(A_j)`. Equivalently B_j contains the restrictions of L_j on the first coordinate and the single restriction of e_j on the second. For J⊂{1,…,b} let `r(J)=dim Σ_{j∈J} B_j`, and let d=dim S. With m reads the largest rank achieved on S is exactly
`min_J [r(J)+m(b−|J|)]`.
If the total r([b])<d, no finite bank certifies zero. Otherwise the exact read count is `max_{J⊊[b]} ceil((d−r(J))/(b−|J|))` for b>0. A zero target costs zero. For b=0 only the zero target has a certificate.

## Proof and constructor

One graph contributes one covector from each A_j and every tuple of such choices is realizable. For an m-read bank create m slots of each kind j. [Rado's independence theorem](https://doi.org/10.1093/qmath/os-13.1.83), in maximum partial transversal form, says that the maximum independent partial selection from the slots is the minimum over slot subsets of the rank of their union plus the number of omitted slots. The rank only depends on which kinds occur; for each kind that occurs one may include all its slots without increasing the objective. This is the formula. To construct, take a basis of B_j from actual A_j (the constant row and its translates by a basis of L_j suffice to span). Use these finite menus, with duplicate slots. After selecting independent representatives, fill each unused slot by any allowed row. This works even over F₂ and does not treat the affine rows as arbitrary points in their linear span.

For example, if every L_j=P*, put X=pr_P S and Y=S∩D. Any nonempty J gives rank dim X plus the rank of the selected coordinate forms on Y. Omitting b−|J| coordinate forms cannot reduce this rank below d−(b−|J|). Thus the exact count for nonzero S is ceil(d/b), whether or not S is inclined. With full vertical S=X⊕D this is 1+ceil(dim X/b). With b=2, S=kx⊕ke_2, and only lane 1 permitted to see x, one read suffices: it tests x in lane 1 and the entire vertical mark in lane 2. Requiring a zero graph first would cost two.

## Integral application and limit

Work over a finite chain ring with uniformizer π. In the non-skew graph chart write the ambient lower module P⊕(B/C), with C⊂B and C[π]=B[π]. The kept chains of P have lengths l_i; assume B is presented as a direct sum of chains B_j and C=⊕C_j in those same chains (in particular C=B[π] is allowed). Let U be the intersection of all graphs, contained in the horizontal zero graph. On source chain i it equals π^{t_i}P_i, where t_i is least with π^{t_i}B[π^{l_i}]⊂C. Quotient by U on the ambient horizontal side. For an arbitrary marked submodule T, take S=(T/(T∩U))[π], embedded in the resulting ambient socle. A family intersects T exactly in T∩U iff its residual graph tests have zero kernel on S: any nonzero finite π-primary residual submodule has nonzero socle.

Each matrix coefficient from source chain i to B_j can be chosen independently in B_j[π^{l_i}]. After reduction by C_j and evaluation at π^{t_i−1}, its image is zero or the full one-dimensional socle of B_j/C_j (ignore zero target chains and t_i=0 source chains). Define L_j to be the span of exactly those source socle coordinates for which the image is nonzero. Thus the preceding affine row theorem applies, with all row and column choices lifting jointly to permitted ring maps. This specializes the [residual-socle reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/883dabdbb0f1eda12cffde968e549dd9c95354d1/notes/socle-sized-certificates-for-deterministic-common-mark-cuts.md) and complements the [zero-graph target formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dee62a4d34ca20bbeccf5709f70114df4412f4ea/notes/arbitrary-target-certificate-count-via-two-matroids.md). A skew quotient or a non-diagonal C can couple output lanes; replacing coupled rows by independent slots is not justified. This is a finite certificate theorem, not an identification of the released carrier or an absolute descent.

## Small replay

Over F₂ with dim P=b=2, enumerate the 67 subspaces of P⊕D and, independently, the five subspaces of P* at each output lane. Discard targets on which all rows together leave a nonzero kernel. For each of the remaining 1,493 cases, enumerate the intersections reachable after m graphs (start at S, intersect with each possible single-graph kernel in each step). The first m yielding zero agrees with the formula in every case. Counts by minimum 0,1,2,3 are 25, 1,100, 364, 4. In this enumeration it is essential to include inclined subspaces, not just the horizontal and vertical banks.
