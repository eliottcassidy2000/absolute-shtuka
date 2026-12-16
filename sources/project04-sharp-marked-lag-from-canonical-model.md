# The canonical model realizes the exact marked denominator lag in every dimension

The [curve transfer](project04-marked-denominator-to-field-sharp-unmarked-transfer.md) extends to any smooth projective positive-dimensional variety of general type in characteristic zero (over an algebraically closed field). Let q be the least positive degree in which the unmarked canonical ratios generate the whole function field. **The worst possible lag from the first marked denominator to full marked generation is exactly q.** The lower example uses a genuine pole divisor and realizes the entire unmarked degree ledger up to a shift, including skipped levels. It does not require the canonical bundle of the given smooth model to be basepoint free.

## Universal upper bound

In the [geometric valuation description](project04-valuation-sections-are-pluricanonical.md), take any effective common pole divisor B on a smooth model and let s be the first marked denominator, in degree m₀: s∈H⁰(m₀K−B) is nonzero. Multiplying every section in H⁰(qK) by s puts it in H⁰((m₀+q)K−B). Ratios cancel the common factor, so full generation begins no later than m₀+q. The assertion concerns first occurrence, not permanence at subsequent individual degrees.

## Exact shift from a genuine mark

Take the [BCHM canonical model](https://arxiv.org/abs/math/0610203) Y, with ample Q-Cartier K_Y and canonical singularities, and a smooth projective resolution π:X→Y. Write K_X=π* K_Y+E with E effective exceptional. Choose m₀>0 so that m₀K_Y is Cartier and very ample. Let A,D be two distinct members with no common component in this linear system. Their quotient as sections is a rational function whose exact pole divisor on Y is D. Choose both as general hyperplane sections, avoiding all finitely many centers of π-exceptional prime divisors. On X its exact pole divisor is therefore B=π*D: no exceptional component is hidden by cancellation. It is a legitimate pole mark in the function field.

For every integer m≥0, as coefficient spaces up to the scalar trivialization of D,
```
H⁰(X,mK_X−B) = H⁰(Y,O_Y((m−m₀)K_Y)).
```
The sheaf on the right is reflexive for indices that are not Cartier. To see this, use π_*O_X(mK_X)=O_Y(mK_Y) for canonical singularities: regularity on Y is checked on its codimension-one primes, and a reflexive pluricanonical section pulls back regularly since the discrepancies are nonnegative. Equivalently the divisor pullback of the effective Q-Cartier divisor of a section is effective, and mE adds only nonnegative exceptional orders. The converse follows by testing the nonexceptional primes. Then apply the projection formula with O_Y(−D), which is invertible. At m<m₀ the right side has no nonzero sections because a negative multiple of the ample Q-Cartier divisor K_Y cannot be effective. At m=m₀ it consists of constants. Above it, the ratios at m are exactly the unmarked ratios at m−m₀, since the identifications multiply by a common rational factor and canonical sections on Y and X have the same ratio fields. Thus the first full degree is m₀+q.

If the calculation is required on another smooth proper model of the same field, use the valuation definition: both the unweighted spaces and the marked coefficient space specified by the same rational function are intrinsic, so the equality of ratio fields does not depend on choosing this resolution. This gives an exact geometric obstruction to improving a denominator-only argument; it is not an arithmetic height bound or an absolute shtuka.
