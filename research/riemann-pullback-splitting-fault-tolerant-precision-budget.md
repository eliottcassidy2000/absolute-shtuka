# Sharp precision budget for pullback splitting with wrong reports

The [exact noiseless calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e8968c57790668a7297e1f1ed586002c214e0c0/research/riemann-pullback-smith-splitting-exact-precision-calibration.md) uses interval stabbing. Suppose a read at depth h reports only whether the clipped loss C(h) vanishes; repeated queries are allowed, with at most L adversarial wrong reports in total. Let m≥1 be the maximum number of pairwise disjoint pair intervals [min(a_i,b_j),max(a_i,b_j)]. The **exact worst-case adaptive budget is m(L+1)+L**. In contrast a fixed query list needs exactly m(2L+1). No claim is made for a no-reread model.

## Adaptive algorithm

Take m stabbing depths. At each, collect L+1 reports of zero before moving to the next, unless the total number of reported nonzeros reaches L+1, in which case declare nonsplit. A split extension cannot trigger that early exit. If all m depths accumulate L+1 zeros, a nonsplit extension cannot be consistent: it has positive loss at one of the stabbing depths, and all L+1 of those zeros would be wrong. The longest transcript has at most m(L+1) zeros and L nonzeros, or terminates at the same budget on the next nonzero before the final required zero.

## Adaptive lower bound

Choose m disjoint pair intervals. For each there is a coupling whose loss is positive precisely on that interval, and the split coupling is zero everywhere. On the all-zero path each interval must be read at least L+1 times, or its nonsplit alternative can be hidden by L lies. Pick the interval whose (L+1)st read is last on that path, and preserve the all-zero transcript until just before that read. By then the other m−1 intervals have each received L+1 reads, and the chosen interval has received L.

Now report nonzero on the next L queries in the chosen interval, zero elsewhere, then zero forever. A split coupling is consistent throughout. For the alternative that is positive exactly on the chosen interval, the first L zeros in that interval already use all allowable lies. It stays consistent until the next zero in the interval, which follows the L nonzero replies. Thus another L+1 queries in the chosen interval are forced, for a total of at least m(L+1)+L.

## Fixed lists

The split word and each single-interval alternative must be at distance at least 2L+1, since otherwise their radius-L error balls intersect. The disjoint intervals thus require m(2L+1) entries. Repeat each noiseless stabbing depth 2L+1 times and read its majority to attain the bound.

For two disjoint intervals and two wrong reads, the adaptive budget is 8 versus 10 fixed. The argument concerns the zero test of the square local pullback loss, not reconstruction of the whole curve. It differs from the [noiseless finite extension register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1dc720d091604e30ccb6a1acfdf8ddf69f35562c/research/dvr-pullback-defect-one-extension-register-all-precisions.md), which retains marked values rather than tolerating false reports, and from the [fixed-frame depth law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50d38f0435cb480a2549a50805093cf6aa75940f/research/weil-shared-source-fixed-frame-exact-lift-volume.md), which uses random rather than adversarial failure.
