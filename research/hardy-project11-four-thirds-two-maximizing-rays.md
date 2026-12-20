# The sharp 4/3 bound when two rays witness the level maxima

Take a finite, positively weighted rooted residue tree (for example the contracted path-label trie of a selector bundle). At each charged level the best separate read matches the heaviest node, while a common read matches the nodes along one terminal ray. Edge prices may be scaled by arbitrary positive factors depending only on level. If **two fixed rays contain a heaviest node at every charged level**, the minimum common failure cost is at most 4/3 times the separate cost. The factor is sharp as a supremum, already over binary residues.

This gives an upper bound in exactly the two-ray class containing [Euclid's deep binary lower construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cea6c1600eef6735d51fac4f02c323cc611dfda/research/euclid-project11-binary-many-level-four-thirds-family.md): any fixed leaf in the uniformly splitting bank together with the exceptional singleton covers all separate maxima. It does not assume just one transition between the two winners; arbitrarily many crossings of their mass profiles are allowed. The general trie with no two-ray cover is not settled by this proof.

## Overlap bound for the two decreasing mass profiles

Before the rays split they realize the separate maximum together. These levels contribute the same nonnegative costs to both candidate solutions and the separate optimizer, so remove them for the ratio bound. After the split divide masses by total path mass and normalize the remaining positive level weights to sum to one. The disjoint branch profiles f,g are nonincreasing functions on these levels, bounded by their initial masses a≥b≥0 with a+b≤1. If a=0 the costs coincide. Write A=E f, B=E g, and S=max(A,B), where E is the normalized weighted level average. The two candidate reads give common cost at most 1−S; the separate cost is 1−E max(f,g). Since min(f,g)≥fg/a, weighted Chebyshev for two decreasing sequences gives

    F := E max(f,g) ≤ A+B − AB/a.

For completeness, Chebyshev follows by taking i,j independently with the level weights: (f_i−f_j)(g_i−g_j)≥0, and its mean is twice E(fg)−2AB. It is the *shared order* of the rays, not the alphabet size, that controls the overlap.

If S≤b then A,B≤S≤a, and the right side is increasing in each mean up to S. Using a≤1−b≤1−S gives

    F ≤ 2S−S²/(1−S),     4F−1−3S ≤ −(3S−1)²/(1−S) ≤ 0.

If S≥b, at least one mean is at most b, so

    F ≤ S+b−Sb/(1−b).

Here 4F−1−3S is bounded by an affine function of S on [b,1−b]. At S=b its value is −(3b−1)²/(1−b); at S=1−b it is −b. Thus it is nonpositive throughout. This proves 1−S≤(4/3)(1−F). Reintroduce the common prefix to conclude.

Consequently a counterexample to a universal 4/3 bound must have level-maximizers that no pair of rays covers. This is a finite selector result, not an integral descent claim.

## Reduction of the general question to a nested three-ray fork

One can ignore the whole suffix of levels whose maximum mass is at most one quarter of the total mass. On those levels the separate failure is at least 3/4 of total price, while every common ray fails at most the total price, so they satisfy the required bound for *any* chosen ray. Since bin maxima are nonincreasing, these levels form a suffix. In the remaining truncated tree consider all nodes of normalized mass strictly greater than 1/4. Their terminal nodes are disjoint and hence there are at most three. Extending each terminal node to a ray covers every high-mass node, in particular every retained level winner. Prefix levels before the first split can be removed as before. If there are at most two such rays, the result above applies.

If there are three and they diverge together at the first split, their initial disjoint masses a1,a2,a3 exceed 1/4 and sum to at most 1. Give ray i probability at least (4−1/ai)/3. Such a distribution exists because these requirements are nonnegative and their sum is at most 1 by Σ1/ai≥9. A largest bin on ray i with mass M≤ai then contributes expected matched mass at least M(4−1/ai)/3≥(4M−1)/3. Thus the 4/3 bound holds pointwise in expectation before taking the level sum. No assumption of equal level weights is needed.

Consequently the only case not handled here is a **nested three-ray fork**: after removing common prefixes, first one surviving large ray splits off, and then the other two diverge at a later level. Levels in the intermediate two-group band matter; the simultaneous-fork probability argument does not handle them. This is a structural reduction for all depths, not a universal proof.
