# Sharp Witt terminal-elimination cutoff and a divided-power chain

## Source edge and revision

The reading edition advanced by three commits from 7ee24672196b364ffd8dbf0ba420613e912143a8 to [c3a8a4741ea9b063875c8935547df19f3f39c0c7](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/c3a8a4741ea9b063875c8935547df19f3f39c0c7). The compare has only one changed file, [RATIONAL_ABC.md](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md): the new text explains composition of the first Witt derivatives. Independently matched the coordinate index and read these original bodies in the pinned Dec. 14 Project 13 archive:

| Reading name | Original declaration | Content |
|---|---|---|
| deriv_single_pow_p_eq_next | [P.M62172, w482457, lines 95–104](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L95-L104) | Same coefficient index, next coordinate; composition, not output Frobenius |
| power at level i | [P.M82888, w197727, lines 74–78](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M82888.lean#L74-L78) | Iteration raises the composition exponent to p^i |
| terminal-coordinate step | [P.M82888, w612176, lines 90–121](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M82888.lean#L90-L121) | Pick the last nonzero iterate; every ordinary first partial in the chosen slot vanishes. Lines 51–72 preserve omission of the top coordinate and kill its derivative on this subspace. |

This is a source reading, not a new Lean build. The following sharpenings are independent algebra, not claims in the checked declarations.

## A single cyclic chain over the partial-constant ring

Work in characteristic p with one slot of d coordinates x_0,…,x_(d−1), or treat untouched slots as parameters. Let D_i be the coefficient of the first power of the i-th additive Witt coordinate. D_i is a derivation. Triangularity of Witt addition gives D_i x_j=0 for j<i and D_i x_i=1, and the usual weight of x_i is p^i. Hence D_i lowers weight by p^i (only the chosen slot is graded). Writing D=D_0 and q=p^d, the verified source identity gives D^(p^i)=D_i. Also D^q=0, since D_(d−1) is just the ordinary top-coordinate partial and its p-th composition vanishes.

Set C=K[x_0^p,…,x_(d−1)^p], Q=product x_i^(p−1), and c=((p−1)!)^d in K. For untouched slots enlarge C by their polynomial variables. Then
```
D^(q−1) Q = c ≠ 0.
```
Indeed, express q−1 in base p and apply D_(d−1)^(p−1) first, then down the slot. Once higher variables are gone, D_i acts exactly as the ordinary partial with respect to x_i. In the terminal-elimination declaration for a slot of depth d+1, Q from the first d levels is top-free. This shows that the theorem’s p^d−1 maximum possible last-nonzero iteration genuinely occurs. With the source normalization of the lowest weight to p^(−d), the maximal weight drop in that step is therefore exactly 1−p^(−d).

Stronger: the normalized elements e_j=D^(q−1−j)Q/c for 0≤j<q form a C-basis, with D e_j=e_(j−1) and D e_0=0. To verify the basis, first reduce mod the ideal of the x_i^p. That quotient has exactly one monomial at each weight j in [0,q−1], using base-p digits as exponents. D preserves this ideal since it kills each x_i^p. The reduction of e_j is nonzero because D^j e_j=1; it has weight j. Over C, e_j equals a nonzero constant times the monomial of weight j, plus C-linear terms in monomials of smaller weight. The transition matrix is triangular with unit diagonal entries up to rescaling. Consequently every D^a has rank max(q−a,0) over C, and cotorsion does not obscure the cutoff: the image and kernel are coordinate direct summands in this basis. Tensoring independent slots gives a box of such chains, not one longer chain.

The residue algebra modulo x_i^p has products e_i e_j = binom(i+j,i)e_(i+j) if i+j<q, and zero otherwise. For the first case, use the quotient's one-dimensional weight space and apply D^(i+j); Leibniz leaves exactly the term using i derivatives on e_i and j on e_j. For the second case there is no such weight. Thus multiplication there vanishes precisely at base-p carries (including overflow); this need not hold before quotienting. Checked 5,200 ordered products over p=2,3,5,7 against a separate ghost-component recurrence for D x_j, in depths up to five for p=2, three for p=3 and two for p=5,7.

The overlap with [dyadic Gilbreath fingerprints](https://github.com/eliottcassidy2000/math/blob/67c8e279093afa80f3e828ec11d8eb8b3b195d3b/research/heraclitus-gilbreath-cap-two-dyadic-prefix-rank.md) is an exact digit-level algebra comparison: mod 2, the binomial entries are selected by the same submask test. The underlying actions are different, though: the collar's Pascal transfer counts paths through open gates, while the Witt operator is a nilpotent derivation on a polynomial ring in characteristic p. Neither the chain nor the residue product provides a mixed-characteristic transport functor. Nor does the example claim sharpness after imposing further global interpolation constraints.
