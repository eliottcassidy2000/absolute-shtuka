# Two spaced Frobenius reads: exact heavy-line criterion

This sharpens the [consecutive-copy threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1f8bcd43f2b8338f2c8763b05dfe74c691f416/notes/project11-consecutive-frobenius-descent-threshold-20261215.md) and the [strided relation test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf1707bbfb3b5bbf621ebdd137063e1a424b727e/notes/project11-strided-frobenius-prime-descent-20261215.md) for exactly two physical reads. Keep one input Q and one homogeneous witness h in original [M63074:99–120](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120). Over L=F_(p^e), let V be the F_p-span of the named coefficients of h, with r=dim V. Take copies h and sigma^a h, where sigma is base Frobenius and 0<a<e. Write g=gcd(a,e) and E=F_(p^g). An E-line means alpha E inside L.

**Classification for r≥3.** Two reads give a nonzero prime-field output if and only if an E-line intersects V in dimension exactly r−1 over F_p. That line is unique when it exists. The resulting space of prime-field outputs has dimension one. In particular, two reads can handle arbitrarily large base rank r (up to g+1, sharply), but they return just one direction, not the full rank-r palette. If r=2, both directions are recovered unless V lies inside an E-line, in which case none is recovered. If r=1, one read suffices.

## A two-term restriction is either injective or kills one entire E-line

A combination of the two rows applies x ↦ A x+B sigma^a(x) to each coefficient. For r≥2 any one-term map is injective and cannot take V into a line over F_p. If a nonzero output over F_p is possible, the two-term map has kernel intersection with V of dimension r−1. Any nonzero kernel element alpha forces its full field kernel to be alpha E, by dividing the equation for x by that for alpha. Conversely choose x ↦ sigma^a(x)−(sigma^a(alpha)/alpha)x. Its image on V is a nonzero F_p-line exactly under the stated test; multiply by the inverse of any nonzero image to make that line F_p. The named output kills precisely the indicated hyperplane. For r≥3 there cannot be two such lines: distinct E-lines meet only in 0, whereas two hyperplanes in V meet in dimension at least r−2. Thus every nonzero output is a multiple over F_p of the same one.

For r=2, the two rows are independent over L unless all nonzero coefficients have ratios in E (apply their two-by-two minors). Independence supplies the entire rational rank-two span from the two ordinary-copy coefficient directions; dependence supplies a single L-line containing no nonzero rational vector at base rank two. For sharpness at r=g+1 choose V = E + F_p z with z outside E; the difference of the two reads kills E and retains the z coefficient. Any F_p-basis of this V can be assigned to one row of distinct equal-degree monomials when there are enough slots. This illustrates the source-compatible test, not a claim that the Lean construction outputs every such coefficient packet.

## Census, and when two strides can both be cheap

Use Gaussian binomials [u choose v]_p for counts of F_p-subspaces. For 3≤r≤g+1 the number of rank-r coefficient subspaces V in L that succeed is exactly

```
((p^e - 1)/(p^g - 1)) *
[g choose r-1]_p *
( [e-r+1 choose 1]_p - [g-r+1 choose 1]_p ).
```

Choose the unique heavy line, choose the hyperplane inside it, and extend by a one-dimensional subspace of the quotient outside the image of that line. The quotient counts each extended subspace once. The answer is zero for r>g+1; division by [e choose r]_p gives the uniform-subspace success probability. This is not a distribution claim about the actual source witnesses.

Suppose two strides with fixed-field degrees g_1,g_2 both succeed at r≥3. Their two hyperplanes meet in dimension at least r−2. The corresponding lines have a nonzero common element b, so their intersection is exactly b F_(p^gcd(g_1,g_2)). Consequently gcd(g_1,g_2)≥r−2; if the two successful outputs agree up to scale the stronger gcd(g_1,g_2)≥r−1 is necessary. These are joint restrictions on the same marked coefficients, not just on the two rank summaries. All outputs remain in the same local source ideal by the coefficientwise functional descent; nothing here constructs a common integral pivot over different primes.
