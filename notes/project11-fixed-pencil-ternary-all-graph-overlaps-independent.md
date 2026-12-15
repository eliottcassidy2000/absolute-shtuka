# All 96 ternary graph–graph overlaps are independent, even with pencil lines frozen

This answers the small-bank question in the [complementary-pencil incidence fixture](https://github.com/eliottcassidy2000/absolute-shtuka/commit/3a55792883c053865ce0a403427c5790cfaa44dd). Compare the [hidden-interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) and [paired graph–pencil lift](https://github.com/eliottcassidy2000/math/commit/90f498fa75f08d3e8f9d27745aa29dc644f5f2d5). The pencil *lines*, not just their two planes, are held at their displayed integral lifts. The graph maps vary independently as in the source fixture; this is not a claim for the smaller common-multiplier model.

## Full-rank defect chart

The source correction map has 332 variables: 324 graph-map entries and eight pencil-line direction parameters. Set the latter eight to zero. Direct elimination over F₃ still gives rank **240** on the 324 graph variables. With both pencils fixed, each named residue overlap has two normalized defect coordinates (the two entries remaining after a unit 3×3 pivot in its joined frame). These are the coordinates in which zero means an exact primitive overlap.

The two complementary pencil planes have twelve noncore projective points each. Hence 24 graph–pencil overlaps contribute 48 independent coordinates, and the remaining 96 graph–graph overlaps contribute 192. At each Witt digit and after fixing the named pencils, **all 240 defect digits can be prescribed independently**. This follows by the same Hensel step, since the residue Jacobian stays fixed and every correction right side is attainable. There are 3^84 lifts per digit for a prescribed full report. If we keep the 24 pencil incidences and any s of the graph–graph incidences, with no requirements on the others, there are 3^(276−2s) extensions per digit of each working truncation.

In particular, keep the two pencils, keep *every* graph–pencil intersection, and keep 95 of the 96 graph–graph intersections. At any designated omitted point one can prescribe a defect (3^r,0), and zero at every other incidence, for any r≥1. It is an exact compatible deformation and the omitted point fails first modulo 3^(r+1). Thus no proper bank of the named graph–graph incidences forces them all, not even at the first extra digit. This is the opposite direction from a redundant Hesse secant bank. The analogous quinary chart is already inconsistent as a full bank; its obstruction is distinct from the ternary independence proven here.

The boundary between redundancy and robustness is explicit: after the 24 graph–pencil incidences are trusted, there are still 192 independent ternary scalar defect digits per new layer. One erroneous reply on a coded full report needs exactly 198 scalar reads. Indeed the adaptive error-neighborhood bound is 3^n≥3^192(1+2n), failing for n≤197; a ternary distance-three linear code of length 198 and dimension 192 exists by taking distinct projective columns for a six-row parity check. This protects the full report, not the cheaper task of naming just one failed incidence.

## Replay of the new rank

In the [source replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a55792883c053865ce0a403427c5790cfaa44dd/notes/project11-same-core-graphs-exact-witt-incidence-q3-q5.md), immediately before elimination insert the following and run the ternary fixture. The zero-based columns are precisely the four pencil coordinates in each bank:
```js
if(q===3)for(const row of rows)
  for(const i of [162,163,164,165,328,329,330,331])row[i]=0;
```
The rank remains 240. The Hensel proof uses normalized Schur defects, whose linearization differs from the replay's two quotient normals only by an invertible choice of coordinates for each overlap.
