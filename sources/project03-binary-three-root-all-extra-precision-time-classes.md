# Every extra precision bit in the binary three-root universal time chart

Extend [Littlewood's mod-8 extra-bit rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d1ac6645bc4a4d681b1115d775728d50ba2d273/sources/littlewood-project03-binary-third-root-one-extra-bit-time-classes.md) and the [clean mixed-noise budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md).

Let x_i be three distinct odd 2-adic units. Samples are y_n=Σa_i x_i^n. Let D be the clean inverse loss of times 0,1,2, and sample at precision t+D+s for recovering a mod 2^t, with integer s≥0. A time set works **universally over all root triples** exactly when it contains both parities and at least three time classes modulo 2^(s+2). For time sets having both parities, this test holds for each individual triple as well. A set of one parity may work for some particular triples at high precision, not universally.

## Higher recurrence digits

In R=Z_2[X]/Π(X−x_i), use the basis 1,X,X². As in the mod-8 proof, X^4=1+2U_2 with the middle coefficient of U_2 zero and its last coefficient one modulo two. Inductively
```
X^(2^j)=1+2^(j−1) U_j  (j≥2),
U_(j+1)=U_j+2^(j−2)U_j².
```
For j=2 the possible extra square is constant modulo two since U_2 only contains the constant and X² terms and X^4=1 mod 2. For j≥3 the square term vanishes modulo two. Thus every U_j keeps the same middle and last coefficients mod 2. For an even positive gap h with v_2(h)=j≥2, the same coefficient fact holds for (X^h−1)/2^(j−1), by odd exponentiation. If j=1 then X^h≡X² mod 2. An odd exponent always has unit middle coefficient.

If both parities occur and at least three classes modulo 2^(s+2) occur, choose two times of the same parity whose difference h has v_2(h)≤s+1, plus an opposite-parity time. Shift the earliest of these times to zero, or shift one of the same-parity pair using invertibility of X in R, allowing negative powers. In the chart the rows (1,X^h,X^b) with b odd have determinant valuation v_2(h)−1 by the coefficient facts. The chart inverse costs at most that many extra digits, proving recovery after using the initial inverse costing D.

For necessity in a mixed-parity bank, if only two classes modulo 2^(s+2) occur, shift them to 0 and odd b. All powers in a class agree modulo 2^(s+1), by the recursion with j=s+2 (for s=0 as well). Put w_0=0,w_2=1 and choose integral w_1 so that the row X^b annihilates w exactly, using its unit middle coefficient. With Z=2^D V^(-1) for the initial evaluation matrix V, the vector Zw has a unit entry: the middle column of Z is even, and its last column has a unit entry, from the Lagrange numerators. Its samples vanish modulo 2^(D+s+1) on the two classes. Scaling the vector by 2^(t−1) proves ambiguity at the requested precision.

For a one-parity bank, take roots 1,3,−1+2^H with H≥D+s+1 and H≥3; their clean D is 3. The distinct integral signal (1,0,−1), or its odd-time sign variant (1,0,1), vanishes modulo 2^H on the selected parity. Scaling by 2^(t−1) again gives ambiguity. This illustrates why no fixed precision increment makes one-parity universality possible.

## All precision-specific distances

Write E,O for total samples of the two parities, and a_s,b_s for the largest counts of one 2^(s+2)-residue in each parity. Then the worst-case target distance over triples is exactly
```
N−max(E,O,a_s+b_s).
```
The failing subsets are precisely those contained in a parity or in two opposite-parity classes, and each that occurs has the explicit ambiguity above. For d=2e+h+1 with e wrong samples and h erasures, demand distance at least d. For s≥1 and d≥2 the universal optimum remains 2d at all higher precisions: the parity lower bound forces it, and the consecutive 2d bank has largest-class sum at most 2 ceil(d/4)≤d already at s=1. For d=1 the optimum is three. Higher precision can change **which** nonconsecutive banks attain the budget, though it cannot improve the number after the first extra bit. This is a local sampling calculation, not a statement about the Lean theorem.
