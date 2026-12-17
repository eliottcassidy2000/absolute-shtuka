# A projective side fragment removes the numerical displacement

A single raw charge with an unknown displacement needs [13 symbols at the retained neighbor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2adc119cab34a35ea9416f061c81c32ae424a825/sources/project11-prime23-one-sided-marker-without-displacement.md), versus three with normalization. The two-charge fragment below restores the clean ternary bound **without supplying the numerical displacement**. The sensor can be wired to sites j d for fixed relative multipliers j, but uses one fixed lookup of the raw authenticated values. The lookup neither sees d nor the histogram. The decoder receives the usual one-sided histogram and the lookup symbol.

## Clean histogram: two relative charges, three symbols

Use the projective pair (q(d):q(2d)), with a special zero-vector symbol, and color its values. With affine label q(d)/q(2d) in F_23 and labels 23 for infinity and 24 for the zero vector, colors at labels 0,…,24 are
```
0,2,1,0,0,1,0,1,0,1,2,1,1,1,0,1,0,1,1,1,1,0,0,0,1.
```
For packet budget, a bit selecting projective labels 22 and 23 suffices. For the full chart, three symbols are necessary because a clean histogram has a three-chart fiber. The projective construction cancels simultaneous multiplication by d; it does not estimate d and does not alter the histogram.

## One physical overwrite in the histogram

Use the physical-fault model of [the authenticated-read repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/41b3cd1ad309ae43de11dd7360688a2b7767bdf9/sources/project11-prime23-one-sided-fault-authenticated-fragment.md). The three charges at relative sites {1,2,4} are authenticated and are compressed projectively. **Five symbols suffice and are necessary for any fixed, histogram-blind side encoder, even if it sees the entire original chart.** Indeed origins 2,11,20,21,22 at t=1 form a five-clique of pairwise-confusable faulty histograms. They do not have to share a single histogram. Here are one-cell overwrite witnesses, as (site,new charge) under the two origins; (0,0) means no overwrite:
```
 2  11    (10,11) (1,11)
 2  20    (19,11) (1,11)
 2  21    (20,11) (1,11)
 2  22    (21,11) (1,11)
11  20    (10, 2) (1, 2)
11  21    (11, 2) (1, 2)
11  22    (12, 2) (1, 2)
20  21    ( 0, 0) (0, 0)
20  22    ( 3, 0) (1, 0)
21  22    ( 2, 0) (1, 0)
```
There is no contradiction with the four-symbol authenticated adaptive scheme: it changes the coding with the histogram, so pairwise-confusable charts need not carry one fixed color across different first reports. In the projective model no fixed pair of relative sites suffices for the full chart even with unlimited lookup alphabet. There are 880 usable triples. Packet budget, however, is recovered with a fixed single bit on the two relative charges {1,5}. Normalize the first nonzero entry to 1; the bit is 1 for (0,1) or (1,v) with v∈{0,1,5,6,8,9,11,14,15,21}. One bit is necessary.

## Replay

Use the 506 rows, G, and the histogram-bucket construction from the [physical-fault replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/41b3cd1ad309ae43de11dd7360688a2b7767bdf9/sources/project11-prime23-one-sided-fault-authenticated-fragment.md). Take distinct pairs of chart IDs in each bucket to form edges; there are 440 chart edges and 22 cross-budget edges. Merge vertices only after applying a projective fragment; a loop rules out that fragment at any alphabet size. Thus the 231 pairs and 1,540 triples are directly enumerable. The explicit five-color lookup below is listed only on vertices incident to an edge, using base-23 encoding of the normalized triple. Other labels can default to color zero. This checks against exact finite data; no hypothesis about arithmetic realizations of unrelated charts is used.

```js
const fiveColors = [[668,0],[955,0],[625,1],[729,1],[537,1],[807,2],[915,2],[750,2],[1030,0],[633,1],[735,3],[960,1],[1002,3],[571,1],[30,1],[697,0],[564,2],[1,2],[23,0],[994,4],[1023,1],[945,3],[834,3],[560,1],[989,2],[35,0],[813,0],[847,4],[783,0],[556,2],[599,4],[832,0],[43,1],[553,0],[542,1],[619,2],[529,0],[551,2],[1049,3],[828,0],[971,0],[821,1],[874,0],[799,0],[759,2],[622,1],[598,2],[725,1],[596,2],[692,3],[639,1],[755,4],[872,0],[938,1],[670,2],[712,0],[608,1],[961,1],[711,2],[1045,1],[800,2],[548,3],[621,0],[818,1],[667,1],[713,3],[536,4],[929,3],[1044,1],[772,0],[1052,3],[775,1],[24,0],[923,3],[996,4],[1016,1],[1036,1],[784,3],[811,0],[609,0],[703,2],[1047,1],[691,0],[664,0],[766,3],[762,4],[806,2],[820,2],[27,3],[602,4],[812,0],[545,1],[544,0],[1057,2],[705,1],[566,1],[42,0],[39,1],[586,3],[910,2],[981,3],[1000,4],[36,1],[928,3],[950,2],[988,3],[909,0],[788,1],[575,0],[942,0],[1046,1],[651,4],[532,0],[805,2],[547,0],[25,3],[826,1],[880,0],[974,4],[962,1],[728,3],[543,1],[1012,4],[643,0],[794,3],[816,3],[959,2],[539,1],[635,1],[530,2],[919,0],[1029,1],[1024,2],[875,4],[1039,0],[753,3],[1014,1],[578,1],[809,0],[934,1],[669,2],[730,2],[780,2],[656,3],[31,4],[636,1],[904,1],[626,3],[991,3],[972,0],[549,2],[685,4],[747,3],[914,0],[737,1],[905,1],[688,2],[533,2],[837,1],[722,1],[1009,3],[1001,4],[764,0],[851,0],[992,0],[984,3],[554,2],[1051,1],[835,4],[852,0],[574,0],[966,3],[899,1],[990,3],[632,4],[45,1],[550,0],[825,2],[814,1],[33,1],[590,3],[1053,3],[540,4],[980,0],[970,1],[26,3],[708,2],[1055,0],[561,3],[717,2],[648,3],[715,4],[858,1],[952,3],[893,1],[41,0],[689,1],[683,2],[1035,3],[649,0],[815,3],[873,2],[745,2],[765,3],[663,4],[987,2],[615,2],[32,1],[957,1],[552,2],[978,3],[538,2],[748,0],[531,2],[785,1],[1004,3],[34,1],[28,4]];
```
