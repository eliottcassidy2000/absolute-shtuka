# The first Roth Witt carry needs exactly one radicial lane

The [ordinary head obstruction](project11-roth-powered-head-sector-vanishes-on-value-graph.md) rules out the most literal common head recursion, while the [Roth three-carrier source map](project11-roth-three-carriers-and-prime-field-descent.md) distinguishes the fixed form from its p-local Witt witness. Here is a minimal *first higher layer* for the actual graph relation \(Z=F(X,Y)\) in [M05058:23–28](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M05058.lean#L23-L28) and [M75506:30–36](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L30-L36). This computes the first two graph coordinates, not their membership in a smaller terminal filtration.

## One genuine extra degree of freedom in the symbolic chart

For an integral polynomial \(F\) define the carry polynomial
\[
 C_F(U,V)=\frac{F(U^p,V^p)-F(U,V)^p}{p}\in\mathbb Z[U,V].
\]
The two Witt ghost coordinates give the graph identity over characteristic p:
\[
 Z_0=\bar F(X_0,Y_0),\quad
 Z_1=\overline C_F(X_0,Y_0)
       +\bar F_X(X_0^p,Y_0^p)X_1+\bar F_Y(X_0^p,Y_0^p)Y_1.
\]
Indeed the second ghost of the output is \(Z_0^p+pZ_1\) and the second ghosts of the inputs are \(X_0^p+pX_1,Y_0^p+pY_1\). Integer constants have the same integer ghost in both slots; expanding mod \(p^2\) proves the formula integrally before reduction. It also accounts for coefficient carries, not just the addition carry for a three-term form.

At Witt depth \(n\ge2\), set \(H_X=X_0^{p^{n-1}}, H_Y=Y_0^{p^{n-1}}\), \(U_X=X_1^{p^{n-2}}, U_Y=Y_1^{p^{n-2}}\), and \(U_Z=Z_1^{p^{n-2}}\). These are the powered coordinates of normalized weight 1. Then
\[
 W=U_Z-\bar F_X(H_X,H_Y)U_X-\bar F_Y(H_X,H_Y)U_Y,\qquad W^p=\overline C_F(H_X,H_Y).
\]
Thus only one carried coordinate is needed after the named powered heads and input tails. The weighted polynomial \(\overline C_F\) has ordinary degree pd when \(F\) is homogeneous of degree d (unless the carry vanishes); the retained W has normalized weight d. No arbitrary splitting of the individual monomial carries is used.

## Exactly when the extra lane can be eliminated

For nonzero \(\bar F\) over a perfect field \(k\) of characteristic p, \(\overline C_F\) is a pth power **iff** all monomials of \(\bar F\) have the same pair of exponents mod p. To see this, write \(f=\bar F\); differentiation before reducing gives
\[
 \partial_X\bar C_F
 =f_X \bigl( (X f_X)^{p-1}-f^{p-1}\bigr)
\]
and likewise for Y. When \(f_X=0\), all X-exponents are 0 mod p. Otherwise, for this derivative to vanish, \(Xf_X/f\) must be a root of \(t^{p-1}-1\) in the rational function field, hence a single nonzero element of \(\mathbb F_p\); the monomial coefficients say exactly that all X-exponents lie in that residue class. Repeat for Y. Both derivatives vanish exactly for \(k[X^p,Y^p]\), the subring of pth powers. Replacing \(F\) by \(F+pG\) changes \(\overline C_F\) by \(\bar G(X^p,Y^p)\), so this criterion depends only on the reduced form. In the powered chart it changes W by the base-coordinate term \(\bar G(H_X,H_Y)\).

A positive-degree squarefree binary form with both endpoint coefficients nonzero never meets the exponent-class criterion: the two endpoints force residues zero in both coordinates, and otherwise this would make the whole form a pth power, contradicting squarefreeness. These good endpoint primes are available under the [same Roth exclusion-height budget](project11-roth-powered-head-sector-vanishes-on-value-graph.md). Thus the extra W cannot be a rational function of \(H_X,H_Y,U_X,U_Y\). Taking a partial derivative in the corresponding head coordinate proves nonmembership in the pth powers even after adjoining the independent input tails. The polynomial \(T^p-\overline C_F(H_X,H_Y)\) is then irreducible over the head-and-donor rational function field, so the generic extension degree is **exactly p**. This is inseparable multiplicity, not p distinct labels or p distinct points (on perfect-field points Frobenius is a bijection).

For a first check, \(F=X+Y\) at p=2 gives \(C_F=XY\) mod 2. In powered coordinates the single missing term squares to \(H_XH_Y\), which is not a square rational function. The example only illustrates the chart; the criterion above applies to the good-reduction forms of the source.

This is a source-specific local candidate for what to preserve: a weight-d carry with a named pth-power relation and stable changes under coefficient lifts. The degree-p extension is precisely why the full symbolic first higher layer need not fit the common ordinary head chart. It still does not prove that this one carry suffices for the released nonvanishing witness, or supply a global affine lattice with a uniform height bound.
