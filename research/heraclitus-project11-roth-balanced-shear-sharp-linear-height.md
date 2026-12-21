# Project 11 Effective Roth: the balanced-input shear costs linear, not quadratic, degree

Source edge: [original P.M11173, w952621, lines 85–149](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M11173.lean#L85-L149), [renamed balanced_to_general_growth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/R/ReductionToNormalizedCoprimeInputs.lean#L92-L156), and [reading guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/EffectiveRoth.md). The renamed proof invokes the original coefficient comparison w292945 before applying the source threshold absorber w278640. Below is an independently proved replacement for that absorber and the existential choice of shear, not a Lean build. The licensed point ratio d+2 and the balanced-input bound remain unchanged.

## Replacement

For degree d≥2 put L=||F||₁=||G||₁ after the signed permutation of the source. Choose the *least* j≥1 with G(−j,1) nonzero. The exact same primitive point map is (u,v) ↦ (v,u+jv), and the new form is G'(A,B)=G(B−jA,A). Its value at the transformed point is unchanged and the minimum coordinate is v. Its leading direction is nonzero and j≤d+1. Then
```
1+log ||G'||₁ ≤ (1+d c)(1+log L),     c=log(3)/(1+log(2)).
```
Consequently the full-range transfer can use C(1+dc) instead of (C+1)(d+2)², or round it up if the parameter must be natural. On irreducible homogeneous input of degree ≥2, the same argument uses j=1 and replaces c by log(2)/(1+log(2)), *provided the input balanced bound still applies to that chart*. This does not change the hard balanced-input witness or claim a new global arithmetic structure. The proof works before any prime or Witt-coordinate point is chosen.

## Proof and sharpness of the leading coefficient for this chart rule

The integral polynomial g(T)=G(T,1) is divisible by the monic integer polynomial P(T)=∏_(i=1)^(j−1)(T+i). The coefficient of the lowest nonzero power of T in g has absolute value at least P(0)=(j−1)!, since the lowest nonzero coefficient in the integer quotient has magnitude ≥1. Also L is even whenever j≥2, since g(−1)=0 implies the signed monomial coefficients sum to zero. Thus L≥2 for j=2, L≥4 for j=3 (if L=2 then the two roots cannot have differing nonzero magnitudes), and L≥(j−1)! for j≥4. The parenthetical assertion follows because a polynomial of ℓ¹ norm two is either one monomial or two unit monomials, and the latter's nonzero real roots have magnitude one.

The coefficient substitution bound gives log||G'||₁≤log L+d log(j+1). For j=1,L≥2 we use log(2)/(1+log(2)). If L=1, squarefreeness and d≥2 leave only ±XY: its transformed norm is 2. For j=2 the ratio log(j+1)/(1+log L) is at most c. At j=3 it is at most log(4)/(1+log(4))<c; at j=4 it is at most log(5)/(1+log(6))<c. The factorial ratio decreases from j=4 onward: the relative increase in log(j+1) is ≤1/[(j+1)log(j+1)], whereas that in 1+log((j−1)!) is log(j)/[1+log((j−1)!)]≥1/j. This proves the inequality.

Sharpness of the leading coefficient in this *least positive shear* transfer: G=X^d−(−Y)^d is squarefree over Q, has L=2 and j=2. Then G'=(B−2A)^d−(−A)^d has norm 3^d−1 by binomial expansion. Hence the normalized overhead divided by d approaches c from below. It does not prove optimality among arbitrary unimodular charts, nor that the published Effective Roth threshold itself should be replaced by this linear factor.

## Next dependency

Test at the caller of w952621 using a separately named full-range constant and recheck every comparison feeding the public threshold. A source edit would need Lean and an updated statement-to-source audit; neither was run here.
