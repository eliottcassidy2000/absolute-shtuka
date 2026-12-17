# Every divisor-closed pair of rational tangent spectra occurs

Use the [rational shift denominator criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89e7033278cf3740c598e4d13868b11621c1f9cb/sources/project03-rational-tangent-progression-denominator-gate.md). For irrational α and a fixed side, the **spectrum** consists of the positive denominators b for which a reduced rational shift a/b admits arbitrarily long accepted progressions arbitrarily far out, in the model n h(n)→τ>0. It is a downward-closed set under divisibility, including possibly empty. Conversely, **any two such sets, chosen independently, are the two spectra of some irrational α**. In particular, both sides can admit denominator 30 while excluding 60; one side can admit 4 and 9 while excluding 36. No coprimality or lcm-closure is required.

## Bounded steering, then one large partial quotient

Write q_n for continued-fraction denominators. The column (q_n,q_(n−1)) modulo M is primitive, since consecutive denominators are coprime. Appending digit a acts by T_a = [[a,1],[1,0]]. With only digits 1 and 2, one can reach any primitive column (m,1) modulo M at either prescribed index parity:

- T_2 T_1^(-1) is the upper elementary unit shear, and T_1^(-1) T_2 the lower one. These are even words, and T_1^(-1) can be replaced by a positive odd power in the finite group (use an even multiple of the order minus one). Arbitrary powers of the shears modulo M can therefore be written using even positive words.
- Starting from (u,v), choose a shear u↦u+kv making the first entry a unit modulo M: at any prime dividing M with v nonzero, avoid the single forbidden k; if v vanishes modulo that prime, u is already a unit there. CRT combines the choices. A lower shear now sets the second coordinate to 1; an upper shear sets the first to m. If the opposite parity is desired, apply T_1 first and then the same even steering.

At stage k choose a side and a positive integer m in its requested divisor-closed set. List every requested pair (side,m) infinitely often. Steer to q_n≡m mod M_k=lcm(1,…,k) at the parity corresponding to that side (where sign(α−p_n/q_n)=(−1)^n). Mark n and append one large digit a_(n+1)=k+3. All other digits used for steering are 1 or 2. If both sets are empty, use only digit 1.

## No accidental large-run denominator

For convergents the exact normalized error is
`q_n² |α−p_n/q_n| = 1/(α_(n+1)+q_(n−1)/q_n)`,
where α_(n+1) is the continued-fraction tail starting at a_(n+1). This follows from the determinant of consecutive convergents and the fractional-linear tail identity. At the marks the error tends to zero; at unmarked convergents it is bigger than 1/4. By [Legendre's criterion](https://www.numdam.org/article/JTNB_1994__6_1_81_0.pdf#page=3), all reduced approximants with normalized error tending to zero must eventually be convergents.

If b is requested on a side, infinitely many stages on that side target m=b; eventually each corresponding M_k is a multiple of b, so the marked denominators are multiples of b. If b is excluded, no target m on that side is divisible by b (downward closure). At every stage k≥b on that side the congruence therefore excludes b, and the finitely many earlier marks cannot supply vanishing error. This proves the spectra are exact.

The finite controllability point is to use bounded digits to place the denominator and parity **before** the one large digit decides approximation quality. It mirrors [retaining placement before optimizing](https://github.com/eliottcassidy2000/abstract-structures/blob/94bc65d4bfab5097e059eab947d82d70b793e57d/abstract-concepts/wheel-phase-clipping-and-bridge-facets.md), not a reduction between primes and rotations. This is an existence construction of arbitrary real rotations, with no claim about algebraic circle arguments, the specific Lean rotation, or an absolute shtuka.
