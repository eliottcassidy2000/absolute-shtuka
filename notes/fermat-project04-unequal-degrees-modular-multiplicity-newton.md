# Project 04: restore the unweighted Newton profile without splitting

Let A be a finite product of finite field extensions K_i of a complete discretely valued comparison field K. Write d_i=[K_i:K] and let n be the number of factors. All component valuations extend that of K. The Newton slope multiset of the ordinary multiplication operator on A records each valuation with multiplicity d_i. [Ramanujan's mixed-degree example](https://github.com/eliottcassidy2000/math/commit/3ff7524fc355c2b5c502c99e9e75bbd78ce2fba2) shows that the resulting weight can erase the unweighted depths. This note concerns comparison operators, not changes to the Lean proof or Scholze's construction.

## Exact native criterion

The full multiplication characteristic polynomial determines the unweighted depth multiset for all integral inputs precisely when any two subsets of the factor index set with the same degree sum have the same cardinality.

For sufficiency, the multiplicity of each slope is such a degree sum, so it determines the number of factors at that slope. Count zero roots by the degree drop after removing powers of T. For necessity, let subsets I and J have the same degree sum but different cardinalities. Use only scalar component values 1 and pi, putting 1 on I in one input and on J in the other. The two characteristic polynomials are literally equal, yet the unweighted profiles differ. The same argument applies to clipping at any threshold at which the two chosen scalar depths are distinct (use 0 instead of pi when the threshold is between 0 and the first positive depth). Equal degrees are sufficient, not necessary. For example degrees (2,3,4) have no equal sums at distinct cardinalities; degrees (1,1,2) fail.

## A modular repair using one rational operator

Choose an integer L>n coprime to every d_i. For each degree d, let a_d be the least positive inverse of d modulo L. Instead of the regular representation, multiply on the A-module made of a_(d_i) copies of K_i for each factor. The same operator is available when factors do not split, and is invariant up to isomorphism under all permutations of isomorphic factors. Its multiplicity at any slope is the sum of a_(d_i)d_i over the factors at that slope. Reduce this multiplicity modulo L to obtain the exact number of factors there, because at most n factors contribute. The infinity slope and clipped bins follow by the same rule. No phase addresses are recovered.

This is an operator over K, not a descent requiring field-valued eigenvalues. The rank is at most (L-1) times the native rank, and no full least-common-multiple balancing is necessary. For d=(1,1,2), choose L=5. The new weights (1,1,6) distinguish two shallow linear factors from one shallow quadratic factor by their multiplicities 2 and 6, which reduce to 2 and 1. Uniform replicated weight 2 also handles this small case and happens to have smaller rank; the modular construction is a guarantee, not a minimum-rank theorem.

More generally a prescribed multiplicity bank works exactly when its weighted subset sums are cardinality-rigid. Minimizing the comparison rank is therefore a finite integer design problem with divisibility constraints w_i in d_i times the positive integers. If repeated degree is to remain unlabelled in the design, require the same multiplier on its class. The criterion does not rely on those constraints but the operator construction does.

## Precision caveat

The claim is about multiplicity readout from the Newton polygon. One can use all coefficients to adequate finite precision for a clipped profile when the available valuations lie on a common discrete grid, but this repair does not assert an optimal coefficient set or per-slot precision. Neither a signature modulo residue characteristic nor a scalar determinant substitutes for the integer horizontal lengths of the polygon. This is a local comparison observer, not a scheme-theoretic coordinate-descent replacement.
