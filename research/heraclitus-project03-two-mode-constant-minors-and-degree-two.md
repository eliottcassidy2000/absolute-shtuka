# Two-mode Project 03: individual small-characteristic digits

The [constant determinant theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4f9fe81dd9450b3761c50a4ba70d74bd99de3c6c/research/euler-project03-two-mode-small-characteristic-constant-saturation.md) leaves open how the total divides among the Smith factors. Keeping the **left factorial pivots nonunits**, rather than eliminating them, gives an exact minimization for **every** determinantal ideal. In degree two it yields closed formulas, including the full order-eight profile whose sum is 17.

Let h=v(eta-1), e=v(p), D be the degree bound and d=D+1. Use the first 2d constant phases, and write Delta_t for the minimum valuation of a size-t minor (Delta_0=0). Choose A,B subsets of {0,...,D} for the first and second mode columns, with |A|+|B|=t, and choose J of size |B| from {0,...,2D+1} minus A. Then
```
Delta_t = min [
 h*(sum J - sum B)
 + e*(sum_(a in A) v_p(a!) + sum_(b in B) v_p(b!)
      + v_p det( binom(j,b) )_(j in J,b in B))
 ].
```
The minimum is over nonzero Pascal minors, and the empty Pascal determinant is 1. The Smith exponents are successive differences. This removes the cyclotomic coefficient arithmetic entirely: the remaining integer minors and two scalar valuation weights are known before choosing eta. The residue of eta makes no further contribution in this bank.

## Proof

Apply ordinary forward differences to the rows. For each mode use the **monic falling factorials** k! binom(Y,k) as the input basis; the transition from monomials is triangular with diagonal 1. The first block now has its sole entry a! in row a, in column a. The second block has entry b! binom(j,b) eta^b (eta-1)^(j-b) in row j (zero for j<b). In a nonzero minor involving A the rows A must be present, and expansion down those columns has just one term. The other selected rows are J. All surviving terms of the Pascal determinant have the same exponent sum J minus sum B in eta-1 and the same unit factor eta^(sum B). Pull them out in the fraction field, then take the valuation. No factorial division was used as an integral operation.

## Degree two

When eta has p-power order, e/h is (p-1) times a power of p. The exact six-exponent profiles are:
```
p=2, e=h:    0,0,h,2h,4h,4h
p=2, e=2h:   0,0,2h,2h,4h,5h
p=2, e>=4h:  0,0,2h,2h,2h+e,3h+e
p=3:         0,0,0,3h,3h,3h
p>=5:        0,0,0,h,3h,5h.
```
At primitive order eight, h=1 and e=4, this is (0,0,2,2,6,7). It also sharpens the sufficient raw saturation threshold: if the first six constants are available and v(L)>=7 they already generate the full raw row lattice, rather than the earlier bound 9. Indeed the constant inverse loses precisely seven digits, and every positive-degree raw row is a multiple of L. For each profile, the largest exponent can be used in the same sufficient condition; no necessity is asserted for that condition.

For reproducing the small table, the undominated pairs (a,b) denote values a*h+b*e in each minor size t; inspect the subsets in the displayed minimization. For t=1,2 both coordinates are 0. For t=3,4,5,6 respectively:
```
p=2: [(0,1),(2,0)] / [(2,1),(1,2),(4,0)] /
     [(6,1),(5,2),(4,3)] / [(9,2)]
p=3: [(0,0)] / [(3,0),(1,1)] /
     [(6,0),(4,1)] / [(9,0)]
p>=5: [(0,0)] / [(1,0)] / [(4,0)] / [(9,0)].
```
For the final line the listed optimal witnesses have determinant and factorial parts supported only at primes 2 or 3, and row/column index sums bound all competitors below. The regimes p=2 and p=3 exhaust small primes for this degree. This is a local coefficient result, not an assertion about the arithmetic descent underlying the released Skolem theorem.

## Three archive-transfer tests

- [Powered divisor Ferrers boards](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/research/hardy-ferrers-axis-budget-and-dyadic-sandwich-pins.md): keep the row and column index weights separate until taking the Pascal subminor, just as the marked board needs separate prime axes.
- [Prime-field simplex jets](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/research/shannon-bsd-prime-field-simplex-jet-index-and-auxiliary-height.md): the determinant total can hide all the individual exponent multiplicities.
- [The integral Hurwitz hexagon](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/research/braided-glyph-vs-copy-tensor-marked-integral-hexagon.md): rationally identical endpoints can traverse different lattices. In this calculation replacing monic falling factorials by divided binomials would lose nonunit Smith pivots.
