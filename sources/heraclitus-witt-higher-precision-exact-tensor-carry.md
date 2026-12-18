# Higher Witt precision splits for composition, not for tensoring

18 December 2026. This extends the [ambient weight-window blocks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4919d7b8f19a552cac1c3ccbdb036a883e58f9b/sources/heraclitus-original-witt-filtered-frobenius-kernel-blocks.md)
and the [exact joint-kernel calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02a2b79880a6803d492cd1664d2cd7525bc87d86/sources/witt-strict-window-exact-annihilator-and-joint-kernels.md).
The new distinction is between an algebra section for compositions of
operators and a coalgebra section for their action on products.

## Source anchor

The upstream [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md#the-p-th-power-of-a-witt-derivative-is-the-next-level)
still points to the same shift. In the pinned original archive,
[M36453:69–78](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78)
defines the universal addition substitution w073250 and coefficient
operator D_I. The important fact here is that the exponent s is an
arbitrary natural in
[M62172:94–104](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L94-L104),
not just 1: (D_(s e_(l,j)))^p = D_(s e_(l,j+1)) before the terminal
coordinate. Compare w402816 on homogeneous composition just below
it, and the pth-power terminal statement
[w802741](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L48-L54)
in the universal exponential. This note uses the actual source
operators, but does not change or build the Lean proof.

## 1. Exact composition tower

Let K be an infinite field of characteristic p, R the polynomial
ring in the Witt coordinates x_v=(x_(l,j)), 0<=j<d_l, and let

    H_r = K[y_v]/(y_v^(p^r) : v),   A_r = Hom_K(H_r,K),   r>=1.

The additive Witt law gives H_r its Hopf structure: p^r powers of
the addition polynomials are zero in the two truncated factors.
A_r acts on R by D_I for all exponents 0<=I_v<p^r. Set

    t_(l,a) = D_(p^a e_(l,0)),    0<=a<r.

As a *composition algebra* one has

    A_r = K[t_(l,a) : l,a] / (t_(l,a)^(p^d_l) : l,a).

Indeed, write each box coordinate exponent I_(l,j) in base p
with digits i_(l,j,a)<p. The corresponding operator monomial
product of D_(p^a e_(l,j))^i_(l,j,a) expands in the box-dual basis.
Its leading ordinary-order term is D_I times a unit; every other
term has strictly lower ordinary order. To see this, use the
linear part (sum of the copies of each coordinate) in the iterated
Witt coproduct. The leading multinomial coefficients are
nonzero modulo p since the additions of the digits have no carries.
Equivalently their product is product_(l,j,a) i_(l,j,a)! modulo p.
Higher ordinary-degree terms of the coproduct can affect only a
functional of lower ordinary order. The source shift identifies
D_(p^a e_(l,j)) with t_(l,a)^(p^j). At the last coordinate
D_(p^a e) is an ordinary Hasse partial derivative and its pth
iterate is zero: the p equal blocks of size p^a produce a carry
in the multinomial coefficient. The box functionals act faithfully
on the unrestricted R by testing at x=0, so these identities
identify the composition algebra itself.

The injections A_r -> A_(r+1) preserve the named old generators.
They have a compatible composition-algebra retraction given by
sending t_(l,r) to zero.

There is also a higher-precision version of the ambient block
basis. Put C_r=K[x_v^(p^r)], b_r=product_v x_v^(p^r-1), and
T_r=wt(b_r) using the original weights p^(j+1-d_l).
Then C_r⊗A_r -> R, m⊗a -> m a(b_r), is a graded isomorphism
with reversed operator grading. For completeness: C_r is fixed
by the truncated action; the top operator monomial is a nonzero
multiple of the dual of b_r by weighted homogeneity and the
triangular leading term; evaluating it on b_r gives a unit.
Modulo the positive-weight ideal of C_r, this proves injection
because any nonzero ideal meets the one-dimensional socle.
Equal finite dimensions, graded Nakayama, and equal free ranks
over C_r give the isomorphism. In particular the strict weight
cutoff N keeps exactly the basis elements satisfying

    wt(m)+T_r - sum_(l,a) u_(l,a) p^(a+1-d_l) < N.

This is a formula for the same ambient module at additional
precisions, not an assertion about the arithmetic certificate subspaces.

## 2. The tensor carry, and its exact rank

For the action on a product Q R, the coproduct of operators is
dual to *ordinary multiplication* of probe monomials in H_r.
Consequently for any coordinate v and k<p^r one has

    Delta D_(k e_v) = sum_(i=0)^k D_(i e_v) tensor D_((k-i) e_v).

This rule is different from the Witt-composition rule. At the next
digit let m=p^r and choose f in A_(r+1) with f(y_v^m)=1.
After removing the two terms f⊗1 and 1⊗f, project the two dual legs
to the span of the pure v-coefficients of degrees 1,...,m-1.
The projected matrix at (i,j) is f(y_v^(i+j)).
It has 1 on i+j=m. It may have terms on either side for arbitrary f.
For a normalized **single-digit lift** f=D_(m e_v)+g with g in A_r,
the entries with i+j>m are zero: the new term is supported exactly
at m and the old term has coordinate exponent strictly less than m.
Thus after reversing the column order the matrix is triangular
with all diagonal entries 1, whatever old correction g is made.

It follows that the reduced coproduct of every such lift has
tensor rank at least m-1. The plain coefficient operator realizes
that bound, since its displayed coproduct has exactly m-1
interior summands. For p=2, r=1 the obstruction is the single
D_(e_v)⊗D_(e_v) carry. For p=3, r=1 the two products pair
exponents (1,2) and (2,1). The statement is about old corrections
to a specified new generator, not about arbitrary changes of
several higher-digit generators at once.

This obstruction is stronger than incompatibility of the chosen
retraction. In positive dimension **no coalgebra retraction**
A_(r+1) -> A_r exists for the canonical inclusion. Dualize: such
a retraction would give an algebra section of H_(r+1) -> H_r.
A lift of y_v is y_v+h with h in (y_w^m : w). Its mth power is
y_v^m + h^m = y_v^m != 0 in H_(r+1): h^m=0 because
m^2=p^(2r) >= p^(r+1). But y_v^m=0 in H_r, a contradiction.

So separate digit blocks suffice for composition and scalar
visibility. Tensoring sees a carry of exact rank p^r-1 in a single
coordinate. An absolute comparison compatible with tensor products
cannot simply move the composition-algebra projection to the tensor
side. This is an obstruction within the finite Witt model, not a
claim against an absolute-shtuka construction that keeps the carry.
