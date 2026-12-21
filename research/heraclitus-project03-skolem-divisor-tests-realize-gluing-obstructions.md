# Skolem phase gluing can fail even when every pair agrees

Continue the [factorized all-zero Skolem reader](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b4b247b01149a15782d74fcae7c4b231858275f/research/heraclitus-project03-skolem-factorized-cyclotomic-phase-tests.md) and [Euclid's phase orbits](https://github.com/eliottcassidy2000/absolute-shtuka/blob/db55dbcee47911ba1a84cc3885360c7599c77636/research/euclid-project03-skolem-phase-orbits-all-zero-branch.md). The reading edition at [f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md) is unchanged. This checks what the grouping step [M10217 w481071](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L98) can realize and exactly which phase-count calculation respects the all-zero split in [M28172](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L49-L59). It is not a Lean rebuild or an improvement to the nondegenerate bound.

## Every local divisor predicate really occurs

Fix a conductor L and any subset S of its divisors. The nonnegative periodic function F(n)=1_[gcd(n,L) not in S] has a unique rational expansion
```
F(n)=Σ_{d|L} a_d 1_[d|n],
a_d=Σ_{c|d} μ(d/c) 1_[c not in S].
```
This is divisor-lattice inversion. The root-of-unity identity d·1_[d|n]=Σ_{j=0}^{d−1}ζ_d^(jn) realizes each summand. Multiply by L so the coefficients become integers, combine equal phases, and then multiply by β^n for an integer β≥2. The resulting exponential polynomial has a single torsion group (all roots are β times roots of unity), integral constant input polynomials, and exactly the requested zero strata. For multiple groups use distinct positive integer β to keep the group ratios nontorsion. The summed sequence is positive unless all local functions vanish, so this construction avoids any exceptional cancellation. It is a rational integer recurrence: use the product of the scaled cyclotomic monic factors of the contributing roots, which have integer coefficients.

For an explicit pairwise-but-not-joint obstruction, take three prime flags a=1_[2|n], b=1_[3|n], c=1_[5|n]. Ask for a=b, b=c, and a≠c, as local zero requirements on conductors 6,15,10 respectively. Every two requirements are realized by an integer address (n=1,3,2 respectively for the pairs of constraints), but all three are inconsistent. The local nonnegative functions are a+b−2ab, b+c−2bc, and 1−a−c+2ac, so the phase realization above is explicit. Thus solving all pairwise overlaps cannot in general certify the simultaneous zero branch, precisely because the original index is shared. This is a mathematical transfer from the finite marked overlaps in the [Selfridge thread](https://github.com/eliottcassidy2000/math/blob/7c98f4d34245d2984b25993e21382d9ca169dbc7/research/heraclitus-selfridge-seven-essential-phase-types-and-pooled-budget.md), not a claim about ordinary prime coincidences.

## Exact finite-count aggregation without listing residues

For the periodic part of the all-zero branch, expand **allowed** local phases instead, as arrays A_i(d) over their divisors. Multiply using the lcm product
```
(A⋆B)(D)=Σ_{lcm(d,e)=D} A(d)B(e).
```
The final array C yields exactly Σ_D C(D) floor(X/D) indices from 1 through X, with density Σ_D C(D)/D and absolute prefix discrepancy at most Σ_D |C(D)|. This uses 1_[d|n]1_[e|n]=1_[lcm(d,e)|n], and retains compatibility without scanning the full factorial period. It need not be small for all inputs; it can be sparse when most coefficients vanish. Finite exceptional coefficient roots from the preceding local-root algorithm must still be tested at their actual address and added only if not already counted by the periodic part.
