# How many choices of increments survive a cheapest joint support?

[The single-test matching count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ee32e23db49f51cc13ddba6868122ab39838d86/research/minimum-residue-repairs-matching-supports-exact-count.md) gets every nonzero increment once an optimal support is known. For several marked tests this is no longer true, but there is a sharp finite-field lower bound. This complements [the joint matching budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7172e340b11e665eb21caac26e805f7a75e3d59f/research/hadamard-shared-gluing-joint-edit-matching-budget.md).

Let S be an inclusion-minimal successful support, with every nonzero residue allowed at each of its s sites. Fix one successful assignment and select one witnessing minor per rank test. Write P for their determinant product in the increment variables, let D=deg P, and let k_j bound its degree in site j. In raw submatrix tests, k_j is at most the number of chosen minors containing the site; each occurrence contributes at most one. The following bound applies to fixed affine left/right transports as well because a single coordinate changes the transported matrix by a rank-one map.

Reduce P to individual degrees <q via X_j^q=X_j to obtain the canonical polynomial representing its values on F_q^s. This cannot increase total or individual degrees. By minimality, setting any site to zero leaves fewer than s changed sites and cannot pass all tests, for *any* other increments. The restricted canonical polynomial is therefore zero, by interpolation on the full field grid. Thus the reduced P factors as

```
P_reduced = (product X_j) H,
deg H <= D-s,     deg_j H <= b_j = min(k_j,q-1)-1.
```

The polynomial H is nonzero at the original witness. On the nonzero grid of size L=q-1, it vanishes exactly where this *particular bank of witness minors* fails; any point where it survives is successful for the full rank tests. If X^a is the lex-leading monomial of H, the number of passing assignments is at least product_j (L-a_j). To see this, take the leading coefficient in the first variable; at each tail tuple where that coefficient survives there are at most a_1 roots, and induct on the number of remaining variables. Consequently a witness-free lower bound from the degrees alone is the minimum of the same product over integer 0<=a_j<=b_j, sum a_j<=D-s. In particular the support succeeds for at least product_j (q-min(k_j,q-1)) choices, always at least one. With k_j=1 everywhere this recovers the single-test conclusion.

Sharpness for the uniform bound: for fixed k<q place k scalar tests on each site, asking that its digit be nonzero and avoid k-1 other distinct field elements. No site can stay at zero. Exactly (q-k)^s nonzero assignments pass, from a degree-ks product. More generally choose a_j+1 scalar exclusions on each site to realize the footprint product without changing the named support; padding the list with repeated tests cannot improve the count. The theorem bounds increments on one fixed minimal support, not the number of distinct optimal supports, and does not construct Frobenius descent.
