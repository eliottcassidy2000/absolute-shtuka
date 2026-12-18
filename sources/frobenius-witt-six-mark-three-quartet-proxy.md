# Three quartet reads recover the six-mark split-Witt proxy

The recent [two-anchor reconstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/c554d755e24207db032c31597363c4740ae534c0/abstract-concepts/split-witt-quartet-height-power-decay.md) keeps all split lengths. A smaller fixed bank suffices for the two quantities that enter [Gauss's split-Witt local estimate](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md): the exponential charge and the forest count. This does not reconstruct the named tree or the exact Haar integral.

## Readout

Partition the six named leaves into three pairs A,B,C. Read the resolved pairing and internal length on each of AB, BC, CA (a zero reading has no pairing). A quartet internal length is the sum of edge lengths that cut the quartet two against two. Its pairing and length are read from the two valuations of r and 1−r for an ordered cross ratio r; compare [Tyomkin, §3](https://arxiv.org/pdf/1509.07453#page=6).

For the report IJ, put its length in x_IJ if its pairing is I|J, and in y_IJ otherwise, with the other coordinate zero. A positive y_IJ gives a matching bijection I→J between the endpoints on the same sides of the quartet split. Put S=x_AB+x_BC+x_CA and u=max(0,2 max(x_AB,x_BC,x_CA)−S). Then the complete normalized exponent is
```
5 charge = y_AB+y_BC+y_CA + (S+5u)/2.
```
For the forest factor, let t=u if u>0. Otherwise let t=min(y_AB,y_BC,y_CA) if all three y reports are positive and their cyclic composition of bijections is the identity; let t=0 in every other case. The forest factor is exactly 1+t.

## Proof

Suppress degree-two vertices in the unrooted collision tree, adding their lengths. Only 2|4 and 3|3 edges contribute. They have charges 1/5 and 3/5 per length. There is at most one 3|3 edge: distinct splits of this type are incompatible. Its chord is the only possible nonloop forest direction (complementary rooted three-leaf clades give parallel directions with lengths adding). This proves the forest formula once t, the 3|3 length, is identified.

A 2|4 edge on one of the three marked pairs adds its length to both x reports involving that pair. A 2|4 edge on an unmatched pair adds its length to exactly one y report. A 3|3 split comes in two types:
- One leaf from each pair on each side. It adds equally to all three y reports, and its contribution to the charge is the sum of those three contributions divided by five.
- Occupancies (2,1,0) on one side. With B the split pair, the split adds its length only to x_CA. It is incompatible with the matched 2|4 split B; the other matched lengths a,c give x_AB=a, x_BC=c, x_CA=a+c+t. So the triangle excess u reads t exactly. If this second type is absent, the three x values are pair sums of nonnegative lengths and u=0. In either case the sum of matched 2|4 lengths is (S−u)/2, and the second type of 3|3 costs 3u/5. This gives the stated charge.

It remains to detect a 3|3 split of the first type. When present, the three reported bijections preserve the common two sides and compose to the identity. Additional y-contributors are disjoint 2|4 pairs, each lying entirely on one side. It is impossible to have one such contributor on each of AB, BC, CA: they would give a two-coloring of the three edges of a triangle in which incident edges have different colors. Thus one y is exactly the common 3|3 length, and its minimum recovers it. When no 3|3 split contributes to the y's, three positive y reports must come from three disjoint 2|4 pairs. Their composition is a transposition: at each pair the two edges use distinct endpoints, producing three swaps around the triangle. Hence the identity test cannot give a false positive.

## Sharpness and scope

Even two *adaptive* reads cannot determine the charge. On the all-zero transcript they touch at most 12 of the 15 leaf pairs. An isolated collision in an untouched pair gives the same transcript but has charge 1/5 per depth. Both states are realized over every sufficiently large residue field by placing all remaining nodes in distinct residue classes. In the fixed three-read case, the complement pairs of the quartets have to be disjoint: if two omitted pairs meet, their shared vertex and any vertex of the third omitted pair form a pair that no report sees (if necessary choose the other vertex of the third pair). Thus up to relabeling the three-read optimum is exactly the bank above.

Named split recovery still fails. For example, for A={1,2}, B={3,4}, C={5,6}, the two single-edge trees 123|456 and 124|356 yield the same three reports, the same charge, and the same forest factor. The reduction is specific to the split proxy and does not produce cross-prime gluing.

## Archive lenses

- [March tournament score matroid versus raw orientations](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc): choose what must be recovered before optimizing a read bank.
- [July metagraph Smith spine and current split](https://github.com/eliottcassidy2000/math/commit/1b6c408b35824c916ec9625c90695effba018f3d): separate the residual boundary mode from the contributions already resolved inside each part.
- [November two-port tournament seam transfer](https://github.com/eliottcassidy2000/math/blob/7297af7bf922cc49e713c1861f82648ed95dcdce/04-computation/experiments/seam_gadget_density_20261104/transitive_two_port.py): retain the named transport as well as the scalar, here the pair bijection identifying the cyclic obstruction.
