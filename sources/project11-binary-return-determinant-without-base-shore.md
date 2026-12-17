# A determinant keeps the marked Horner return without a chosen starting shore

The [binary tournament transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bb59d6daf6701adc3b4dc7cd0d6b34c5f35f002/sources/project11-binary-tournament-horner-integral-transport.md) uses an ordered cycle of shores to store an integer matrix C using only binary cross edges. Keep the forward-edge mask, but forget which shore starts the cycle. The **whole cyclic determinant**, unlike the whole cyclic trace, recovers det(I−sC) with no division by the number of shores or by two. There is one extra determinant to remove: the unsigned digit transport. This is not an invariant of the bare tournament.

Let T be the adjacency matrix of the forward-mask graph (not of the complementary reverse directions). Let h be the number of shores. On every four-vertex block the rows of the small-entry binary lift occur in equal pairs, so T factors through the direct summand of pair-constant vectors. Call its restricted matrix T₂. Then det(I−tT)=det(I−tT₂), by extending that primitive summand to a basis (or using rectangular Sylvester). In coordinates (x,y) for the two values, each weight w transfers by |w| times the identity if w≥0 and |w| times the swap if w<0.

The sum x+y defines a surjective integral quotient. Its kernel consists of pairs (z,−z), and the restriction there transfers by w. The induced quotient transfers by |w|. This is an exact short sequence even mod 2: no division by two is used. The quotient is split over the underlying lattices, not necessarily equivariantly. Taking determinants gives
`
det(I−tT) = det(I−tT_signed) · det(I−tT_abs).
`
The two factors are cyclic block matrices. For any cyclic rectangular circuit with forward blocks A_i, eliminating h−1 identity diagonal blocks over Z[t] shows that its determinant is det(I−t^h A_h⋯A_1) on any starting shore. Equivalently solve forward and close the last block equation. For the given Horner circuit the two return matrices on the D-coordinate shore are C and |C| entrywise: the unsigned digits reconstruct the magnitudes. Thus
`
det(I−tT) = det(I−t^h C) · det(I−t^h |C|).
`
If only the forward-mask graph is named, the second factor can also be computed as det(I−tT_abs) directly on the local sum coordinates, without any distinguished starting shore. It has constant coefficient one, so division of formal series is integral and valid over every residue ring. Reindex t^h to s and use the logarithmic derivative only afterward. This recovers all trace returns exactly, hence the scalar toll and directional Smith data, at primes dividing h or 2 as well.

**Scope.** We retain the forward-mask graph, the four-vertex contrast pairs, and the number h. We do not promise reconstruction if those are integrated into the bare tournament adjacency, and this identity does not produce the terminal Witt witness. The gain concerns the lost starting-shore mark: simply pooling trace multiplies by h, whereas subtracting the unsigned quotient multiplicatively and reading the determinant first avoids that loss.
