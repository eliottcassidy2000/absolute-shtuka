# A pivot flag for several simultaneous marked Witt translations

[Project 11's original w247468](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L67-L101), named [exists_dualityMap in the reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b94ced414a1893f51b2353db4d3609de3b637ff7/RationalAbc/LocalEstimate/DualCharacterImage.lean), chooses one comparison map and only then quantifies over all integer translation vectors z. This is essential: independently constructed comparisons for several z would not establish a joint normal form. The original map relates the actual translations and character multiplications at strict cutoff N≤p. This note builds on the [single-vector effective pivot](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed8a4d03185cb924312de6966ddeb35884729945/research/heraclitus-witt-mixed-integer-translation-one-effective-pivot.md). The reading edition's main was checked again at b94ced414a1893f51b2353db4d3609de3b637ff7; no change is assumed.

## Statement in the capped chain model

Write C_i=p^d_i and w_i=p^(1−d_i). Let U(z) be multiplication by ∏(1+X_i)^(z_i) on the capped polynomial ring with X_i^C_i=0 and positive monomial weights w_i. Quotient by all monomials of weight ≥N. A finite marked list z^1,…,z^m can be put in the following form by invertible integral row operations on the list:

1. Choose an active row g having a slot j of maximal **remaining depth** D=d_j−v_p(g_j), across *all rows and slots*. Reduce coordinate entries mod C_i, with zero treated as inactive. Retain g. For each other row h subtract k_h g with k_h g_j≡h_j mod C_j. This is possible by maximality at the slot j.
2. Continue on the residual rows, omitting the already used slots. A pivot flag consists of distinct indices j_1,…,j_r and valuation depths a_k=v_p(g^k_{j_k}), with D_k=d_{j_k}−a_k. Remaining zero rows act as identities. The retained row list and the integers used in the elementary operations must be saved to recover the original marks.
3. Simultaneously, the adapted differences U(g^k)−1 are linearly conjugate to multiplication by X_{j_k}^(p^a_k) on the same weighted monomial cutoff. This is a filtered **linear** conjugacy, not a claim that one coordinate-ring automorphism performs all the digit splits. In particular it yields the entire simultaneous action after the recorded generator changes, not just the ranks of the individual maps.

For any nonnegative powers m_k the adapted mixed operator has rank exactly the number of retained monomials whose j_k exponent is at least m_k p^a_k for every k. Equivalently subtract the total cost Σ m_k p^(1−D_k) from the weight cutoff, and lower the corresponding digit caps by m_k p^a_k. For strict N≤p, the far caps are automatic on the shifted image labels; thus mixed rank is the strict-cutoff dimension with that total cost subtracted. For an arbitrary model cutoff retain the caps. The span of multiple such mixed images is counted by the union of the corresponding upward boxes; intersections are counted by simultaneous inequalities. For the original, rather than adapted, named actions, reconstruct the units by the saved row operations, then subtract identity if required. It is in general false that one can directly apply the adapted mixed formula to arbitrary original marks.

## Proof of the simultaneous flag

At the beginning of any step let s_i be the minimum valuation of all entries in the active list at slot i, capped at d_i. Decompose the exponent labels by their residues modulo p^s_i. These are invariant blocks for every active unit: every shift action is a polynomial in Z_i=X_i^(p^s_i) there. Within each block the cap is p^(d_i−s_i) and the weight is p^(1−d_i+s_i); the residue label only shifts the cutoff by a constant.

For the maximal remaining-depth pair (g,j), s_j=v_p(g_j) and Z_j has minimal weight. The substitution
```
Z_j' = ∏_i (1+Z_i)^(g_i/p^s_i) − 1,
Z_i' = Z_i for i≠j
```
is filtered in both directions: solve for Z_j by dividing the unit by the other factors, and use the inverse exponent to g_j/p^s_j modulo p^(d_j−s_j). That exponent is a unit. Raising Z_j' to its cap gives zero because the other slots have no larger cap. The same weight comparison shows that the inverse is filtered. The adapted first action is now multiplication by Z_j'. Every residual unit has exactly zero j component, so it is a polynomial only in the unchanged coordinates. This is the step that would fail if one merely chose two preferred single-vector pivots independently.

Apply the same operation in the other coordinates only, within each block. Later splits refine earlier residue labels and leave all previous pivot coordinates untouched. In total the block labels simply reassemble the ordinary exponent digits of the original capped monomial list: the kept pivot variable at step k changes its original exponent by p^a_k and each skipped digit is inert. Every block correspondence preserves the degree labels, even though substitutions can mix monomials of higher weights. Multiplication by the pure shifts and the cutoff ideal then give the rank, union and intersection formulas.

## Why separate Jordan profiles miss the joint effect

At p=3 take two depth-one slots and strict cutoff N=3. Compare ((1,0),(1,0)) with ((1,0),(1,1)). Every named single operator in either pair has the same ranks and Jordan profile. The sum of the two difference images nevertheless has dimension 3 in the first case and 5 in the second: after subtracting the first vector from the second, the second case generates both x and y, while the first is principal. This is a joint observable already inside the source cutoff, not a pathology of large polynomial truncations.

A second replay used seven two-vector inputs over p=2,3, including negative, redundant, and dependent-leading translations. Direct elimination of coefficient matrices agreed with pure-pivot ranks in all 784 cases (integer weight cutoffs 3,5,8,11,14,20,40 and powers 0 through 3 on each operator). For p=3, depths (2,2,1), vectors (3,1,0),(6,2,1), subtract twice the first vector to get (0,0,1). With strict scaled cutoff 14 in units of 1/3, the adapted ranks, rows and columns indexed 0 through 3, are (171,96,36,0), (145,79,28,0), (120,63,21,0), (96,48,15,0).

This reads the local marked translation algebra, much as a marked middle-index tensor carries operations absent from a list of marginal ranks. It neither supplies an integral comparison map beyond the residue setting nor identifies the geometric object or the cross-prime Frobenius and height gluing in an absolute shtuka.
