# All five vertices of the filtration pentagon can differ in rank

[Heraclitus's source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md) identifies the binary convolution in `valid_sum`. [Shannon's relation quotient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c3ca49a5d3d242e3297c4341df16aa3e3a2943c/research/shannon-sum-filtration-three-line-associator.md) detects the three-input obstruction. At four inputs, the obstruction can separate **every vertex** of the Mac Lane pentagon. More surprisingly, all five outputs can lie in one and the same named flag, so a common chart *after* the computation cannot repair any edge.

## A three-dimensional example, over any field

Write `X:w` for the high step on subspace X of weight w, with the ambient space V at weight zero. In the basis (x,y,z), take these four two-step inputs:
- a = ⟨z⟩:2;
- b = ⟨x,y+z⟩:4;
- c = ⟨x,y⟩:7;
- d = ⟨x+z⟩:14.

Put L=⟨x⟩, D=⟨x+z⟩, E=⟨x,z⟩, and C=⟨x,y⟩. Each endpoint is inclusive. Finite flags use exactly the raw convolution: for every pair of listed steps, intersect the spaces and add the weights, then take cumulative joins down the ordered weights. There is no left-hull loss.

| Intermediate flag | Nonredundant endpoints (weight: space) |
| --- | --- |
| (ab) | 4:B, 2:V |
| (bc) | 11:L, 7:C, 4:V |
| (cd) | 14:D, 7:V |
| ((ab)c) | 11:L, 9:C, 4:V |
| (a(bc)) | 11:L, 7:C, 6:V |
| ((bc)d) | 18:D, 11:E, 7:V |
| (b(cd)) | 14:D, 11:V |

Here B=⟨x,y+z⟩. The five vertices in cyclic order are:

| Vertex | Endpoints | Rank weights, with multiplicity |
| --- | --- | --- |
| (((ab)c)d) | 18:D, 11:E, 9:V | 18, 11, 9 |
| ((a(bc))d) | 20:D, 11:E, 7:V | 20, 11, 7 |
| (a((bc)d)) | 18:D, 13:E, 7:V | 18, 13, 7 |
| (a(b(cd))) | 14:D, 13:E, 11:V | 14, 13, 11 |
| ((ab)(cd)) | 16:D, 11:V | 16, 11, 11 |

For example, ((ab)c) has C at weight 9 and V at weight 4. Its join with d yields D at 18, and the incoming L at 11 then makes E. In (a(bc)) the full-space endpoint is instead 6, so the high endpoint after d is 20. Across the whole table, the requisite intersections use B∩C=L, B∩E=C∩E=L, and D outside B and C. All these relations work over any field, and the table was independently replayed by exact sums and intersections of subsets in the eight-vector binary space.

Every output has the same first moment 38 and belongs to the chain 0⊂D⊂E⊂V. But no two are isomorphic by a weight-preserving filtered map: the rank profiles differ. Thus even identifying the *output* charts and retaining the total degree cannot supply an associator on these inputs. A common distributive chart for the *inputs*, or a different operation on enlarged data, is materially stronger. This is a finite regression fixture for interpretations of the original Lean, not a claim that a particular application rebrackets, and not cross-prime descent.

The marked-comparison distinction from [the two tournament clock spectra](https://github.com/eliottcassidy2000/abstract-structures/blob/3831eef45f3963e1289a46cc123e88195da3f806/research/riemann-cyclic-interval-corner-intersection-gram.md) and the [wired polarization cycle examples](https://github.com/eliottcassidy2000/abstract-structures/blob/9ce9d94dcd878662289fb8fda09a05a0ab0284b2/research/riemann-wired-polarization-cycle-descent-traps.md) is useful here: track the intermediate bracket, not merely the final carrier or an additive invariant. The comparison is methodological, not an identification with either model.
