# The ABC marked line and a genuine square-root obstruction

This is a candidate-facing test, not a claim to reproduce Alpöge's missing definition. The [published number-field Lean statement](https://math.mit.edu/~drew/alpoge-anon-claude/project-13/logs/AbcInequalityFields.lean) uses normalized absolute logarithmic height, the reduced finite divisor where x or x−1 is not a unit, and the normalized logarithm of the field discriminant. No absolute-shtuka definition occurs in that statement. The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/) reports the statement-level checks; it is separate evidence from the construction below.

## A single marked integral line holds the three inputs in the same frame

For a number field K and x∈K−{0,1}, let L=(x,1−x,1) be the fractional ideal as an invertible O_K-module, and mark the sections A=x, B=1−x, C=1 with A+B=C. At each finite place normalize by a generator of L. The three local valuations are nonnegative and at least one is zero. In fact at most one is positive: if two are in the maximal ideal, the relation puts the third there. Thus each nonzero local contact has a **named leg and an integer length** m_v. Its support is exactly the Lean radical condition. This is not the same as a support-only conductor, even when all local markings come from one line.

At infinity use the quotient metric
```
||z||_σ = |σ(z)| / max(1,|σ(x)|,|1−σ(x)|).
```
With the usual archimedean multiplicities, the arithmetic degree of this line divided by [K:Q] is h([x:1−x:1]); it differs from h(x) by at most log 2 and by zero at every finite place. If D_red is the reduced contact divisor, deg(D_red)/[K:Q] is the logarithmic radical. The inverse different, metrized by the absolute embeddings via the trace identification of the relative dualizing line, has arithmetic degree log |disc K|. Thus these are degrees of three distinct parts of the same proposed comparison, not interchangeable measures of its size. Recording these degrees does **not** give the ABC inequality; it identifies precisely the inequality the missing structure would have to prove.

## The Frey comparison is naturally over a square-root gerbe

Over S=Spec(O_K[1/2]), form the groupoid of square roots (N,N^⊗2≅L). Its obstruction is the Kummer class δ(L)∈H²(S,μ₂), which vanishes exactly when L has a square root. Over this gerbe the marked sections A,B can serve as Weierstrass coefficients of weight two:
```
Y² = X(X−A)(X+B).
```
Here X has weight two and Y weight three relative to N. The local invariants are c₄=16(A²+AB+B²) and Δ=16 A²B²C², interpreted as sections with the corresponding weights. In particular Δ has weight 12 over N, hence is a section of L⁶. At any odd place where m_v>0, the primitive coefficients give c₄ a unit, so this Weierstrass model is minimal and multiplicative, with discriminant valuation 2m_v and conductor exponent one. At m_v=0 it has good reduction. Thus the same marked integral model carries both the *amount* of degeneration and its reduced location on this punctured base.

The gerbe is not an inessential choice, even for a single explicit point. Take K=Q(sqrt(−35)), ω=(1+sqrt(−35))/2, and x=3/ω. The polynomial of ω is t²−t+9. The prime 2 is inert. The two primes over 3 are p=(3,ω) and p'=(3,ω−1), and (ω)=p². The ideal p is not principal because the norm a²+ab+9b² cannot equal 3. Minkowski's bound (2/π)sqrt(35)<4 shows every class has a representative of norm 1, 2, or 3, so the class group has just the two classes 1 and [p]; localizing at the principal prime over 2 does not change it. Now the valuations of 3/ω at p and p' are −1 and 1. Hence L=(1,x)=p^−1 has no square root on S. A local collection of primitive Frey models therefore cannot be glued by simply declaring a weight-one line N with N²=L. This is an obstruction to *this* coefficient-line descent, not an obstruction to all absolute comparison constructions.

## A second mark is necessary to fix actual good-prime Frobenius

Even if L is trivial, the line, contact depths and archimedean norm do not select a unit-twist framing. For x=2 over Q use A=2, B=−1. The curve E:y²=t(t−1)(t−2) and its twist E':y²=2t(t−1)(t−2) give two square-root framings away from 2. Their odd-prime degeneration data agree, yet at 5 the point counts are 8 and 4, so the Frobenius traces are −2 and 2. This is a concrete test against gluing merely by a divisor and a norm. The real structure or the actual comparison data must fix the twist, or the output remains a genuine groupoid rather than a single collection of Euler factors.

What is missing: the genuine Frobenius-modification geometry that can descend such marks, the dyadic and real comparisons, and a quantitative height or positivity argument. The local formulas above are exact tests to carry into the released proof dependencies when a candidate common construction is identified.
