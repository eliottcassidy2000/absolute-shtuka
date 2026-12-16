# Two sharp degree budgets for marked Project 04 sections on curves

Start with the pinned [valuation-to-pole-divisor identification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4699fa2d2e60db2248b17452243694008639f610/sources/project04-pluricanonical-pole-divisor-exact-model.md). In its geometric curve model, the marked degree-m space is H⁰(X,mK−B), where B is the common pole divisor of the named functions. The unmarked section field is a different question. Here we price both nonzero marked denominators and generation by ratios **within** the marked space. This is a mathematical crosswalk, not a Lean rebuild or cross-characteristic absolute-shtuka comparison.

Let the ground field be algebraically closed of characteristic zero, g≥2, and fix pole degree b≥2g. Write a=2g−2.

- On **each** smooth proper curve of genus g, the earliest possible nonzero marked space, as the degree-b pole divisor varies, is ceil(b/a). The latest onset is exactly **ceil((b+g)/a)**. These endpoints are at most one degree apart.
- The intermediate test, algebraicity over the marked ratio field, has uniform onset exactly **ceil((b+g+1)/a)** on each curve. Its earliest possible onset across marks on that curve is ceil((b+gonality(X))/a).
- Uniformly across all genus-g curves and those marks, the exact onset for generation of the function field by marked ratios is **ceil((b+2g+1)/a)**. This worst-case onset is realized on every smooth hyperelliptic curve over the algebraically closed field.

## Sharpness uses actual pole divisors, not formal divisor classes

By [Riemann–Roch](https://stacks.math.columbia.edu/tag/0BS6), negative degree excludes sections and degree at least g guarantees them. Every degree-b line bundle is basepoint-free when b≥2g (apply Riemann–Roch before and after removing one point). Choose a nonzero section, with divisor B, and a second section avoiding its finite support; their ratio has **exact** polar divisor B. Consequently every line-bundle class of degree b may be used for the marked test with a single named function.

At m=ceil(b/a), choose mK−B effective of the required degree. At m=ceil((b+g)/a)−1, choose it non-effective. This is automatic in negative degree; otherwise the degree d is at most g−1, and the Abel image of Sym^d X has dimension at most d in the g-dimensional Pic^d X, so its complement is nonempty. A nonzero ordinary canonical section transports marked sections forward by multiplication. Thus failure at the preceding degree excludes all earlier ones.

For the intermediate test at least two independent sections are necessary and sufficient: a nonconstant ratio generates a subfield of transcendence degree one, and conversely zero or one section supplies no nonconstant ratios. Degree at least g+1 gives two sections by Riemann–Roch. A generic degree ≤g line bundle has at most one: for degrees below g use the Abel-image argument; at degree g apply it to K−L of degree g−2 and then use Riemann–Roch. The least degree of any line bundle with two sections is the gonality, by taking their ratio and removing its base divisor. The pole-class realization and multiplication argument above therefore prove both algebraicity bounds.

Degree at least 2g+1 gives very ampleness by the same Riemann–Roch argument after removing length-two subschemes, so its ratios generate the field. For sharpness at the preceding degree m, put r=ma−b≤2g. On a hyperelliptic curve with a single chosen Weierstrass point at infinity, choose B in the class mK−r∞. If r<0 there are no sections. Otherwise all sections of r∞ are polynomials in the degree-two coordinate x: on an odd-degree model the other generator y first has pole order 2g+1. Thus their ratios miss the hyperelliptic sheet. Propagation by a nonzero canonical section also preserves ratio generation; failing here fails at every earlier degree.

## Two rational marks with the same degree can genuinely differ

On the genus-two curve y²=1+x+x⁵ over Q, K is linearly equivalent to 2∞ (use dx/y). Let P=(0,1), and let T_n be the Taylor polynomial of the positive formal square root at x=0 through degree n. Put f_j=(y+T_(j−1)(x))/x^j for j=5,6. At the conjugate (0,−1) the numerator vanishes to order at least j; at P it is a unit. At infinity the numerator pole order is at most 2j−2 (use pole orders 2 and 5 for x and y), less than the pole order 2j of its denominator. Hence f_j has just one pole, of order j at P.

The space L(6∞) has basis 1,x,x²,x³,y. The x⁴ Taylor coefficient of y at P is −5/128, so no nonzero element of that basis span vanishes to order five at P: a nonzero y coefficient leaves an x⁴ term, and a nonzero cubic alone cannot do it. Thus:

| Pole degree | Two polar divisors | Onsets |
|---|---|---|
| 5 | 5∞ from y; 5P from f₅ | A nonzero marked denominator first appears at 3, respectively 4. |
| 6 | 6∞ from x³; 6P from f₆ | Marked ratios first generate the field at 6, respectively 5. |

For the second line the degree-five marked residuals are 4∞ and 10∞−6P, both of degree four. A degree-four complete system on a genus-two curve is basepoint-free of dimension two; if its image map is not birational then it covers a conic twice. The resulting degree-two pencil must be canonical by Riemann–Roch, so this occurs exactly for L=2K=4∞ as a divisor class. The second residual is not in that class: otherwise 6∞ and 6P would be linearly equivalent, contradicting the same order-five obstruction in L(6∞). At level four the residual degree is two and the section dimension is at most two, so the ratio field is at most rational. Thus the distinct degree-five verdicts cannot hide earlier generation.

```js
const t=[256,128,-32,16,-10,135];
for(let j=0;j<6;j++){
 let s=0;for(let i=0;i<=j;i++)s+=t[i]*t[j-i];
 if(s!==65536*Number(j===0||j===1||j===5))throw Error("Taylor coefficient "+j);
}
console.log("Exact Taylor certificate: both prescribed pole divisors and the order-five obstruction.");
```

The geometry retains the pole *class*, not just the number of poles or their total order. The uniform formulas do not supply an arithmetic height or compare the valuation spaces across characteristics.
