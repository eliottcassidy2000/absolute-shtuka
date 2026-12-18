# The original Witt weight window splits into exact Frobenius-kernel blocks

Source comparison, 2026-12-18. The reading edition is unchanged at
[c3a8a474](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md#the-p-th-power-of-a-witt-derivative-is-the-next-level).
This note proves a statement about the ambient polynomial module used by
the original source. It is not a decomposition of the auxiliary
certificate spaces or an absolute-shtuka reconstruction.

## Exact declaration crosswalk

- [M36453:34–51](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L34-L51):
  the weight of coordinate x_(l,j) is p^(j+1-d_l); w722469 is the
  **strict** total-weight window with all row coefficients equal to 1.
- [M36453:69–78](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78):
  w073250 substitutes x +_W y and D_I reads the coefficient of y^I.
- [M21505:93–131](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M21505.lean#L93-L131):
  w104042 lowers the strict cutoff by wt(I); v675756 restricts those same
  operators, w473058 identifies them, and w625121 compares powers.
- [M62172:91–104](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L91-L104):
  w160280 packages the restricted operators and w482457 shifts one
  coordinate operator upon taking its pth composition power.
- [M82888:74–121](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M82888.lean#L74-L121):
  w197727 iterates that shift; w248697 takes the last nonzero step;
  w612176 uses it in the top-variable-omission branch.

## Theorem

Work over an infinite field K of characteristic p, with finitely many
Witt rows of depths d_l > 0 (omit empty rows). Set R = K[x_(l,j)] and
C = K[x_(l,j)^p], and put

    b = product over (l,j) of x_(l,j)^(p-1),
    T = wt(b) = sum_l (p - p^(1-d_l)),
    A = K[t_l : l] / (t_l^(p^d_l) : l),
    wt(t_l) = p^(1-d_l).

Here t_l acts as D_(e_(l,0)) and lowers weight. For every monomial m in C
and standard monomial t^u in A, take the polynomial

    e_(m,u) = m * t^u(b).

These form a K-basis of R. Each has weight wt(m)+T-wt(t^u).
In that basis the original window W_N = w722469 is the direct sum,
over m, of the ideals of A with standard monomials satisfying

    wt(t^u) > wt(m) + T - N.

The ideals carry the indicated reversed grading and shift. In particular
the exact number of full regular A summands is the number of monomials
m of C with wt(m)+T < N, not with <= N. Faithfulness starts precisely
at N > T. For a single row, each summand is the tail ideal of a single
Jordan block of length p^d, so the formula specifies every block length.

### Proof

Let G be the product of the finite-length additive Witt groups over K.
The ideal (y_(l,j)^p) is a Hopf ideal: in the addition formulas every
monomial vanishes at x=y=0, and the pth power of each term is in the
corresponding ideal in the tensor product. Inversion and counit also
preserve it. Its quotient H is the coordinate ring of the first
relative-Frobenius kernel. It has the standard box basis 0<=I_(l,j)<p.
The dual H* acts on R by the source operators D_I belonging to that box.
This is a restricted action, not the whole Witt translation action.

Here is a basis and socle check. In any iterated coproduct each coordinate
starts with the sum of its copies and has only terms of larger ordinary
total degree after that linear term. The product of the elementary
functionals D_e with exponents I_v<p therefore has leading functional
(product I_v!)D_I, with corrections only in lower ordinary order.
These products form a triangular basis of H*. On R, w197727 identifies
D_(e_(l,j)) with t_l^(p^j). At the terminal coordinate the action is
ordinary differentiation, whose pth power is zero. The action of H* on
R is faithful before truncating, because evaluation at x=0 of D_I(x^J)
is delta(I,J) on the box. The p-adic digit basis now proves H* = A as
an algebra. The unique box monomial of maximum positive Witt weight
is the index of b. The operator product s = product_l t_l^(p^d_l-1)
has exactly that weight. In the triangular expansion no different
box functional has that weight, by independent weighted homogeneity
of the addition formulas. Hence s = c D_index(b) with
c = product_v (p-1)!, nonzero in K.

The action is C-linear: modulo (y_v^p), each (x+_W y)_v^p equals x_v^p,
by the identity at y=0 and freshman's dream. Consider the C-linear
and A-linear map C ⊗ A -> R given by c'⊗a -> c'a(b).
Modulo the positive-degree ideal C_+ this becomes A -> H, a -> a(b).
Its kernel is an ideal of A. Every nonzero ideal contains the
one-dimensional socle Ks: multiply a nonzero element by the highest
possible power of the maximal ideal that does not kill it, then take
a nonzero element of the result. But s(b)=c is nonzero, so the map
mod C_+ is an isomorphism of equal-dimensional vector spaces.
The original map is homogeneous with the reversed grading above.
All weights lie on a discrete nonnegative lattice after clearing
denominators, so graded Nakayama (or induction on weight) gives
surjectivity. Both C-modules are free of rank p^(sum_l d_l);
a surjection of free modules of the same finite rank is invertible.
Taking weights <N proves the displayed decomposition.

In each full block s has rank one, and on each proper tail ideal it
is zero. Thus the number of full blocks is intrinsic, not just the
number in this choice of basis. The action of A on a window without
any full block kills s, while any full block makes it faithful.

### Check and transfer back to the proof

For p=2 and d=2, at N=2 the two contributing C-monomials are 1 and
x_0^2, yielding Jordan lengths 4 and 2. At N=3/2 the inequality is
strict: the lengths are 3 and 1, not 4 and 2. Explicitly
t(x_0 x_1)=x_1+x_0^2, t^2(x_0 x_1)=x_0, and t^3(x_0 x_1)=1.
The x_0^2 term illustrates why simply declaring the box span invariant
would give an incorrect proof.

For the branch w612176 with the terminal variable of one row omitted,
Witt addition on the remaining coordinates is honest addition at
depth d-1, with the **old** weight scale. The branch uses some i<p^(d-1)
and bounds the drop i/p^(d-1) by 1. Its sharp uniform drop for this
last-nonzero-power operation is instead 1 - p^(1-d). To attain it,
take the product of the remaining variables in that row to exponent
p-1. Its last nonzero iterate is exactly p^(d-1)-1, since the socle
sends that monomial to a nonzero constant. When d=1 the empty product
gives loss zero. This checks the same action in another source
theorem. It sharpens a bound for that operation, not the global abc
height inequality or the dimension of the extra certificate spaces.

The earlier [socle-rank criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7db08471384c55f2cb046938a632c0ded6cd23d5/sources/heraclitus-witt-socle-rank-exact-free-summand.md)
counts regular copies from a given action matrix. Here an explicit
basis gives the full filtered ambient module, including the partial
blocks, without computing an action matrix. No fresh Lean build is claimed.
