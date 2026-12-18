# Three-coordinate binary Witt corner: the sharp storage bound

Extend the [two-coordinate corner bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/743a31eac5c5da608d2b3c8eaf65acc062c513f3/sources/witt-binary-two-coordinate-diagonal-sharp-all-quotients.md) by one coordinate. Let K have characteristic 2 and L=2^a. Any quotient of B=K[x,y,z]/(x^L,y^L,z^L) retaining x^(L−2)y^(L−2)z^(L−2) has dimension at least (L−1)^3, attained by the named (L−1)-box. Thus the optimal dimensions at the 2→4 and 4→8 steps are 27 and 343, even with nonmonomial relations. The proof needs only the corner and so also gives the sharp size of a quotient retaining all the first Frobenius diagonal carries.

## Dual reduction

A functional taking the corner to 1 is represented in the top-coefficient perfect pairing by a polynomial g with [xyz]g=1. It suffices to bound rank of multiplication by g. Pass to an algebraic closure (ranks do not change). Its least-degree term h has degree at most 3 and its principal ideal embeds in the associated graded ideal of g. If deg h≤2, a leading monomial generates an ideal of dimension at least (L−2)L² when L≥4, already above the target. The case L=2 is trivial. Otherwise h is a homogeneous cubic with [xyz]h=1. In characteristic 2 this coefficient transforms by the determinant under linear coordinate change (reduce modulo the squares), and the truncation ideal is preserved because L is a power of two.

A repeated linear component gives h=ℓ²ℓ' and has zero squarefree coefficient. Three linear components with nonzero squarefree coefficient are independent and give the normal-crossings monomial directly. In all other cases pick a smooth point of the curve on a nonlinear component, off the other components. Its tangent line cannot be a component. Put the point at [1:0:0] and the tangent at y=0. After scaling, write

    h = x²y + xQ(y,z) + C(y,z),
    Q = a y² + c yz + b z²,    c ≠ 0.

The leading x²y in lex order x>z>y yields L(L−1)(L−2) independent positions in the ideal: all its surviving monomial multiples have distinct leading terms in B. We need L−1 more.

## Tangency supplies the missing positions

If b≠0, x^(L−2)h in B has leading monomial x^(L−1)z². Its z-multiples give one new position in each of the homogeneous output degrees L+1,…,2L−2; none is divisible by x²y. We get one more in degree 2L−1 by perfect-pairing symmetry. Specifically the ideal dimensions of h in output degrees e and 3L−e are equal, since multiplication by h is self-adjoint for the top pairing of degree 3L−3. The monomial ideal (x²y) has the same symmetry. The excess in degree L+1 therefore also occurs in degree 2L−1. This gives L−1 extra positions.

If b=0 then Q=yQ₁. Because the tangent is not a component, C(0,z)≠0. In B,
    
    (x^(L−2) − x^(L−3)Q₁)h
      = x^(L−2)(C − Q₁Q) − x^(L−3)Q₁C

has leading term a nonzero multiple of x^(L−2)z³. Its surviving multiples with y=0 give 2(L−3) new positions, more than enough for L≥8. For L=4, the new positions occur in degrees 5 and 6. Pairing sends the degree-5 excess to degree 7, giving exactly the required lower bound of three extra positions.

Thus rank(g)≥L(L−1)(L−2)+(L−1)=(L−1)^3. The bound uses the tangency defect and a dual degree, not a monomial presentation of the quotient. The [contextual carry quotient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/576c950a1d8be41956ec81f9e5c4b8ea699d4457/sources/riemann-witt-contextual-carry-quotient.md) fixes a whole coefficient read; here only one corner must remain nonzero and all other read values can vary. Multiplication by a plane cubic in this box is related to the [characteristic-2 cubic Hilbert–Kunz function](https://scholarworks.brandeis.edu/esploro/outputs/journalArticle/The-HilbertKunz-Function-of-a-Characteristic/9924086655501921), but the estimate above does not require its formula. This is a finite probe quotient theorem, not a claim about the global Lean comparison.
