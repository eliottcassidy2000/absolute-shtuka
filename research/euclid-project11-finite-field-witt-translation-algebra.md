# Finite-field Witt translations retain exactly the first f p-typical generators

[Heraclitus's infinite-field translation algebra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df5efcdf011d352faad31ab5b70ffa1c26f7bc7c/research/heraclitus-project11-full-witt-translation-p-typical-generators.md) also has an exact finite-field form. Let K=F_q with q=p^f and use its same lanes, depths d_l, weights c_l p^j, and strict cutoff N. Keep generators G_(l,r) only for 0≤r<f and c_l p^r<N. Then the algebra spanned by translations with K-valued Witt parameters is again the polynomial algebra on these generators modulo
```
G_(l,r)^(p^d_l)=0,   and all monomials of total weight ≥ N.
```
Here G is a coefficient in the **reduced parameter polynomial**, not generally the corresponding coefficient of the universal polynomial.

In particular the dimension is exactly the number of coordinate monomials X^I of weight below N with every I_(l,j)<q. The action reaches the full group algebra of the finite additive Witt translation group once N exceeds Σ_(l,j)(q−1)c_l p^j. The dimension and restrictions here are finite polynomial facts, not integral descent or new Lean claims.

## Coordinate reduction and the leading-weight algebra

For one exponent e define red(e)=0 at e=0 and red(e)=1+((e−1) mod (q−1)) otherwise. Reduce indices componentwise. In the universal expansion T_Y=Σ_J Y^J D_J, reducing parameter functions on the finite field gives
```
E_I = Σ_(red J=I) D_J       (all J of weight < N).
```
The reduced monomials form a basis of functions on K to the power given by the number of active coordinates, by the degree-<q interpolation theorem. Hence the E_I span the evaluated translations. They are independent: their supports in the independent D_J basis are disjoint, and E_I contains D_I whenever I has weight <N. All other terms of E_I have strictly larger weight than I.

Set G_(l,r)=E_(p^r e_(l,0)). The reduced coefficient shift identity is E_I^p=E_(shift I) when the coordinate shift in each lane stays inside its depth, and zero otherwise. There are two equivalent verifications: compare reduced parameter coefficients of T_Y^p=T_[p]Y, or apply D_J^p=D_(shift J) to the sum defining E_I. In the latter proof red and the coordinate shift commute; if a last coordinate is occupied, it is occupied in every J of that reduction class, and all corresponding powers vanish. Otherwise the allowed shifted J are exactly the reduction class on the right, with all their lowest coordinates zero. The weight cutoff causes no mismatch: shift multiplies weight by p, so any shifted index below the cutoff comes from an index already below it.

Thus the putative relations hold. The degree relation follows because all terms of each generator have weight at least its declared weight, and products are weighted homogeneous in the universal coefficient algebra. It remains to prove there are no other relations. Use the p-digit expansion of each reduced coordinate index I. Since I_(l,j)<p^f, its digits use only places r<f, and determine a unique monomial in the proposed G's with exponent <p^d_l. This monomial has lowest-weight expansion equal to its universal-operator monomial. At that same weight, the infinite-field proof has top ordinary index term D_I with nonzero multinomial coefficient; all remaining terms have smaller ordinary degree. Higher-weight alias terms cannot alter that leading block. Order by weight first and by ordinary index degree inside each block: the monomial map is triangular with nonzero diagonal. The number of monomials is exactly the above dimension, proving the presentation.

For p=2, depth two and cutoff N=2, F₂ keeps only r=0 and gives four operators, as does the integer-shift model. Already F₄ keeps r=0,1 and gives the six operators of the infinite-field example. At full cutoff, the presentation has the expected rank q^(Σ_l d_l), one basis translation per group element.
