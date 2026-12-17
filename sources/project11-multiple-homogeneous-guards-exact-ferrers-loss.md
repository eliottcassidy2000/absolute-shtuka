# Exact marked interpolation loss for a bank of homogeneous guards

The [single homogeneous guard argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4e650535a182c1632f8b476807ee416bda805a27/sources/project11-homogeneous-guard-exact-ferrers-loss.md) extends to an arbitrary finite bank of possibly different degrees and **different thresholds at each prime**. Keep x,y units. At p require v_p(Φ_l(x,y))<k_{p,l} for every l, with k_{p,l}≥1. Let K_p=max_l k_{p,l}. The set of slope residues in (Z/p^K_p)^× left after these tests need not be balanced above the first digit.

Let S_p be the union of its surviving full slope balls, and let e_p(j) be its one-dimensional p-ordering exponents. On the marked total-degree triangle i+j≤D, the exact losses are
`L_p(i,p−1)+e_p(j)`.
The same integer graph nodes work for a finite bank of primes, and adding more legal nodes cannot improve any loss. If S_p is empty there is no such local chart. This is an interpolation result and does not provide the auxiliary Witt polynomial or its global height estimate.

## Computing the exponents without an infinite search

Represent S_p by its finite prefix tree through depth K_p. Give each terminal full ball the inner list v_p(0!),v_p(1!),v_p(2!),…. At a nonterminal node, if its child lists are e_c(0),e_c(1),…, merge the increasing lists j+e_c(j) over surviving children, with repetitions. The merged list is the node's inner list. Thus factorial lists, not a count of surviving slopes alone, determine every loss. For finite D, only the first D+1 list entries at any node are needed.

To prove this, use the greedy valuation definition of a p-ordering. If exactly j preceding samples use one child ball, the factors from the other children are units and each same-child factor contributes one extra p plus its inner valuation. The child therefore offers next cost j+e_c(j). Choose the least offer. A full ball after dividing out its own prefix uses representatives 0,1,2,…; the falling factorial divides all values at least as much as its diagonal value j!, by the integrality of the binomial coefficients, also on Z_p by continuity. This proves the recursion by induction, including the universal bound for each resulting Newton column. Ties do not affect the merged list.

## Gluing the two axes

Homogeneity of each Φ_l makes its valuation depend only on u=y/x once x is a unit. Use the integral degree-preserving Newton basis
`∏_{a<i}(X−x_a) · ∏_{b<j}(Y−u_b X)`.
Its leading term is X^iY^j and the other terms are below it in y-degree then x-degree, in the same degree triangle. At the graph nodes y=xu, the factors from the second product become a unit x^j times the slope Newton column. Thus evaluations after dividing out the displayed losses are triangular with unit diagonals. The universal bounds on both Newton factors apply on the whole legal chart, proving optimality even against arbitrarily many additional samples. CRT independently pins the named integer x and slope nodes at each prime, at any finite precision high enough to retain the exact diagonal valuations and the guards; these same nodes then work for all evaluation precisions.

## A two-level example not captured by first-digit counts

At p=3 compare Φ=X−Y with threshold 2 (exclude slopes 1 mod 9). The surviving slopes over first digit 1 have two children; over first digit 2 they have three. Both first digits survive, just as without the guard. For the first six slope indices j=0,…,5 the guarded exponents are **0,0,1,1,2,3**, versus **0,0,1,1,2,2** unguarded. Indeed a two-child inner chart starts 0,0,1,1,…, a full chart starts 0,0,0,1,…, and the root merges the two lists after adding the corresponding j. A first-digit count would wrongly predict that the degree-five slope column loses only two digits.
