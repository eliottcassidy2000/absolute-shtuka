# Exact Smith factors of a matched angular Fourier flag at depth three

The [matched-flag determinant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5601bb464c3e966a10ba3c7324e5ceafeca0780/sources/scalar-angular-balanced-higher-rank-determinant.md#individual-frequency-flags) can be upgraded to the full Smith list at depth t=3, in the **Fourier-marked** lattice. Let r≥2, p odd, and 1≤j≤p−2. Work over O=Z_p[ζ_p] with uniformizer π=ζ_p−1. The p^(r−1)-square flag block of the unscaled kernel F_3^j has π-Smith exponents
```
g + i_1 + ⋯ + i_(r−2),  each repeated p times,
g = (r−2)(p−1) + p−1−j,  0≤i_a≤p−1.
```
For r=2 the empty sum contributes one exponent with multiplicity p. For r=3, p=5, weight one gives **7,8,9,10,11 each five times**; weight three gives **5,6,7,8,9 each five times**. Their determinant valuations in p-units are 225/4 and 175/4, recovering the prior examples.

## The hidden Fourier block one level earlier

Normalize the two residue directions of the flag to e_1 and e_2 by paired changes of basis. Parent coordinates at depth two can then be written
```
x=(1,p a,p U),        y=(p b,1,p V),
a,b∈F_p,              U,V∈F_p^(r−2).
```
The parent condition is a+b=0 mod p, and when it holds the scaled pairing at depth three is (a+b)/p+U·V, with the quotient of a+b computed using the fixed integer representatives. Thus the flag has p independent pieces, indexed by a and paired with b=−a.

Use as the tangent-frequency basis on each fiber the actual vectors v_ξ(u)=ζ_p^(ξ·u), with no normalization factor. A kernel entry before transforming is η(c+α·u+β·v), where η=ω^j and β is a nonzero form. Summing the matched input against it groups p^(r−2) equal terms per value of β·v. It gives the output Fourier vector times p^(r−2) times the Gauss sum of η (at the fixed nonzero frequency), times ζ_p^(±kc). The Gauss sum has π-valuation p−1−j. The part of c coming from (a+b)/p is a removable unit on each piece. The remaining factor ζ_p^(±k U·V), with k a unit mod p, is exactly the full additive Fourier matrix of F_p^(r−2), not a new angular matrix. This uses only permutations and unit changes after the Fourier-marked lattice has been chosen.

For one additive coordinate the matrix is the Vandermonde on ζ_p^0,…,ζ_p^(p−1). Change to successive Newton products ∏_(v<i)(X−ζ_p^v), a unimodular change. In column i every entry has π^i, and after dividing it out the triangular evaluation matrix has diagonal units. Thus its Smith exponents are 0,…,p−1. Tensor r−2 copies and include the scalar p^(r−2) times the Gauss sum to obtain the formula.

The determinant refines to an exact Smith list on a specified Fourier flag at this depth. It does **not** say that the rational tangent-frequency basis splits the original angular integral lattice, nor that the original marked erasure thresholds equal these factors. For depth four and above the parent condition couples a+b to U·V at a nonzero residue depth; the direct integral block argument above no longer applies as stated.
