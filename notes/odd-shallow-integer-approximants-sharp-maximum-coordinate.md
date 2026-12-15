# Sharp leading maximum coordinate at the minimal odd-slip widths

The [exact positive energy spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ab430b19e156fdc005c1c0c1c68bbb75fb747fe/notes/odd-shallow-integer-approximants-minimum-quadratic-energy.md) can be attained with asymptotically equal absolute coordinates. If E ranges through the allowed positive energies, the smallest possible maximum coordinate at width N=8 (P₁=0) or N=16 (P₁=P₃=0) is
```
 sqrt(E/N) + O(E^(1/4)).
```
The square-root leading coefficient is exact, not merely the exponent. In the congruence problem set E=2^t for large t; any larger energy has at least as large an RMS lower bound.

**Proof for N=8.** Put R=sqrt(E/8) and let M be the largest positive odd integer at most R. Then W=(E−8M²)/4 is a nonnegative even integer, and E−8M²<32R. Represent W by [four squares](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/SumFourSquares.html#Nat.sum_four_squares), add two zeros, and split the six terms in triples such that each triple has even coordinate sum. Indeed there are 0, 2 or 4 odd terms, and one can place respectively 0|0, 2|0 or 2|2 odds. For a triple (a,b,c) of even coordinate sum, map it to
```
 (a+b+c, a−b−c, −a+b−c, −a−b+c)/2 .
```
This is an integral sum-zero block of four entries with squared norm a²+b²+c². Let w,v be the two blocks. Use the eight odd entries M+2w_i and −M+2v_i. They sum to zero and their squared norm is 8M²+4W=E because both correction blocks have sum zero. The largest absolute entry is at most M+2sqrt(W) ≤ R+sqrt(32R). The lower bound R is simply RMS.

**Width 16.** Apply width eight at energy E/2 and append its exact negative. The cubic vanishes as well and the bound scales to sqrt(E/16)+O(E^(1/4)).

**Boundary.** The integer approximants change with t. No fixed nonzero integer packet can make the square moment vanish outright. A signed bank with cancelling external weights need not pay this positive energy; negative coordinate values in this construction are not negative weights. This provides an archimedean calibration for these particular local moment widths, not a bound in the released Roth selector or a cross-prime height theorem.
