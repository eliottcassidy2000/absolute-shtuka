# A marked hypergraph overlap test, and where the shtuka definition is still missing

## Source distinction

The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/) documents the checked Lean statements and proof projects from the Alpöge–Anonymous–Claude release. That index is evidence for the verified theorems, not an author-stated definition of an absolute shtuka. [Ulam's December 15 reconstruction](https://www.ulam.ai/archive/shtukas-over-spec-z.pdf), especially Sections 5, 16 and 17, is a concrete definition to test: filtered rational objects with real-valued dimension, prime-local comparisons, a compatibility inequality, and reductions with Frobenius invariance. Its authors explicitly identify the attribution to the announced notion as their inference. [Scholze's Gestalten, Lecture IX](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=85) instead describes a geometric target: a bundle on a family over Spec Z with an equivariant scaling action extending local Frobenius, possibly with zeros and poles. These three source statements are not interchangeable. I have not found an author-stated identification of the Ulam reconstruction with Alpöge's candidate.

## Keep the coefficient maps on overlaps

There are three levels one might call “the hypergraph”: the incidence relation, its simplicial shadow (faces or its dual overlap nerve), and a diagram of modules and restriction/inclusion maps attached to those faces. [Dowker's homology theorem](https://doi.org/10.2307/1969768) concerns the relation and its two associated complexes. It does not assert that the bare complexes retain a marked integral coefficient diagram. The following finite test is one precise way to tell the difference.

Let A,B,C be lattices in a common rational vector space. Make a formal sum P of three copies, identifying the pairwise intersection maps; equivalently quotient A⊕B⊕C by the pairs (u,−u,0), (u,0,−u), (0,u,−u) at the corresponding intersections. There is a surjection P→A+B+C. Its exact kernel is
```
[A ∩ (B+C)] / [(A∩B)+(A∩C)].
```
To see this, a representative (a,b,c) with a+b+c=0 maps to the class of a in the displayed quotient. Any requested class has a decomposition a=−b−c. The map is well-defined because the pairwise gluing relations change the first component only by A∩B or A∩C. Conversely, if its class vanishes use just those two pairwise gluings to remove a, after which the remaining pair (b,−b) is a B∩C relation. The defect is therefore a missing **joint** relation, not a topological cycle of the underlying nerve. This kernel is finite for full lattices. Tensoring by a fixed finite free module repeats the defect by its rank: choose a basis and observe that all the sums and intersections are taken componentwise. Reduction to a residue field is not that flat operation and cannot be assumed to preserve the kernel.

## Same topology and pairwise Smith data, arbitrary torsion difference

Over Z in rank three fix an integer n>1 and L=n Z³. Take
```
A=L+Z e1,   B=L+Z e2,
C=L+Z(e1+e2)  in the dependent chart,
C=L+Z e3      in the independent chart.
```
In both charts each pairwise intersection and the triple intersection are exactly L. Every A/L, B/L, C/L is Z/n. The two directional quotients at each pair are Z/n, hence all relative pair Smith data agree (at prime p the exponents are −v_p(n),0,+v_p(n)). Modulo L the marked generators are three distinct primitive lines in either case. In the dependent chart A⊆B+C, so the kernel is Z/n. In the independent chart A∩(B+C)=L and the kernel vanishes. Direct sums on disjoint named coordinates realize any finite abelian kernel against a zero-kernel comparison with identical pairwise Smith data. One may localize those **same integer diagrams** at every prime; this is ordinary CRT-compatible integral linear algebra, not Frobenius descent.

If desired put the three chart labels on marked cyclic triangles of a tournament: pick a common vertex o and three disjoint pairs a_i,b_i, orient o→a_i→b_i→o, then orient every other arc arbitrarily. Select those three triangles as the chart hyperedges; we do not require they are all cyclic triples. Their overlap nerve is the same filled triangle in both models and the selected triangles' simplicial shadow is a union of three triangles at o. Neither identifies the relation e1+e2−(e1+e2)=0 between the three named marks. In arithmetic terms it is the failure of simultaneous splitting, stronger than seeing that each pair splits.

The repository's [older information-geometry reflection and its correction](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/07-reflections/information-geometry-of-tournaments.md) and [directed-triangle versus SCC topologies](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/05-knowledge/results/nim39_fraction_dynamics_20261210/TOURNAMENT-TOPOLOGY.md) already warn against confusing topological carriers. The [matrix-halves atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) supplies the named middle module, and the [ramified Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) supplies the distinction between an integral module and a split scalar summary. The next meaningful test on the release is to specify actual comparison maps, a common composition carrier and the action on their joint relations. Nothing in this finite example constructs that action, an absolute shtuka, or a proof of an elliptic-curve algorithm.
