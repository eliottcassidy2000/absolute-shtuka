# ERH box source audit: exact trace-dual coordinate constants and a sharp shear test

Reading edition [#859, Guides/ERH.md](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/10115fa5af282c628f263df4827dec2cad3f5c08/Guides/ERH.md) traces the two distinct fields `cover` and `house`. In the original [Project Zeros P.M90161:33–40](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M90161.lean#L33-L40), w905586 asks for a representative with coordinates bounded on the ideal norm scale, while w952809 compares the coordinates of every element to its house and conversely. In [P.M43925:16–54, 75–82](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M43925.lean#L16-L82), w110590 passes through the standard integral basis and sums absolute matrix entries; w434060 uses a triangle inequality for the reverse map. In [P.M12782:200–289](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M12782.lean#L200-L289), w654130 reduces ideal-basis coefficients by remainders and w212793 then makes a basis change. These are existence estimates. The following replacements and obstruction are independent consequences in ordinary number-field Minkowski space, not an independent replay of the ERH proof.

## Sharp house-to-coordinate constants

For a number field L, let H(x)=max over embeddings |σ(x)|, let ω_j be an integral basis, and let d_j be its trace dual, characterized by Tr(d_j ω_i)=δ_ji. The smallest constants in

    |coord_j(x)| ≤ C_j H(x)  (all x in O_L)

are exactly C_j=Σ_σ |σ(d_j)| counting both embeddings of each complex pair. The reverse inequality H(x)≤D Σ_j |coord_j(x)| has exact D=max_j H(ω_j). Thus the simultaneous `house` constant can be taken to be max(max_j C_j,D) and cannot be reduced for these two norms.

Indeed, coord_j(x)=Tr(d_j x). On the real Minkowski space under the unit house constraint the real embedding entries independently range in [-1,1] and the complex-pair entries range over independent unit discs. A real sign and a conjugate complex phase at each place make all summands attain the trace-functional norm in the same direction. Rational vectors in an integral basis are dense in this real space. Clearing denominators does not change the norm ratio, so the optimum on the actual integral lattice is the same supremum. For the reverse inequality, the triangle bound is attained by a basis vector of maximal house. An automorphism τ replaces d_j by τd_j and only permutes embeddings; both exact constants are twist invariant for this literal basis conjugation.

## The representative bound can be centered, but cannot forget its coordinate basis

Given any ideal basis b_i, express x=Σ_i t_i b_i in the real Minkowski space. Subtract the nearest integer to each t_i, not the floor, and use y=x−Σ round(t_i)b_i. This is a representative of the same class. Its house obeys

    H(y) ≤ (1/2) max over σ and sign choices |Σ_i ε_i σ(b_i)|
         ≤ (1/2) max over σ Σ_i |σ(b_i)|.

The first expression is the exact supremum on the real centered basis parallelepiped: a convex norm reaches its maximum on a vertex. It need not be the covering radius of the lattice. If the source supplies d basis elements each of house ≤C Nm(a)^(1/d), this improves the same remainder construction from dC to dC/2 before any coordinate comparison. No change to the ideal or finite residue test is needed.

A basis-free replacement of the coordinate cover on the same scale is false even in one fixed field. Take L=Q(i), m≥1, b=m+i, N=m²+1 and integral basis (1,b). In ordinary real coordinates x+iy, the first basis coordinate is x−my; therefore C_1=√N, C_2=1 and D=√N. For the ideal a=(q b), q≥1, the basis vectors q b and q i b have (1,b)-coordinates (0,q),(-qN,qm). The exact ideal lattice is qN Z × q Z in the marked coordinates. Hence the smallest uniform max-coordinate radius is **floor(qN/2)**, while the ideal norm scale is q√N. For even q the normalized radius is **√N/2**, growing linearly in the shear while the field, discriminant and trace rank never change.

On the other hand nearest Gaussian rounding gives H(y)≤q√N/√2 on the same ideal, by rounding x/(qb) in the two ordinary real lattice coordinates. Across all Gaussian ideals its universal constant 1/√2 is sharp already for a=(2) and x=1+i. Thus a small-house representative cannot in general make the marked coordinate constant bounded independently of the basis: the lower bound applies to every representative. The coordinate-cover constant in the Gaussian sheared basis is sandwiched between √N/2 and √N/√2. This measures genuine growth, not slack in the source's sum-of-entries bound.

**Scope.** The house is max complex absolute value, not logarithmic Weil height; the norm scale here is ideal absolute norm. Both statements use the named integral basis. This supplies a sharp local chart comparison and a lower test for `cover`, not an estimate uniform over arbitrary shtuka frames or a new proof of ERH.
