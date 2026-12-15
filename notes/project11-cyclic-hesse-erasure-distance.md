# Exact erasure distance of a cyclic Hesse bank in characteristic two

Extend [the nine-point Hesse digit bank](https://github.com/eliottcassidy2000/math/blob/4fa57b776d5b3b66393802418319f76b17310e02/research/project11_q4_hesse_chart_seven_secant_rigidity.md) and [the cyclic clean rigidity result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/603d02ea46b314c785884398935933ce07f2bf12/sources/fermat-project11-hesse-rigidity-seven-mixed-secants.md). Let n≥5 be odd and let the residue field k have characteristic two and contain a primitive nth root. As in those notes, fix the three coordinate sides. The n² mixed residuals at the first unknown digit have the form
```
g(i,j) = A_i + B_j + C_(i+j),   i,j in Z/n.
```
Renaming the C indices accounts for the sign in the secant label. The word space has dimension 3n−2. Its minimum distance is exactly n, and **its only minimum support shapes are a full row, full column, or full cyclic diagonal i+j=constant**.

Thus the full mixed read bank can lose any n−1 named secants without losing first-digit reconstruction or all-depth rigidity; with n omissions it loses rigidity just on those three types of complete lines. A complete line omission admits an actual all-depth deformation: multiply only the corresponding side parameter by a nontrivial unit reducing to one. This is a marked incidence claim in the cyclic three-side chart, not a higher-order exterior-lift classification.

## Proof of the minimum-support claim

It suffices to classify binary words. The incidence generator has entries in F₂, so decompose the coefficients of a k-word into binary components. If a nonzero word has support of size at most n, each nonzero component shares this bound; once the binary claim holds all components with nonzero support must be on the very same full line.

Suppose first a binary word has a zero row and zero column. Translate their indices to zero. Eliminating A and B from those conditions leaves the normalized word
```
g(i,j)=f(i)+f(j)+f(i+j),  f(0)=0.
```
Its zero rows are exactly H={i: f(i)=0 and f(j+i)=f(j) for every j}. This is the subgroup of periods of f (taking j=0 gives f(i)=0). The word factors through the quotient of odd order m, and the support size scales by |H|². For a nonzero word, m≥3. On the quotient there is exactly one zero row.

Work now in the quotient, with k_1 the number of ones of f. The sum of row i is f(i), since m is odd and the other two sums cancel. Hence each of the k_1 odd rows has at least one one; each of the other m−1−k_1 nonzero rows has at least two.

- If k_1≤m−3, this gives at least m+1 ones.
- If k_1=m−2, the two zeros are {0,b} with b≠0. Row b has two ones; row −b has m−2 ones, since translating this two-point zero set by −b changes just two sites. The other m−3 odd rows contribute at least one each. Total: at least 2m−3, greater than m for m≥5.
- If k_1=m−1, every nonzero row has m−2 ones. This again gives more than m for m≥5.

For m=3 the minimum is at least two. If n≥5 and m=3, |H| is odd and at least three, so 2|H|²>n. For m≥5 the proven quotient bound also gives more than n in the original chart. Thus **a word of weight at most n cannot have both a zero row and a zero column**.

If every row is nonzero and the weight is at most n, every row contains exactly one one. Since the row sum of g is A_i plus a constant, A_i is constant. If no column is zero, the same argument makes B constant, giving a single full cyclic diagonal. If a column is zero, its equation with A constant forces C constant, giving a single full column. If all columns are nonzero instead, exchange the row/column roles. A full line is attained by changing one side digit. This exhausts the shapes.

## Rigidity consequence and checks

The kernel of the full word map consists of the two constant-family gauge directions: if the word is zero, the normalized f above is an additive map from an odd group to a characteristic-two additive group, and is zero. The field dimension stated above follows. At any unit lift stage, the same first-digit matrix governs the next correction after the frame is fixed, so full rank after the designated omissions iterates at all depths. For n=3 do not extrapolate: Poincaré's distance is two, and the smallest failed masks are pairs from one difference class, not full rows.

The usual fixed-bank distance interpretation gives correction of e wrong residual answers and s erasures whenever 2e+s<n in the full n² read bank, with equality failing in the worst case. This is not a claim that n² is the fewest reads with repetition. A clean all-depth certificate still needs only 3n−2 suitably placed secants, as in Fermat's cyclic construction.

Reading connections: the [affine deletion-kernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/affine-deletion-kernel-and-compound-rank.md) is the same avoidance principle with different supports; the [hidden-lift comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) explains why fixing the side frame before two projections matters; the [punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) prices global reuse, not the support of a single bad word. The related [unsafe-subspace bound](https://github.com/eliottcassidy2000/abstract-structures/blob/23814e0d7dac0fe4c1b88c6a191bf1c7571f37fa/abstract-concepts/unsafe-subspace-sharp-noisy-certificate.md) shows how changing the allowed read bank changes the Gilbreath fault problem.

Binary advance check: normalized Gray enumeration for n=3,5,7 finds minimum weights 2,5,7, with 9,15,21 minimum words, respectively. The general argument also handles composite odd n.
