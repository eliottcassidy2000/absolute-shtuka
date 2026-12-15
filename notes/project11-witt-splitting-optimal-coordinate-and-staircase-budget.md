# Project 11: optimal coordinate and staircase budgets for the Witt splitting chart

The released number-field reduction has **one primitive element**, not a free choice of local generators after selecting the prime. In pinned Project 11, [M78569/w631426](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78569.lean) constructs \(\theta,f,\Delta,\mathrm{co}\), then calls the rational selector with the avoidance multiplier that includes \(\Delta\). [M20639/w299814](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M20639.lean) uses the Bézout relation for \(f,f'\) to split the residual polynomial, Hensel lifts its roots, and inverts \(\Delta\) to evaluate the integral elements. [M51803/w911264](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M51803.lean) uses the resulting normalized power matrix for a weighted polynomial-submodule comparison. These are source statements, not a fresh Lean replay. This note isolates how much of the **splitting chart** survives when a single coordinate cannot separate the branches.

## Sharp number of residue coordinates

Let \(K\) be a number field, \(p\) an unramified prime, and
\[
 A=\mathcal O_K\otimes\mathbb Z_p,\qquad
 A/pA=\prod_{f\ge1}(\mathbb F_{p^f})^{m_f}.
\]
For \(r\ge0\), the following are equivalent:

1. There are \(r\) integral elements of \(\mathcal O_K\) which generate \(A\) as a \(\mathbb Z_p\)-algebra.
2. The same number of residual coordinates can separate all geometric branches of \(A/pA\).
3. For every \(f\), \(m_f\le N_{p,r}(f)\), where
\[
 N_{p,r}(f)=\frac1f\sum_{e\mid f}\mu(f/e)p^{re}.
\]

A tuple in \(\mathbb F_{p^f}^r\) determines a quotient of \(\mathbb F_p[X_1,\ldots,X_r]\) with residue field \(\mathbb F_{p^f}\) precisely when it has full Frobenius orbit length \(f\). Two such tuples give the same maximal ideal precisely when they are in the same orbit. The Chinese remainder theorem gives surjectivity onto the entire product precisely when all its chosen maximal ideals are distinct. Tuples fixed by the \(e\)-th power of Frobenius, for \(e\mid f\), number \(p^{re}\); Möbius inversion counts the full-length tuples, then divide by \(f\). Arbitrary chosen residue tuples lift through \(\mathcal O_K\to A/pA\). Choose finitely many monomials mapping to a residual basis. Their lifts form a \(\mathbb Z_p\)-basis by the unit determinant test and lie in the generated algebra. This proves integral surjectivity without passing to a closure of the subalgebra.

For \(r=1\) this is the unramified common-index-divisor criterion of Hensel (see [Khanduja and Kumar, On a Theorem of Dedekind](https://kgrc.univie.ac.at/fileadmin/user_upload/p_kgrc/Valuation_Theory/On_A_Th_of_Dedekind.pdf)). The formula prices several marked coordinates, not the degree of a different single primitive element. Finite sets of unramified primes can use the **same** global \(r\)-tuple when the inequalities hold at each, by CRT in \(\mathcal O_K\); this is existence without an adelic height estimate.

### Four branches at \(p=2\)

Take \(K=\mathbb Q(\sqrt{17},\sqrt{41})\). The integral elements \(a=(1+\sqrt{17})/2\) and \(b=(1+\sqrt{41})/2\) have polynomials \(X^2-X-4\) and \(X^2-X-10\). Each splits into two distinct roots modulo 2 and then over \(\mathbb Z_2\). Independent sign choices in the two quadratic factors give the four embeddings with four different marked residue pairs. Thus 2 is completely split, but no single integral \(\theta\) can have four distinct residue readings at 2. The primitive-power chart must exclude 2 **for every choice of \(\theta\)**: if \(2\nmid\Delta\) and \(\Delta\mathcal O_K\subseteq\mathbb Z[\theta]\), then \(A=\mathbb Z_2[\theta]\), contradicting the two-slot bound. Nevertheless \(1,a,b,ab\) is an integral \(\mathbb Z_2\)-basis, with split evaluation equal modulo 2 to the Boolean-square evaluation of \(1,X,Y,XY\). The determinant is a unit and all four branches are preserved.

The degree-\(f=2\) capacities at \(p=2\) are \(1,6,28\) for \(r=1,2,3\); they count orbits, not just distinct tuples. Direct squaring in binary finite-field models verified the formula for \(1\le f\le5,\ 1\le r\le3\), enumerating \((2^f)^r\) tuples at each pair.

## Sharp total degree in the fully split case

For \(A=\mathbb Z_p^n\) and fixed \(r\) with \(n\le p^r\), optimize over the \(r\) integral coordinates. The least \(D\) for which evaluation of total-degree-\(\le D\) polynomials spans \(A\) over \(\mathbb Z_p\) is exactly
\[
 \min\{D:\#\{\alpha\in\{0,\ldots,p-1\}^r:\ |\alpha|\le D\}\ge n\}.
\]
**Lower bound.** Modulo \(p\) every coordinate satisfies \(X_i^p=X_i\) pointwise, so reduction to bounded exponents never increases total degree. The displayed number upper bounds rank. **Attainment.** Choose an \(n\)-element downset in that bounded simplex, for instance the first \(n\) vectors in any degree-ordered listing. Use those vectors as evaluation points and the product Newton basis \(\prod_i\prod_{j<\alpha_i}(X_i-j)\) on the same downset. The matrix is triangular in any order extending coordinatewise order, with diagonal \(\prod_i\alpha_i!\), a \(p\)-unit. Lift these points to integral coordinates as above. For all \(p^r\) branches the degree is exactly \(r(p-1)\). At \(p=2,r=2,n=4\), this proves that the mixed term is necessary for the degree-two interpolation budget; separate degree-one tests cannot reconstruct all four branch values.

This is the adjustment suggested by the [marked two-half tensor atlas](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849): retain an actual unit interpolation chart, not just its size. It also gives a complementary repair to the [single scalar address of a Sierpiński staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/484217e34b23e25a3a24b841a64e1022e8cd6c29/sources/project11-weighted-filtration-sierpinski-staircase-and-degrees.md). Packing a full Boolean chart into one coordinate loses residual branches; retaining the axis labels permits a unit triangular evaluation. The present degree is a **spanning** degree of the split algebra, not a least monic annihilator degree or a bound on the source's weighted relation.

## What this repairs, and the next interface

With an integral local basis \(b_i\) constructed this way, \(E_{ji}=\sigma_j(b_i)\) is invertible over \(W(\overline{\mathbb F}_p)\). Indeed, after reduction it is the basis-evaluation matrix of the split finite étale algebra. Frobenius permutes its rows; changing basis by \(T\in{\rm GL}_d(\mathbb Z_p)\) replaces \(E\) by \(ET\), so the permutation relation and compatible reduction at every precision survive. One can define the integral norm polynomial in this basis by \(\det(m_{\sum X_i b_i})\); after splitting it is literally the product of the evaluation linear forms. Thus the **split evaluation and norm factorization** do not intrinsically require a primitive-power denominator. The Frobenius-orbit count is an address budget, distinct from the positive permutation-character budget in the [Dedekind translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md).

This does not rewrite the published Subspace proof. Its rational selector is invoked on a fixed integral coordinate box *before* knowing \(p\); a post-selection chart is not a legitimate substitute there. A global integral basis supplies a fixed coordinate box, but replacing the source still requires bounds on multiplication-table coefficients and on the transformed relation heights in M28220/M13774, and an actual checked weighted transfer. The basis-level calculation neither moves a witness between different primes nor constructs an absolute shtuka.
