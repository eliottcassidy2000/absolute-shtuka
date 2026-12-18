# Exact simultaneous first-tail count with binding original slot ceilings

This adds **arbitrary binding original slot ceilings** to the [three-sector first-tail count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f23da7b6e97cb31318353a7bd7247d49210d738/sources/witt-first-tail-three-sector-all-thresholds-exact.md). It combines arbitrary exponent thresholds with actual original coordinates; the slot bounds are not rotated away.

As there, let p be odd, use exponents 1≤e<p, choose homogeneous weight n<2p, write D=n−p, and let a,b be the ordinary and first-tail required collapsed-line powers, so 0≤b≤a. The separate ceilings on the original X and Y slots, including tail weight p in the appropriate slot, are N_x and N_y. Write [l,u] for an interval of integer exponents, empty if l>u.

Set c=a−b and d=D−a−2b, and use the three intervals
```
J  = [max(a,n−N_y),     min(n−a,N_x)].
I_A= [max(0,d−N_y+a+b), min(d,N_x−p−2b)].
I_B= c+[max(0,d−N_y+p+2b), min(d,N_x−a−b)].
```
Then the exact dimension after all three original sector tests is
```
max(0, |J|−a) + |I_A|+|I_B|−min(c, |I_A∪I_B|).
```
In particular one can sum this formula with actual finite cutoffs even when neither slot ceiling can be discarded.

## Proof

Use the preceding reduction of P=H+X1 A+Y1 B. With U=X+Y, the identity and swap enforce X^aY^a|H, X^bY^a|A and X^aY^b|B. The shear enforces U^b|A, U^a|(B−A), and U^a|(H+C A) for the homogeneous Witt carry C of degree p. Then U^b also divides B. After factoring (XYU)^b from A,B, the remaining forms have the shape Y^c A' and X^c B', where A',B' have degree d. The maximum separate degrees of the common factor (XYU)^b are 2b in each variable. This gives exactly I_A and I_B by dehomogenizing at Y=1, including the shift c for the latter. The congruence uses their difference mod (X+1)^c. As in the previous count, its rank is min(c,|I_A∪I_B|), by the first rows of a Vandermonde matrix on distinct exponents less than p. Similarly, head polynomials have exponent interval J, and their shear evaluation has rank min(a,|J|) by consecutive monomials times a unit.

The issue is whether the resulting tails can all be lifted by a head. If |J|≥a then the head evaluation is onto. If one tail interval is empty, the shear tail congruence makes C A automatically divisible by U^a (or A=0). We show the remaining case, with |J|<a and both tail intervals nonempty, forces A=B as actual polynomials. It suffices to prove |I_A∪I_B|≤c, so that the congruence on that monomial support is injective.

Write δ=N_x+N_y−n. The size of J is the positive part of the minimum of n−2a+1, N_x−a+1, N_y−a+1, and δ+1. We can assume a>0.

* If n−2a+1<a, then 2D+2≤n+1<3a. The summed tail lengths are at most 2(d+1)≤a−b=c.
* If N_x−a+1<a, then N_x≤2a−2. Nonemptiness bounds |I_A| by N_x−p−2b+1 and |I_B| by d+1. Their sum is at most N_x+n−2p−a−4b+2≤a−4b−1≤c. The same argument with x,y swapped applies to N_y−a+1<a.
* If δ+1<a, bound |I_A| by N_x−p−2b+1, and by reflection bound |I_B| by N_y−p−2b+1. The sum is at most n+δ−2p−4b+2≤δ−4b+1≤a−4b−1≤c.

This proves the required injectivity. When A=B, that common polynomial has degree at most N_x−p in X and N_y−p in Y, because it fits both tail slots. It is also divisible by X^aY^a. Therefore H=−CA is a legal head correction with the original slot bounds. All compatible tails lift in every case. Adding the free head kernel gives the formula.

This uses the [original identity, swap and shear matrices](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37) and the established valuation in the first-tail window. It is not a claim about cases with two first-tail factors, second-tail coordinates, or the final certificate. The [first-positive-cut computation with slot bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b08b426678d39107ab5db8aa029d169dd1f4216/sources/hardy-witt-three-sector-small-positive-cut-with-slot-bounds.md) treats some later weights not covered by this theorem.

## Higher exponent indices in the same weight window

The same first-tail proof permits any positive exponent e, including p-divisible exponents. Replace the definition of b by

    b=max(0,max_e ceil((G_e−ν_e)/e)),
    ν_e=(e−1)p for p∤e, and ν_e=ep for p|e.

The head order remains e. In Witt coordinates write z₁=[t]+V(u). The first-tail contribution from the term with one Verschiebung is e times a vector beginning in index one. If p|e it moves to depth at least two and disappears from the first-tail coordinate. The head-only product [t]^e z₂ then gives U₁=t^(ep) z₂,₁, leading in an independent residual coordinate. If p∤e the first Verschiebung term instead leads at (e−1)p, also in a residual coordinate independent of that of U₀. The probes scaled by t^((e+m+1)p^j) are higher order. Thus the same monomial valuation is valid in the first-tail window, with this modified ν_e; after taking the maxima the interval formula is unchanged. Compare the [all-exponent depth-three single-sector result](https://github.com/eliottcassidy2000/abstract-structures/blob/bb9542ae2997fae06a901de354ef74cf8ac49867/abstract-concepts/original-witt-depth-three-all-exponents-prime-power-clock.md), where further digits require additional cases.

For example at p=7, n=13, a=2, b=0, the unrestricted count is 16; with N_x=N_y=8 the interval formula gives two head and two tail dimensions, hence four. With both ceilings equal to seven it gives zero.
