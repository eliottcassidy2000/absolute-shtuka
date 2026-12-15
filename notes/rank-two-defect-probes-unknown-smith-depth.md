# Adaptive rank-two defect probes with both Smith lengths unknown

The [source trace and named projection oracle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e09585d857ea5d0a737773f8ca7ef20953034920/notes/projective-defect-probe-and-release-type-trace.md) models the local term in [released P.M33392](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M33392.lean#L26-L36) by the surviving image defect of a named row. The trace solves the unrestricted fixed bank and the adaptive search when the defect quotient is cyclic of known length. Here is the missing rank-two adaptive case: no Smith lengths are provided.

Let R be a DVR with uniformizer π and residue field cardinality q. Fix k≥1, let L=R², and promise only π^kL⊆M⊆L. A permitted query is a primitive row s; it returns e(s) defined by s(M)=π^e(s)R. The goal is to reconstruct the actual embedded lattice M, not its unmarked Smith type.

**The exact worst-case number of queries is q+1+(k−1)(q−1).** In particular, over Z₂ through depth four there are 83 lattices in the model: six adaptive queries suffice and are necessary, while a predetermined bank needs 24. Relative to the known-cyclic-length result in the source trace, arbitrary Smith lengths cost just one extra query in the worst case.

## Normal form

Let a≤b be the Smith valuations, d=b−a. Dividing M by π^a gives a cyclic quotient of length d; this follows by putting the two invariant factors in Smith form. If d=0 the lattice is π^aL. Otherwise it is π^a times the kernel of a primitive row α modulo π^d. For any s the answer is a plus the length of the common projective prefix of s and α, capped at d. This follows from the explicit basis for the row kernel in the source trace; multiplication by π^a translates all returned valuations by a. The prefix tree has q+1 root directions and q child directions at each lower split.

## Upper bound

Read one row in each root direction. At most one can return more than a, so the minimum is a. If all are equal then d=0. Otherwise let the above-minimum row return a+ℓ; its first ℓ digits give the hidden prefix. If ℓ=k−a the search is complete. Otherwise the same row already rules out its next child **if there is a next child**. Test every other child, up to q−1 rows. An answer above a+ℓ extends the prefix (possibly by several digits); if all these rows fail to exceed it then d=ℓ. Repeat through at most k−1 lower splits. In particular the last untested child cannot simply be inferred when d is unknown: “the prefix ends here” is an admissible alternative. The earlier row pays for that ambiguity by eliminating one child.

## Lower bound

It is enough to advise the observer in advance that a=0, but not d. Answer zero while at least one root remains entirely unqueried. The depth-zero lattice and a positive-depth lattice in that root still agree. At the first query in the last root, answer one. Now there is a depth-one prefix consistent with the transcript; if k>1, the q−1 child subtrees not hit by this query are also available for a deeper prefix. At a stage of current depth ℓ, compare the lattice that ends at ℓ against all extensions in as-yet unvisited child subtrees. Return ℓ on the first query in each of these subtrees except the last one, and answer ℓ+1 on the first query in the last one. Queries in discarded subtrees, or outside the prefix, have already determined prefix answers and do not shorten the search. The last answer selects that child and rules out its own next child conditionally on further extension. Induction forces q+1 queries at the root and q−1 at every subsequent split. All answers remain consistent with one lattice and no direction is reused as a newly eliminated child.

## Checks and archive routes

Independent finite minimax on the full candidate sets (including scalar lattices) gave the following triples of residue cardinality, max depth, and optimal query count:
```
(2,1): 3; (2,2): 4; (2,3): 5; (2,4): 6
(3,1): 4; (3,2): 6; (4,1): 5; (4,2): 8
```
The candidate counts in that order are 5, 15, 37, 83, 6, 23, 7, 33. The model uses the finite projective prefixes, response partitions, and exact recursive minimax, not random queries.

The [atlas marked-lattice entry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) separates content from direction. Here the minimum returns content and the strict excess reads the direction; the previously read row pays for one excluded child when content is not the only unknown. Compare [the bonding-map defect test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/defect-survival-under-bonding-maps.md) and [the each-problem prime-power hidden-sheet entry](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/prime-power-hidden-sheet-composition.md): keeping enough information to reconstruct one fixed chart is not a composition law. The [translation on projective quadratic cost](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) concerns arbitrary coefficient weights and a Hilbert–Schmidt budget, not the named row oracle. Higher-rank arbitrary lattices, proof-term use of the exact kernel correction, and geometric transport across different primes are not settled by this rank-two calculation.
