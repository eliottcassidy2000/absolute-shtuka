# The exact augmentation toll takes a maximum over independent character blocks

Use the [exact normalized-defect algebra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6e4291b1886bb6e8e9f66d3c8bbbd01d26e605f/sources/witt-fractional-character-support-exact-augmentation-toll.md) and the [projective avoidance bound](https://github.com/eliottcassidy2000/abstract-structures/blob/f0afddf28a4ced519e67366b906ff6f9aebdfc70/abstract-concepts/fractional-witt-character-support-and-projective-avoidance.md). Fix the same fractional-critical data. For a Galois-stable nonempty character set S, let d(S) be the exponent of R/(pi^d)=O_S/J_S, so the worst attainable loss on S is a+d(S).

**Block law.** Write S as a disjoint union of nonempty sets S_i whose projective spans in K^vee form a direct sum. Then
```
d(S) = max_i d(S_i).
```
In particular one may decompose by the connected components of the vector matroid of projective directions, keeping all scalar Galois orbits on one direction together. For independent projective directions this gives the closed form
```
d(S) = max_i ( |S_i| r/(p-1) ),
```
with S_i the set of occurring nonzero scalars on direction i.

**Proof.** Choose group coordinates dual to the direct sum of spans. In the product of fraction algebras on the S_i, the normalized defect variables for block i are zero in all other blocks. Changing the generating basis of K is legitimate: the defect of a group product obeys X(gh)=X(g)+X(h)+pi^a X(g)X(h), and powers and inverses belong to the same generated algebra and ideal. Every nonconstant monomial in the adapted variables is supported in only one block (cross-block products are zero), and all block ideal elements occur. Thus the original augmentation ideal is exactly the direct sum of the individual J_(S_i) in the ambient coordinate algebra. A scalar belongs to it iff the same scalar belongs to each ideal separately. Intersecting the resulting principal ideals of R takes the maximum exponent. The usual matroid decomposition has direct-sum spans: a dependence between distinct component spans would yield a circuit crossing components; parallel scalar occurrences are treated as one projective direction for this decomposition.

**Full sharp-lattice spectrum.** The dual order lattice in the exact support theorem has Smith exponents a with multiplicity |S|-1 and a+d(S) with multiplicity one, including the case d(S)=0 when all exponents agree. Indeed J_S is full rank in O_S, and O_S/J_S is one cyclic module; thus the inclusion has |S|-1 unit factors and one pi^d. Multiplying the inclusion by pi^a and transposing the summed generator defects gives the full list. This does not assert that every lattice with support S has that spectrum.

For general supports one only has
```
max(d(S),d(T)) <= d(S union T) <= d(S)+d(T).
```
The lower bound is restriction of a vanishing polynomial. The upper is multiplication of two integral vanishing polynomials with optimal constants. Both extremes occur: independent spans give maximum, and disjoint Galois orbits on a single line give sum by the monic characteristic polynomial there.

Example: at p=5 and e=6 over a field of cyclotomic degree two, take one two-character orbit on each of two independent directions. Then a=1, r=2 and d=1; the rank-four extremal lattice has exponents (1,1,1,2). If both two-character orbits instead occupy the same direction, d=2 and the rank-four spectrum becomes (1,1,1,3). The ambient dimension of the point set alone does not capture this tradeoff. These are finite local column repair models, not global absolute-shtuka descent.
