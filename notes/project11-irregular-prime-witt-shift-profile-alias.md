# An irregular-prime alias for all weighted Witt-erasure shifts

This extends the [literal Witt-slot erasure shift law](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5fcd3914ec6c54698c31091d39667da054944fcf). Euler's [next-lift affine test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6b8b54cb8f3cc20f0424d8f7c72aab955efa9da/notes/project11-affine-erasure-first-lift-count.md) studies a different obstruction: vanishing as a function of the perturbation parameter. Here we compare two label banks even after *every* basepoint shift, and identify a coefficient of the formal lifted profile that separates them.

Let p be odd, 2≤r≤p−2, d=p−r, and let a_i be units. Set S=Σ a_i, P=∏a_i, and Q_m=Σa_i^m. The shift law for the depth-three literal-erasure difference is
```
E(c) = P [t^d] exp((c+S/2)t) R(t),
R(t) = ∏ sinh(a_i t/2)/(a_i t/2).
```
The shift polynomial has degree d<p. Its top two coefficients give P and S, and its coefficients after recentering give all of R through degree d (the coefficient at u^(d−m) is P [t^m]R/(d−m)!, with u=c+S/2). The formal logarithm is an invertible operation on series of constant term 1 through degree d: d! is a unit. The identity obtained by integrating the logarithmic derivative of sinh gives
```
[t^(2j)] log R = B_(2j) Q_(2j) / ((2j)(2j)!)   (2j≤d).
```
Thus the complete shift read remembers exactly P, S and the even moments with nonzero Bernoulli multiplier modulo p. This is an equivalence, not just a necessary condition. In particular, purely formal coefficient loss at an irregular prime can be realized by actual unit-label banks, as follows.

## Explicit alias at p=691

Take r=679, d=12. Pad each bank with the same 670 copies of 1. For the remaining nine units use the orbits of three roots under H={1,253,437}, the cubic roots of unity modulo 691.

| Bank | Roots | Cubes |
|---|---|---|
| A | 94,24,3 | 2,4,27 |
| B | 1,313,15 | 1,481,611 |

On each orbit the sum is 0, the product is its named cube, and its m-th moment is 0 unless 3 divides m. For m=6 the two lists of cubes have equal sums of squares, 58 mod 691. Both lists have product 216. For m=12 their sums of fourth powers are 334 and 459, respectively. Thus the padded banks have (P,S)=(216,670); their moments (Q₂,Q₄,Q₆,Q₈,Q₁₀) both equal (670,670,153,670,670), whereas Q₁₂ is 290 versus 665. Since B₁₂=−691/2730, the full shift polynomials agree. The common even coefficients of R at degrees 0,2,…,12 are 1,431,519,170,17,334,249, independently obtained by direct truncated multiplication.

## One formal digit repairs the hidden moment

Repeat the formal series read modulo 691² with any integral lifts of the labels. Every denominator in the series through degree 12 is prime to 691. The recovered coefficient [t^12]log R has valuation-one difference for *every* choice of lifts, since the difference of Q₁₂ is a unit and B₁₂ has valuation exactly one. Reconstructing the degree-12 polynomial from any 13 evaluation points with distinct residues is valid even over Z/691²: the Vandermonde determinant is a unit. This is a repair for the **specified lifted series read**, not a claim that the next digit of the actual erased Witt expression equals that lifted series: deriving or removing its higher carry terms remains a source question. Nor does this exhibit an alias of the complete Lean predicate or establish that its allowed label family includes these two banks.

Source test: find an actual mode that preserves this centered log coefficient modulo p², or identify the precise carry terms that must be tracked alongside it, before using next-digit separation in the source.
