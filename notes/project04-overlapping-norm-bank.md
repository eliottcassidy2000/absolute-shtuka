# Project 04: complementary norm failures can repair each other

The [original all-dual coefficient step](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M93769.lean#L123-L142) is interpreted in the [finite coefficient trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0983db4e125c897b2e1c1d6f244b938e0340d99/sources/heraclitus-project04-finite-coefficient-descent-profile-20261215.md). The [full-block norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d65ffb531e062d6e9805faf0c648fd572876b7d9/notes/project04-norm-packed-descent-equations-and-scalar-extension.md) fails when the block degree and the comparison degree are not coprime. That obstruction does not imply that *all* norm-based compression with those degrees fails: a norm can operate on a proper linear subspace, and several such tests can share coordinates. This uses the atlas distinction between [one marked comparison and a common retained strip](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md). It is not a claim about arbitrary scalar extensions, arbitrary polynomial equations, or a Lean build.

## One restricted norm

Let the base be F_q. Take one norm from F_(q^a), evaluated on any F_q-linear combination of r coordinates. Over F_(q^b), each factor of the tensor algebra is a field of degree d=a/gcd(a,b) over the comparison field. The norm is zero iff at least one factor of the linear combination is zero. For r>d, choosing any one factor gives a linear map with a nontrivial kernel. So one norm cannot cut out the origin. Conversely take a degree-a generator t and use X_0+X_1 t+...+X_(r-1)t^(r-1). Each image of t has minimal polynomial of degree d over the comparison field. Therefore every factor projection is injective for r<=d. The same prefix basis works simultaneously for all b with r<=a/gcd(a,b); it is unnecessary for the *whole* degree-a tensor algebra to remain a field.

For a general bank with norm degrees a_i, a necessary condition over each comparison field is
```
sum_i a_i/gcd(a_i,b) >= r.
```
Choose one factor per norm: their simultaneous kernels have codimension at most this sum and are contained in the common zero set. If distinct base irreducible polynomials of the specified degrees are available, this condition is also sufficient: evaluate the same coefficient polynomial X_0+...+X_(r-1)T^(r-1) at a root of each irreducible polynomial. At any b the factors selected when the norms vanish are pairwise coprime, and their product has the displayed degree. It cannot divide a nonzero polynomial of degree <r. This is the finite-field quotient description of tensor product by a minimal polynomial, as in [Conrad's separability notes](https://kconrad.math.uconn.edu/blurbs/galoistheory/separable1.pdf). When there are too few distinct irreducibles one can sometimes use the following overlapping design instead.

## Exact degree-three budget over the quadratic and cubic comparison fields

**The optimum among norm equations of degrees at most three on linear combinations is ceil(3r/5), over every F_q.** The same bank also works over F_q itself. An irreducible norm of degree 1, 2, or 3 has capacity across comparison degrees 2 and 3 given by (1,1), (1,2), or (3,1), respectively. Weight the two necessary capacity conditions by 1 and 2. Each norm adds at most 5, so every admissible bank has 5 times its size at least 3r.

For five coordinates (u,v,U,V,x), use three equations:
```
N_2(u+t v)=0,       N_2(U+t V)=0,       N_3(x+w v+w^2 V)=0,
```
where t and w have degrees two and three. Over the quadratic comparison field the cubic norm remains a field norm and kills x,v,V. The two remaining equations then kill u,U. Over the cubic comparison field the quadratic norms remain field norms and kill u,v,U,V; the remaining norm of the scalar x kills x. No choice of split phase has to be synchronized. The same argument works over the base field. For a three-coordinate packet use N_2(u+t v) and N_3(x+w v); the two comparison fields again start with different surviving tests. For the leftover ranks 0,1,2,3,4, use respectively zero, one, two, two and three equations, with linear singletons where needed. This attains the lower bound in every rank.

A direct check of the rank-five bank over F_2, F_4 and F_8 tested respectively 32, 1,024 and 32,768 input points and found only the origin in each. The proof is independent of that check. Over F_(q^6) every component norm splits and the capacity sum on the rank-five packet is only 3, so it necessarily has false zeros there. The construction repairs a specified comparison menu, not the original base-change-safe coordinate register or any absolute shtuka definition.
