# Project 04: a Jacobian orbit controls the marked pole-weight clock

This makes the [two-summand marked criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a270580ae5dcf9bce2ec5a02fe1d833668d64f53/sources/project04-hyperelliptic-marked-level-exact-two-step-lag.md) explicit in the divisor class of the pole mark, and separates the arithmetic of the varying weight from the underlying linear degree growth.

Let X be a hyperelliptic curve of genus g≥2 over an algebraically closed characteristic-zero field, with Weierstrass point ∞ and hyperelliptic map π. Write H=2∞, d=g−1 and e=deg B for the named pole divisor B. Set P=[B−e∞] in the Jacobian. At integer weight c≥0 let r_c be the degree of the reduced effective part representing cP, relative to ∞. Equivalently r_c is the least r with cP=[E−r∞] for effective E of degree r. This is the usual reduced divisor from [Cantor's Jacobian arithmetic](https://doi.org/10.1090/S0025-5718-1987-0866101-0). The inverse class has the same r_c, by the hyperelliptic involution.

**Exact splitting.** If π_*O_X(−cB)=O(a_c)⊕O(b_c), a_c≥b_c, then
```
a_c = −ceil((ce+r_c)/2)
b_c = −ce−g−1−a_c
a_c−b_c = g+1−r_c−((ce+r_c) mod 2).
```
Indeed the least t with H⁰(tH−cB)≠0 is −a_c. The divisor class of degree 2t−ce there has reduced class −cP. It is effective exactly when 2t−ce≥r_c: necessity is the minimality of r_c, and sufficiency is obtained by padding its reduced representative with ∞. The sum a_c+b_c follows from Euler characteristic under finite pushforward. The splitting formula and the preceding two-summand criterion yield all three thresholds: nonzero denominator, algebraic generation, full field generation. No analytic height is involved.

If P has order T, then r_c repeats with period T. On the exact affine rail take U=lcm(T,2d/gcd(e,2d)). Changing c to c+U shifts both summands down by Ue/2; the three onset degrees shift by Ue/(2d), provided the lower bound m≥1 is not active. Thus once that floor is inactive the three onset corrections are periodic. This provides a sufficient torsion mechanism, not a converse based only on threshold periodicity.

## An explicit order-five clock, with one genuinely different residue

Take X: y²=x⁵+1, Q=(0,1) and the named function (y+1)/x. Its pole divisor is B=3∞+Q: the numerator cancels at (0,−1), the pole at Q is simple, and its pole at ∞ has order three. Here e=4. The divisor of y−1 is 5Q−5∞. Since Q−∞ is not principal (a function with a single simple pole would give a degree-one map to P¹), P has order exactly 5. For c=0,1,2,3,4 mod 5 the reduced degrees are 0,1,2,2,1. In particular 2Q is already reduced: this point is not ramified and no opposite point is present.

For c≥1 the exact onsets are:

| Weight c | Common denominator | Algebraic generation | Full field generation |
| --- | ---: | ---: | ---: |
| 0 mod 5 | 2c | 2c+1 | 2c+3 |
| nonzero mod 5 | 2c+1 | 2c+2 | 2c+2 |

Thus the exceptional weight has an *earlier* common denominator yet requires a *later* full-generation degree. The denominator, algebraic and full corrections have least period five. The intermediate reduced degree does not distinguish all five residues: the section thresholds collapse reduced degrees 1 and 2 because of the round-up in a_c. At m=2c+2, exactly the nonzero weights modulo five generate the full field.

This is a concrete characteristic-zero comparison inside the marked curve model. It is not a new statement about cross-characteristic assembly, arithmetic heights, or a global shtuka.
