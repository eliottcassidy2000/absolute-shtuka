# Project Zeros: optimal common phase preserves the output first moment

Continue the [centered integer approximation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2067d1ff17477268e4fb312b3b11b4489af51fa/sources/heraclitus-project-zeros-centered-integer-approximation.md). The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) is the public source entry point. The alternate reading-edition head is still [fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6). The following source edges are from the pinned original archive, not guesses based on names.

| Original item | What actually passes |
| --- | --- |
| [M49636, v463997](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M49636.lean#L21) | The integral of the real scalar against the distribution, i.e. its unnormalized first moment. |
| [M67548, w749305](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M67548.lean#L47-L50) | That scalar is additive for the indexed support-fiber operation: converge on each input and output, then use the finite identity w122465. |
| [M12300, w931324](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L57-L58) | The finite named-set wrapper transfers the same additive first-moment law. |
| [M67548, w411012](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M67548.lean#L112-L119) and [M12300, w318305](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L70-L72) | Real input shifts pass to the output by their sum. The proof first uses integer floors of the shifts at the common scale, then takes the limit. |
| [M06609, w559687/w850398](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L57) | Squared metric loss under monotone scalar composition is the integral of the squared scalar loss. |

## Optimal phase, with an exact mean constraint for free

Take a finite family of clipped scalar distributions and the same scale Q=p^e. Push them by x->Qx and sum them as a finite measure mu. Consider the phase grid and scaled error:

    q_theta(y) = theta + floor(y−theta+1/2),
    e_theta(y) = q_theta(y)−y,
    E(theta) = integral e_theta(y)^2 dmu(y).

A minimizer exists on the phase circle, because squared error is continuous even when the signed error jumps from +1/2 to −1/2. Each fixed y contributes mean square 1/12 under a uniform phase, hence min E <= mu(R)/12.

The new point: **every global minimizer also has integral e_theta dmu=0**. For each theta, the phase-boundary set is the residue theta+1/2 modulo 1. Write its mass as m. Away from that residue the derivative of squared loss is twice the signed error. At a boundary its left derivative is +1 and its right derivative is −1. All pointwise squared losses are uniformly 1-Lipschitz in theta (the distance to a translated integer grid is 1-Lipschitz and at most 1/2). Thus dominated convergence licenses the one-sided derivatives of E. They have downward jump 2m. At a minimizer the left derivative must be nonpositive and the right nonnegative; because the jump is downward, both are zero and m=0. Their common value is twice the signed error integral. This proof does not require nonatomic inputs.

Scale back. The aggregate squared input loss is at most total mass/(12Q²), **and** the sum of the first moments is exactly conserved. The sum law w931324 then yields *exactly the original clipped-family output first moment* at every marked evaluation, not merely a norm tolerance. Individual input first moments need not be preserved, and clipping bias relative to the unclipped family is separate. The integer part is realized by the same bounded integer discretization with the enlarged radius from the preceding note. The phase shift theta/Q is recorded on each input, so w318305 passes their sum to the output. None of this changes which Frobenius scales are available. The aggregate input estimate does not turn the source's triangle-inequality output metric bound into an equality.

## Finite algorithm and sharpness

For finite atomic inputs, split the phase circle at their midpoint residues. Inside an interval all integer choices are fixed; E is a quadratic with positive coefficient equal to the total mass. Solve its linear derivative per interval, retain roots lying inside, and choose the least energy. Positive-mass breakpoints cannot minimize. For two unit atoms at 0 and 1/3 at Q=1 the phase 1/6 gives residuals +1/6 and −1/6, aggregate energy 1/18, and keeps their summed moment 1/3. A scalar uniform residue distribution shows the universal constant 1/12 cannot be improved; it has the same energy at every phase. The conclusion is a source-checked transfer plus a real-analysis lemma, not a rechecked Lean build, a global phase selector, or cross-prime gluing.
