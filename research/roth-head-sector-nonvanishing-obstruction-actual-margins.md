# The released Roth margins rule out the common head-only construction

The [prime-independent head-sector matrix](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ed17308aafbdc23fd2ce9b1b6adc87eb7772efd/research/roth-terminal-head-sector-integral-admissibility-matrix.md) gives a literal common integral presentation for a restricted terminal construction. Does it contain a nonvanishing Roth witness at the actual margins? **No**, over characteristic zero and at every prime where the two end coefficients of the binary form survive. Thus this particular common integral candidate cannot replace the higher-coordinate construction. This is about the recursively generated head sector, not a characterization of the full Witt filtration's intersection with the head-polynomial ring.

## Released inequalities, in the same weight frame

In [M07083:29–34,114–144,168–182](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L29-L182), H=min(x,y), λ=log H/J>0, τ_X,τ_Y≥λ, and s=1/(K+e)≤1/4. In [M10391:36–70](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L70), the two factor rows are (Y^K,1) and (X^g,Y^g) with g=3h. Its admissible-parameter inequality κ(t₀−1)≥e+1+4(d+2)/k gives
```
γ₀ = λ[(1+s)(K+e)−κ(t₀−1)] < Kλ,
γ₁ = 4h(1+s)λ ≤ 5hλ < 2gλ.
```
Both margins are strict at the comparisons that matter. The integer relation is Z−F(X,Y) with F homogeneous of degree d. We deliberately **relax** the weights to (λ,λ,min(τ_Z,dλ)), so the resulting weight spaces only grow, and drop the ordinary-degree bound whenever taking an ideal upper bound. Nonvanishing is impossible even after this relaxation.

## Weighted quotient proof

Work in S=k[X,Y,Z]/(Z−F), with the induced graded filtration by relaxed weights. If the Z weight is strictly smaller than dλ, the top form of the relation is −F. The top form of any multiple of the relation is its product with −F, because the ambient weighted graded ring is a domain. Thus gr(S)=k[X,Y,Z]/(F). If the weights are equal the relation is homogeneous and gr(S)=S. In the first case, X and Y are non-zero-divisors in gr(S) whenever F(0,1)F(1,0)≠0: neither variable divides F in the polynomial UFD. In the second case S is already a polynomial ring on X,Y. Therefore multiplying any nonzero quotient class by X or Y raises its filtration weight by precisely λ, not merely by at most λ. This proof works also if a relaxed coordinate weight is zero.

At stage one, pass to the graph quotient: the relation space vanishes, and the Y branch forces the remaining class into (Y^K). A nonzero such class needs weight at least Kλ, above γ₀. Thus every stage-one class vanishes in S. At stage two the surviving class would have to belong to both (X^g) and (Y^g). In S≅k[X,Y], their intersection is (X^gY^g); every nonzero member needs at least 2gλ by the preceding weight rule. The cap is γ₁<2gλ. Thus every member of the constructed ordinary head sector vanishes on the graph Z=F(X,Y), and hence at the named point.

The endpoint condition is essential to this argument. For F=X^d, the cheap variable Z is literally a high power of X, so the first exact increase statement fails. For the source's nontrivial irreducible homogeneous form of degree d≥3, both endpoint coefficients are nonzero in characteristic zero; modulo a prime one must additionally check that both survive. An integral head witness nonzero at the integer point is already ruled out in characteristic zero, independent of exceptional primes.

## Next actual reconstruction target

The minimal next sector must retain some non-head Witt information. It is not enough to enlarge the available integral coefficients, select a lucky basis in the same head space, or retain the full head determinant. One useful next test is to name a single higher-digit monomial channel before the prime is chosen and check exactly where it breaks the non-zero-divisor argument. The source's higher-branch construction, not the terminal prime-field descent alone, is where that additional structure enters.

For the archive comparison: [named coefficient descent](https://github.com/eliottcassidy2000/abstract-structures/commit/0ef0c5cff512c4f1f2aaa714a7cc69787cbdaf60) preserves field coefficients; the [marked staircase](https://github.com/eliottcassidy2000/translations/commit/c88b31a98d24f18a5fdb5234680259f8a0c1acf6) preserves allowable monomials. The [cross-prime local congruence problem card](https://github.com/eliottcassidy2000/each-problem/commit/594adfc908b68424e69cac5e9e20a6d0b802b8fc) explains the missing common transport. [A separate sparse matching occurrence](https://github.com/eliottcassidy2000/numerology/commit/862a2a526c91100655f09f389d2ae1dadf02ffd9) was a search cue, not proof evidence.
