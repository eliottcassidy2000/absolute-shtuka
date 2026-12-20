# A non-field fifth-seam exception, and the full binary dimension-four census

The [five-field-seam result](https://github.com/eliottcassidy2000/abstract-structures/blob/13c713d60fd687e071f3f01f91ef7d5cfa3f41db/abstract-concepts/witt-five-field-seams-cross-ratio-rigidity.md) leaves a genuine extra exception for non-field spreads. In V⊕V, V=F2⁴, take the two axes and the graphs of I,A,B, where the binary columns, low bit first, are

    A = (2,4,8,5), B = (13,6,2,3).

These five seams are pairwise transverse. The pinned scalar Boolean-degree-four patch space has dimension 5, not the whole-punctured-seam dimension 4. No change of coordinates makes this a subset of a Desarguesian field spread: normalizing three field lines to 0,∞,1 would make A similar to scalar multiplication, whereas A has nonsquarefree minimal polynomial (t²+t+1)².

## What makes the exception

There is a common two-dimensional binary plane U with A|U having order three and B|U=A|U+I. The five seams split U⊕U into its five punctured 2-planes. In the example U={0,7,9,14}. The sum of the indicator of U⊕U and the indicator of the horizontal seam is a pinned degree-four patch, since each indicated space has codimension four. It is supported on the permitted seams and is nonconstant on each of their punctured parts. It has a literal subspace explanation, rather than being just a rank anomaly.

In dimension four, the exact census below shows that *all* extra patches arise from such two-planes. The five common planes in the field exception contribute four additional dimensions: on any fixed punctured seam the five planes partition the 15 points into five triples, and a sum of the five plane patches is constant on every punctured seam only if the five coefficients are all equal. With one common plane the new patch gives exactly one extra direction.

## Rank certificate and exact counts

Normalize ordered seams to the axes, graph I, graph A, graph B. The transverse conditions are invertibility of A,A+I,B,B+I,B+A. Up to conjugacy, the five possibilities for A are the two primary forms for t²+t+1 and the three irreducible quartics. Encode matrices with their columns as consecutive low-to-high hexadecimal nibbles. Enumerate B=0,…,65535 subject to the three tests. For each pair restrict the 93 squarefree monomials of degree ≤3 to the 75 nonzero seam sites. The dimension is 75 minus the rank, by complementary-degree Boolean duality, with the pin already excluded.

| A code | Dimension 4 | Dimension 5 | Dimension 8 |
|---|---:|---:|---:|
| c832 | 1572 | 75 | 1 |
| 5842 | 1568 | 16 | 0 |
| 3842 | 1568 | 0 | 0 |
| 9842 | 1568 | 0 | 0 |
| f842 | 1568 | 0 | 0 |

Replay for the common planes: list all 35 sets {0,u,v,u+v}; retain the ones invariant under A with Bx=Ax+x for x=u,v. The dimension-four entries all have zero such planes, dimension-five exactly one, dimension-eight five. The counts of eligible B on each plane can also be seen directly. In the two-plane quotient A induces the irreducible quadratic action; the only possible B there is A+I. There are then 16 free choices of the cross block. For c832 there are five possible U and only B=A+I is shared between different U, giving 5×15+1. For 5842 there is one U, giving 16. The quartic forms have no invariant two-plane.

The GL(4,2) conjugacy class sizes are 112,1680,1344,1344,1344. Thus over all 9,167,872 named normalized pairs (A,B), precisely 35,280 have dimension five and 112 have dimension eight. This is a full dimension-four binary result, without a claim for arbitrary n or for an extra Frobenius constraint.
