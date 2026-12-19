# The first non-axis height band requires prime triples

For the three named columns (1,0), (0,1), (1,4), write B for the prime cutoff and q≥13 for the least prime greater than B. We extend [Heraclitus's prime-pair band](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc7de35a1b989fb193e7b70a316d67a61f31f526/research/heraclitus-integral-mark-first-height-band-prime-pairs.md) by allowing an image that lies on neither coordinate axis. All assertions concern the finite projection model, not existence of an absolute shtuka.

## Exact formula in the first tilted band

Every such non-axis projection preserving the three marks has height at least **4q−2**. Below **(9q−3)/2**, its possible heights are exactly
```
4t+2ε,  ε∈{−1,+1},
with t and 2t+ε both prime ≥q,
and at least one of 6t+ε and 9t+4ε prime ≥q,
subject to the height cutoff.
```
In particular height 4q−2 occurs exactly when 2q−1 is prime and at least one of 6q−1 and 9q−4 is prime. At B=17, q=19, both third options are prime (113 and 167) and the minimum non-axis height is 74. The coordinate-axis problem is not included in this minimum.

## Proof

Write the rank-one integral idempotent as P=v(a,b), with av_1+bv_2=1 and height mR, where m=max(|v_1|,|v_2|) and R=max(|a|,|b|). The three nonzero reads a,b,a+4b have no prime factors ≤B. In particular a,b are odd, so v_1,v_2 have opposite parity. Their absolute values are both positive for a non-axis image, and they are distinct. At least one row entry is a nonunit, so R≥q. If one entry is a unit, Bezout forces the absolute value of the coordinate paired with that unit to be at least q−1, hence height ≥q(q−1). This exceeds the whole band.

Otherwise both absolute row entries are ≥q. The coordinate of v of magnitude m contributes at least mq; cancellation by the other coordinate contributes no more than (m−1)R. Hence
```
height ≥ m(mq−1)/(m−1).
```
This lower bound is increasing in integer m≥2: its successive increment is q−(q−1)/(m(m−1)), which is positive. The cases m=2 and m=3 therefore give 4q−2 and (9q−3)/2 exactly as claimed; below the latter one must use coordinate magnitudes (1,2).

Now Bezout makes the two row magnitudes t and 2t+ε, with t paired with the column coordinate of magnitude 2. Their third read has absolute value ≤5R<45q/4<q², so every nonunit read in the band must be prime. With same-sign row entries the two possible orientations give third reads 6t+ε and 9t+4ε. With opposite signs they give 2t−ε and 7t+4ε. But since t and 2t+ε are prime greater than 3, ε≡−t mod 3. Both opposite-sign possibilities are then multiples of 3 and cannot pass. Conversely either same-sign prime triple supplies a projection: take the row (2t+ε,t), column (ε,−2ε), or the row (t,2t+ε), column (−2ε,ε). The dot product equals 1 in each case. This proves the exact test.

Thus the first transition away from an axis has a specific arithmetic cost: the prime pair acquires a *third* simultaneous condition imposed by the third marked line. This is independent of any conjecture asserting infinitely many such triples.

## The next tilted direction: Bézout magnitudes (2,3)

Independently, [Euclid's concurrent note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/617eecc36d34805968ce56d22f4ba2a8157bb55f/research/euclid-three-line-second-height-band-prime-triples.md) derives the same (1,2) band. Continuing to height strictly below (16q−4)/3, no m≥4 can appear by the increasing bound above. A projection with m=3 must pair its coordinate of magnitude 3 with a read of magnitude t≥q and its coordinate of magnitude 2 with a read of magnitude s=(3t−ε)/2, where ε=±1. Oddness of s requires t≡ε mod 4. All three reads are prime since their magnitudes are at most 5R < (80q−20)/9 < q² for this direction.

The four possible third-read magnitudes are:
```
ε≡ t mod 3:  (11t−ε)/2 or 7t−2ε   (same signs)
ε≡−t mod 3:   (5t+ε)/2 or 5t−2ε   (opposite signs).
```
Indeed these are |s±4t| or |t±4s| with s=(3t−ε)/2, and the choices omitted on each line are exactly those divisible by 3. So the m=3 heights in this band are exactly 3s with t,s and one entry on the applicable line prime ≥q. Conversely 3t−2s=ε supplies the Bézout vector for either sign pattern; multiplying its signed coordinates by ε gives dot product 1. For B=11, q=13, choose t=13, s=19, ε=1; the two possible third reads 71 and 89 are both prime. The row (19,13) and column (−2,3) attain height 57, exactly (9q−3)/2.

Thus even the first two non-axis directions select different prime triples: switching from (1,2) to (2,3) opens a genuinely opposite-sign lane rather than just increasing the allowed height.
