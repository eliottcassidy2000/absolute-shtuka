# Two independent imperfect-field directions exactly double the Witt carry

A two-factor extension of the
[first-binary-digit field test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a2254866ebdd92d505cf3968cf2bb2fbd1b241e/sources/hardy-witt-mixed-direction-carry-perfect-imperfect-ranks.md),
the [curvilinear equality classification](https://github.com/eliottcassidy2000/math/blob/4de502e8daa2ad6dcf9cdba0e9bd8239ff6abc12/research/ramanujan-witt-simultaneous-carry-curvilinear-minimum.md),
and the [all-factor field test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fed3bd4c17827cc0f039b11ab285b5e033e6b011/sources/witt-mixed-all-factor-carry-purely-inseparable-rank.md).
The new point is that this is a *two*-factor result for every new digit,
and arbitrary old corrections (including higher ordinary degrees)
are allowed.

Let m=p^r with r>=1 in characteristic p, put
H=K[y_1,...,y_d]/(y_i^(pm)), and let M=(y_1,...,y_d) in H. A lift is

    f = sum_i c_i D_(m e_i) + g,
    g supported on exponents with every coordinate < m.

The carry is the matrix of f(ab) on M x M, the product coproduct in
the [source coefficient model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md).
Write h for dim_(K^m) span{c_i}. Then

    h=1: minimum m-1;
    h=2: minimum 2(m-1);
    h>=2: every lift has rank at least 2(m-1).

More precisely, if a lift has top ordinary degree L>m, its rank is
at least 2(L-1), regardless of h. The upper bound h(m-1) follows by
summing line lifts and need not be sharp when h>=3.

## Rank-one lemma for a homogeneous row

For a nonzero linear functional F on homogeneous polynomials of
degree L, consider any split a+(L-a), both parts positive. The
multiplication pairing has rank one only if

    F(y^I) = lambda * product_i u_i^(I_i),   |I|=L,

with lambda!=0 and a nonzero vector u over K. This is true in any
characteristic: use the symmetric ordered L-tensor with entries
F(y_(i_1)...y_(i_L)). Repeated rows or columns do not change the
rank relative to monomial indexing. If the split matrix has rank
one, write the tensor as A_I B_J for ordered blocks I,J. Fix
remaining indices U of length a-1, V of length L-a-1. Interchanging
one index of each block gives

    A_(i,U) B_(j,V) = A_(j,U) B_(i,V).

Choose U,V with nonzero slices. The identity says every slice of
either block is proportional to a common nonzero vector u, allowing
zero slices. By symmetry within each block the same holds along
every index position. Choose a nonzero entry u_k and replace the
positions one at a time by k. This gives the claimed formula over K
without any division by factorials. In particular a nonzero
rank-one split has some nonzero pure coefficient F(y_i^L).

## Why higher corrections cannot improve the minimum

Let F be the top ordinary-degree part of f, of degree L>=m.
Treat f as a functional on the ordinary polynomial ring via H;
indices outside the box contribute zeros. Every split a+(L-a),
1<=a<L, gives a nonzero top-degree block: split any monomial seen
by F into factors of those degrees. Arrange row degrees ascending
and column degrees descending. Blocks beyond the top antidiagonal
vanish because f has no degree >L. The rank of the whole positive
matrix is at least the sum of the ranks of the L-1 top-degree
blocks: choose a nonsingular minor of the rank size in each
diagonal block, and their union is block triangular. Zero rows
from working before quotienting do not affect this argument.

If L>m the pure coefficients of F all vanish, since g is old.
The rank-one lemma makes every split have rank at least two.
If L=m and h>=2, the lemma again forbids rank one at *every*
split: a rank-one block would force all pure coefficients to be
proportional over K^m. Therefore every lift has rank >=2(m-1).
For h=1 the same block argument gives the usual m-1 lower bound.

Finally choose a K^m-basis b_j of the coefficient span and
c_i=sum_j b_j u_(j,i)^m. The functional obtained by substituting
y_i=u_(j,i)z and reading z^m costs at most m-1 per line. Its pure
coefficients are correct, and the other degree-m monomials are old.
This proves the upper bound and the two claimed equalities.

For example c=(1,t) over F_2(t) has exact rank 6 at m=4.
Over F_2(s) with s^2=t it is **still** 6: t=s^2 is not a fourth power
there. Only after adjoining a fourth root of t does the minimum
drop to 3. This field-of-definition statement concerns arbitrary
old corrections of a single finite lift, not a choice of compatible
lifts for the Lean certificate or across primes.


## Two simultaneous outputs: no degree ceiling needed

[Lagrange's joint-output theorem](https://github.com/eliottcassidy2000/math/blob/71afd8c497397f34698f74abd2894f41bb062a25/research/witt-joint-carry-degree-filtered-rank.md)
has minimum shared rank 2(m-1) for two independent output directions
under a total-degree ceiling. The same minimum holds **without** that
ceiling, over every K of characteristic p. If there is a higher old
term, choose a scalar component with top degree L>m. Its scalar
matrix has rank >=2(L-1), as proved above, and a scalar projection
cannot increase the shared rank. If no such term exists, the
degree-filtered theorem applies. The two bare coordinate outputs
attain 2(m-1). This simultaneously proves the result for shared
tensor rank and for the left flattening minimum: the scalar
projection and the degree-filtered proof both lower-bound the
flattening rank directly. For d>2 this argument only excludes a
saving if a component has L with 2(L-1)>=d(m-1); it does not
resolve the unrestricted d-output problem.
