# The 7/349 marked rational height has an exact two-shell test

Extend the [marked Eisenstein ideal](https://github.com/eliottcassidy2000/abstract-structures/blob/1ed21009360ff09adbe4bf5434a2d2f90ec8f4ab/concepts/shared-height/seven-349-common-donor-eisenstein-height.md). Set Q=7^N·349^M>1 and use the specified branches. The rational witness a/b is in lowest terms, b>0, with height H=max(|a|,b). In Z[ω], ω²+ω+1=0, it corresponds to `z=b+(1−ω)a` in the principal ideal with generator `α=(3+ω)^N(17−3ω)^M`. Norm z=b²+3ab+3a². The least height can be found exactly at **every** pair (N,M): search the six unit multiples of α and the six unit multiples of (1−ω)α, and no other factors. Moreover there is a closed sector test for which shell wins.

Rotate α by a unit into the sector of angles [−30°,30°], writing z₀=x+yω. The condition in integer coordinates is x≥0, −x≤y≤x/2. Then:
- If y≤0, the minimum is max(−y,x+y), from the unit shell.
- If 0≤y≤x/2, the unit-shell height is x−y and the norm-three shell height is max(x−2y,3y). Their minimum is the answer; the second shell is strictly better exactly when 0<4y<x.

In particular at (N,M)=(7,0) the rotated generator has (x,y)=(1006,249), and its unit-shell best is 757. The true optimum is **508/747**, height **747**, from the norm-three factor. Thus minimizing the norm first and examining just its six associates can miss the actual height optimum, already on the 7-only rail.

## Why two shells suffice

From the unit formulas below there is a primitive candidate of height ≤√Q. For y≥0 use x−y and note x²−xy+y²≥(x−y)². For y≤0 use max(−y,x+y) and bound each square by x²−xy+y². Thus every minimizing z=αβ has norm Q·Norm β≤7H²≤7Q. A norm-seven multiplier would force equality in the inequality b²+3ab+3a²≤7H², requiring |a|=|b|=H with the same sign, impossible for a primitive pair with Q>1. The only positive Eisenstein norms below 7 are 1,3,4: reduce mod 3 (norm 0 or 1) and mod 2 (even norm forces both coefficients even). Norm 4 is twice a unit and makes the pair imprimitive. Norm 3 is a unit times 1−ω. Both remaining shells are primitive, since at 7 and 349 just one of the two conjugate primes divides the ideal generator, and at 3 the norm-three factor uses only one ramified power, not the rational prime 3. Any denominator divisible by an active marked prime would make both coordinates divisible there, already excluded. The zero denominator would require the reduced numerator ±1, whose norm is 3, also impossible since Q≥7.

## Sector calculation

For x+yω the three unit choices up to sign have heights
`max(|y|,|x+y|)`, `max(|y−x|,|x−2y|)`, and `max(|x|,|y−2x|)`.
On the positive half-sector the second is least; on the negative one the first is least. Multiplication by 1−ω changes the coordinates to (x+y,2y−x), lying in the negative half-sector when y≥0. Its height is then max(x−2y,3y). When y≤0, use the associate multiplier 2+ω instead; the result (2x−y,x+y) lies in the positive half-sector and has height x−2y, no smaller than the original unit height. All boundary formulas agree when the chosen unit rotation is ambiguous.

Archive contrasts: [basis height of all marked line jets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a345b9b839dfb685022eb90c1954d7f97b156c7/sources/three-point-normalizer-exact-adelic-jet-lattice-basis-height.md) asks for two independent vectors, not one; [Pythagorean negative-Pell audits](https://github.com/eliottcassidy2000/math/blob/ca9cfcb702ba24ac6b946fed9a830feec6f42d28/04-computation/lrc14_negative_pell_normalized_unit_independent_audit_thm3858.py) keep the specific unit translate; [dyadic Schoenberg phase algebra](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/rectangle-transport-cosine-algebra.md) distinguishes the shape of a norm body from the scalar determinant. This solves the finite rational-height minimum in the marked scalar chart, not the pinned integral coefficient or source-sized g problem.
