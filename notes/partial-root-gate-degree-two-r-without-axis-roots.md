# A collision curve removes the extra degree from an axis-free partial root gate

The [partial-splitting construction](https://github.com/eliottcassidy2000/math/blob/56f4b85be1d7881a56a921badac4a9eee88c3e60/research/ramanujan_roth_root_gate_partial_split_arbitrary_root_sets_20261215.md) attains the optimal whole-torus root correction at degree 2r, possibly with an axis root; allowing degree 2r+1 avoided both axes. For **every r≥2**, and every sufficiently large prime p (p>64r⁴ suffices), **degree 2r already avoids both axes** for every prescribed r-element unit root set. At r=2 and r=3 it does so at every odd prime where the set exists. For r=1, degree 3 is necessary and sufficient if both axes are excluded.

## Marked weights and parameter accounting

Let S⊂F_p^× have cardinality r. Set g(t)=∏_(a∈S)(t−a), and choose h₀ of degree <r with h₀(a)=1/[a²g′(a)²]. As in the [exact Fourier criterion](https://github.com/eliottcassidy2000/math/blob/1b28317988a537dc4b5297d8154ce06c6c5c15e1/research/roth_fixed_axis_root_gate_exact_fourier_degree_binomial_extremizer_20261215.md), every f=g(h₀+c g) has maximally delayed first root moment, so the correction has degree p−1−r. We want c nonzero and h₀+c g squarefree with **no** F_p-root, including 0. The affine values of R(t)=−h₀(t)/g(t) off S are precisely the forbidden parameters. Put Δ=(p−r)−|im R|. There are r+Δ parameters left, with at most one lost to c=0 and at most r−1 further lost to repeated roots: each repeated root must be nonrational and uses at least two conjugate critical points of R, whose total number is ≤2r−2. Distinct c cannot share a root because h₀ and g are coprime. Thus at least Δ good parameters survive. At r≤3 repeated nonrational roots are impossible in a degree-r polynomial, so there are already at least r−1 good parameters independent of Δ. At r=1 an additional affine linear factor cannot avoid all rational roots; an irreducible quadratic scaled to the desired marked value gives degree 3.

## Rational simple poles force an ordinary value collision

Take distinct a,b∈S. The plane collision polynomial is
```
 C(x,y)=(h₀(x)g(y)−h₀(y)g(x))/(x−y).
```
Its degree is at most 2r−2. The point (a,b) is a rational smooth point of C=0: the denominator is nonzero there and the x partial is −h₀(b)g′(a)/(a−b), nonzero. Thus there is a unique geometric component through this point and it is Frobenius invariant, hence absolutely irreducible over F_p. Its projective closure has degree d≤2r−2. It is not any of the forbidden lines: those are the diagonal, the line at infinity, and the 2r vertical/horizontal pole lines. For the diagonal, the substitution is the nonzero derivative numerator up to sign. A pole line is not a component since substitution leaves a nonzero multiple of g divided by its simple factor. The line at infinity is not the closure of an affine component.

The [Aubry–Perret extension of the Weil bound to singular curves](https://www.i2m.univ-amu.fr/perso/yves.aubry/ManuscriptaMathematica1995.pdf#page=2), with plane arithmetic genus (d−1)(d−2)/2, gives at least
```
 p+1 − (d−1)(d−2) sqrt(p) − (2r+2)d
```
rational points left after removing the forbidden lines via Bézout. Each is an ordered pair of distinct ordinary t values with R(x)=R(y). If a fiber has m elements, m(m−1)≤r(m−1) since m≤r. Thus Δ is at least the number of these pairs divided by r. The displayed count is positive, indeed >p/3, for p>64r⁴. This supplies collision slack before the parameter exclusions, without increasing degree. It is uniform in the chosen set S. As an exact finite check, all 57,152 prescribed root sets tested at p=5,7,11,13,17,19,23 with 2≤r≤min(5,p−1) admitted a degree-2r squarefree choice without either axis. That check is not used in the general bound.

This gives optimal **report degree for the root correction** with a degree-2r form. At large p, the low-degree nonroot polynomial does not change the top correction coefficient when it is added. It does not assert that 2r is minimal for every root set, that a complementary factor may be varied for a fixed Roth form, or that the choices descend to one integral form over all primes.
