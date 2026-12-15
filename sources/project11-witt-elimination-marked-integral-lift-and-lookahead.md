# Project 11: what Witt elimination preserves, and what an integral lift would cost

## Source trace

The linked [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/README.md) distinguishes byte-for-byte recovery of the original import tree from a translated Lean build. Its standalone teaching result still assumes elimination and uniform prime selection; the [project-11 reading integration](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Integration/Elimination.lean) maps the elimination branch back to the original declaration names. No Lean replay is claimed here.

The fixed object through the key determinant step is a polynomial \(g_0\) in **one** quotient with a weighted monomial basis. [P.M31342's box remainder](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/Elimination/BoxRemainder.lean) supplies the unique normal form over a general commutative coefficient ring. [P.M78287's determinant step](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/Elimination/Q/QuotientMonomialBasisAndDeterminantBounds.lean) uses the normal forms of \(g_0\) times the named basis monomials as the columns of its left-multiplication matrix. It takes their **joint** algebra norm. The proof compares the resulting determinant with \(\mathcal N(q)\mathcal N(g_0)=M^{\mathrm{rank}}\) on that same quotient. It does not assemble the norm from independently chosen local diagonal values.

The next two comparison operations are distinct:

- [P.M81542](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/Elimination/S/SingleHigherWittCoordinateElimination.lean) removes a chosen higher coordinate, paying \(2\delta\) in the derivative-ideal threshold. [P.M21694](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/Elimination/I/IteratedHigherWittCoordinateElimination.lean) repeats on level-downward-closed supports all the way to level zero with one fixed original \(Q\), and a further \(\delta\) to get threshold \((2rm+1)\delta\). It keeps membership in the derivative filtration of that original \(Q\); it is **not** preserving each intermediate polynomial.
- [P.M63074](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/Elimination/W/WittEliminationScalarDescent.lean) brings the polynomial back from the algebraic closure by choosing **one** coefficient functional nonzero on a marked coefficient, applying it to *all* coefficients, and commuting that same functional through the Frobenius lift and derivative-ideal membership. This is linear descent over the specified characteristic-\(p\) field. It is not a uniform adelic choice of functional, or a height bound on a simultaneous integral lift. [The downstream prime-selection transfer](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/P/PrimeSelectionTransfer.lean) has its own cardinality and height estimates; it should not be silently replaced by this descent.

In the linked [Collatz routing paper](https://github.com/anotb/collatz-density/blob/e2506e612ad0d5487cf78c55e98f13b6e1a47a91/additive-routing/collatz-routing.tex), the marked Fourier estimate controls bounded functions of the total waiting time rather than only the unmarked means. Its concatenation law retains the exact translation before forming the law of continuations, and the routing theorem bounds the actual integer size using total halvings. That is a useful pattern for a separate integral diagnostic: keep the lower-coordinate mark on one normal-form operator, and price a stable lift and its size there. Neither result supplies the other's comparison.

## Exact finite integral diagnostic for the monic box step

Let \(G_i=X_i^{a_i}-F_i\) over \(\mathbb Z\) have pure-power leading monomials with positive integral variable weights \(w_i\), and assume every term of \(F_i\) has strictly lower weight. Fix a cutoff \(W\) and a marked subset of the variables. Let \(U_W\) be the free module of monomials of weight \(\le W\) using only marked variables, \(V_W\) the free module of admissible box monomials at the same cutoff, and \(A_W:U_W\to V_W\) the normal-form map using all the \(G_i\).

Because the monomials in each \(F_i\) have lower weight, the triangular basis consisting of products of \(G_i\)-powers with box monomials is unitriangular over **every** coefficient ring, and bounded remainders commute with reduction. This gives one base-change-compatible comparison operator. But its *kernel on the marked variables* need not commute. Over \(\mathbb Z_p\), write the nonzero Smith entries as \(p^{e_1},\ldots,p^{e_R}\), with unit factors absorbed. For every \(n\ge1\),
\[
0\to(\ker A_W)/p^n(\ker A_W)\to
\ker(A_W\bmod p^n)\to
\bigoplus_{i=1}^R \mathbb Z/p^{\min(n,e_i)}\mathbb Z\to0.
\]
The extra summands are precisely the \(p^n\)-torsion of the comparison cokernel. This follows directly on the one-dimensional Smith coordinates, or from the exact kernel sequence for reduction.

There is an exact stopping criterion for a fixed mark modulo \(p^n\). For an extra Smith coordinate \(c_i\bmod p^n\), being liftable as a kernel vector to precision \(n+\ell\) requires and suffices that
\[
c_i\equiv0\bmod p^{\min(n,\max(0,n+\ell-e_i))}.
\]
Indeed at the larger precision a lift has to satisfy \(p^{e_i}c_i'=0\bmod p^{n+\ell}\); the displayed condition is exactly when it can be adjusted by a multiple of \(p^n\) to do so. Thus **exactly \(e_{\max}\) extra levels** (zero if there is no torsion) distinguish genuinely persistent marks from finite-only ones, uniformly in \(n\). For sharpness, on a coordinate with exponent \(e_{\max}>0\) the nonzero class \(p^{n-1}\bmod p^n\) survives through \(n+e_{\max}-1\), but not through \(n+e_{\max}\).

**Same field model, arbitrarily different lift cost.** Take \(G_X=X^2-p^sY,\ G_Y=Y^2\) with unit variable weights, \(W=2\), and mark just \(X\). Then \(1,X,X^2\mapsto1,X,p^sY\) on the fixed box. The marked relation \(X^2\) vanishes mod \(p^n\) for \(n\le s\) and is not an integral relation at this cutoff. Every \(s\ge1\) has the exact same mod-\(p\) generators and marked remainder operator. Thus even a complete field-level calculation of that operator cannot determine the extra depth \(s\). This example is an integral diagnostic, not an identification of the lifted project-11 generators.

## Same-frame height payment

Let \(B=\max(1,\max_i\|F_i\|_1)\) for the ordinary integer coefficients and let \(\Delta>0\) be a lower bound on the weighted drop in any substitution. The normal form of a monomial of weight \(w\) has coefficient \(\ell^1\)-norm at most \(B^{\lfloor w/\Delta\rfloor}\), since each replacement lowers weight by \(\Delta\) and increases the sum of absolute branch coefficients by at most \(B\). This bound uses the same variables and cutoff, not a separately chosen archimedean model.

Let \(D_R\) be the positive gcd of the nonzero maximal minors of the full rank-\(R\) integer comparison, with \(D_0=1\). Then
\[
\sum_p e_{\max,p}\log p
\le \log D_R
\le R\lfloor W/\Delta\rfloor\log B .
\]
The first inequality follows from \(v_p(D_R)=\sum_i e_{i,p}\). The second follows by choosing any nonzero \(R\)-minor and bounding its determinant by the product of the relevant column norms; one may use each selected column's actual weight. Thus a bound on the normal-form rewrite coefficients would buy a uniform total precision budget at all marked primes. The source-facing next check is to find those actual **integral** coefficient lifts and their common-frame size bound, or to show the arithmetic argument never asks for this stronger lift. The field proof, this finite theorem, and the proposed global comparison are three different claims.
