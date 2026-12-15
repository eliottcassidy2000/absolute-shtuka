# Joint rank of the Project 11 Witt cuts on a Cartesian top-digit grid

This extends the [one-point precision converse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c24e41659fb1ede9c17906b368f9bb63c840f5fd/sources/heraclitus-project11-exact-marked-precision-converse-20261215.md) in a different direction: computing the rank of **simultaneous** tests inside a finite menu. It is a consequence of the original source definitions, not a Lean check of this new statement.

## Exact source edge

[M28137:203–209](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M28137.lean#L203-L209) equates membership in the translated cut with the vanishing of all coefficients of translated weight at most γ (the Hasse-style reads). [M44118:242–269](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M44118.lean#L242-L269) verifies evaluation, translation composition, and dependence only on truncated Witt points. [M28137:42–60](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M28137.lean#L42-L60) gives the digit weights, and [lines 161–169](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M28137.lean#L161-L169) show that translation preserves each nonnegative upper weight cap.

Move the common base point to zero. Choose some of the top retained digits, at most one per Witt coordinate, and vary them independently through finite sets T_i of distinct field elements. All untapped digits of the translation are zero. These are literal shifts X_i ↦ X_i+a_i in that chart: in the integral universal Witt addition polynomials, adding a vector with all lower entries zero changes only the top retained entry, by ordinary addition. To see this, compare the successive ghost polynomials over the torsion-free universal ring; induction fixes the lower entries and the last equality cancels the common factor p^j. The resulting polynomial identity specializes to characteristic p. Translating the whole construction back to any common base point preserves each upper cap. This does not permit replacing different lower digits by independent shifts.

## Exact formula

Let U be a finite monomial menu cut out by nonnegative upper weights, with any mix of strict or weak caps. Write a monomial as X^e Y^b, with Y the untouched variables. In the lower cut, let λ_i be the weight of X_i and μ(b) the weight of Y^b; all weights are nonnegative. Write m_i=|T_i|, nonzero. The rank of the combined linear map that extracts all reads of translated weight ≤γ at each point in the full product grid is exactly

    #{(e,b) in U : μ(b)+Σ_i λ_i floor(e_i/m_i) ≤ γ}.

There is no division by factorial and no restriction on the relative sizes of m_i and p. Degree cutoffs can make many listed reads redundant. For each fixed b, the kernel has a basis in the following monic coordinates:
```
g_i(X_i) = ∏_{a∈T_i}(X_i−a)
Y^b ∏_i g_i(X_i)^{j_i} X_i^{r_i},
  e_i=m_i j_i+r_i, 0≤r_i<m_i,
  (e,b)∈U and μ(b)+Σ_i λ_i j_i>γ.
```

**Proof.** Upper caps with nonnegative weights make U a downset in each exponent. The displayed monic products form a basis before imposing the final inequality: the leading exponents are the distinct e, and all other exponents are componentwise smaller with the same b. At a chosen point a of the grid, g_i(X_i+a_i)=X_i h_{i,a_i}(X_i) with nonzero h_{i,a_i}(0)=g_i'(a_i). No term with exponent j outside the lower derivative downset can contribute to a required read. Conversely, for each b group the expansion as Σ_j g^j R_j(X), where deg_{X_i}R_j<m_i. In increasing total degree of j, suppose all earlier lower-downset coefficients R_k are zero. The coefficient of X^j in the translate for j in the downset is precisely R_j(a)∏_i g_i'(a_i)^{j_i}: only k≤j contribute, strict predecessors have already vanished. Its vanishing on every a makes R_j=0 by successive one-variable interpolation. These are exactly the counted basis slots, proving the formula. End.

If the grid is punctured, cardinalities of the coordinate shadows do not replace the actual grid: at threshold zero, only degree-one and degree-two squarefree terms are needed to interpolate the four points of a 2×2 grid, but removing any corner lowers rank from four to three while both shadows remain of size two.

## Exact check and comparison

At p=3 use two depth-two Witt coordinates, move only their top entries on {0,1}×{0,1,2}, use common scaled weights (1,1,3,3) on the two low and two top variables. With weak total cap 9 and test weight cutoff 3, there are 145 input monomials, 72 nominal reads, and rank **55**. Direct elimination of Hasse coefficient matrices over F_3 matched the formula at all 16 pairs of cap in {6,9,12,15} and cutoff in {0,2,3,5}. For replay: enumerate vectors e of nonnegative integers of source weight at most the cap and vectors j of source weight at most the cutoff. At center (0,0,a,b) the (j,e) entry is ∏_i binom(e_i,j_i) c_i^{e_i−j_i}, with 0^0=1 and binomial zero when j_i>e_i. Row-reduce over F_3 and compare to the boxed count with the top exponents divided and rounded down by 2 and 3.

The [reading-edition Integration/Vanishing passage](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L145-L185) applies separate factor memberships and a terminal evaluation, not a full Cartesian grid of Hasse reads. This formula tells what a specified joint comparison would preserve. It cannot be substituted for the assembly’s terminal scalar, an unmarked Frobenius orbit, or an integral cyclotomic period module. The arithmetic constraint next worth testing is whether a genuine source stage uses enough independent marked choices to furnish the full grid.
