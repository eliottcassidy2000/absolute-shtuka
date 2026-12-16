# Fixed field and fixed coefficients, but quadratic growth in return height

On the [exact progression](https://github.com/eliottcassidy2000/math/blob/ff43e5b6b417c9028b499cc4b30800a2ac41c366/research/octavic-rational-positive-fourth-lifts-fixed-seven-support.md) put beta_n=(X(T+2nG)+6)/4. The [common-field result](https://github.com/eliottcassidy2000/math/blob/47033791845356c9ea8f48f8463d2b1f645de6c7/research/octavic-rational-fourth-lifts-single-marked-field.md) fixes the named field itself, not only its discriminant. The same rational coefficient vector (1,1,−7,−7) works throughout.

With the convention hat h(P)=lim_j 4^(-j) h(X([2^j]P))/2, one has

    h(beta_n) = 8 hat h(G) n² + O(1),
    #{n : h(beta_n)<=H} = sqrt[H/(2 hat h(G))] + O(1).

Indeed a fixed invertible fractional-linear map changes rational logarithmic height by a bounded constant (apply the triangle inequality to its integral matrix and to its adjugate). The [Weil-to-canonical height comparison](https://doi.org/10.1016/j.jnt.2005.03.001) gives h(X(P))=2 hat h(P)+O(1), uniformly in P on this fixed curve. The torsion point T drops out of the canonical quadratic form, leaving hat h(T+2nG)=4n² hat h(G). The generator is nontorsion so the constant is positive. Counting lattice indices in the two bounding intervals with squared radius (H±C)/(8 hat h(G)) proves the count, using injectivity of the progression.

Thus no height bound based only on the named field, the coefficient vector and the exponent is possible at exponent four for this chart. This supplies a cutoff test for proposed generalizations of the released exponent range; it says nothing negative about estimates with the released lower bound N>=7. Unbounded height does not require varying either the coefficient-prime support or the underlying marked field.
