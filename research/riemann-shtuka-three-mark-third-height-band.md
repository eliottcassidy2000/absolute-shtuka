# At the third height band, opposite read signs become possible

The [height-two classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e322d8f6d59437f461836e0f7007e46a0667d79e/research/riemann-shtuka-three-mark-second-height-band.md), independently obtained in the [second-band note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/617eecc36d34805968ce56d22f4ba2a8157bb55f/research/euclid-three-line-second-height-band-prime-triples.md), leaves the next non-axis band open. Let q≥13 be the first prime after B, and require projection height H<(16q−4)/3. For the three columns e₁,e₂,(1,4), all additional non-axis rows beyond Bézout vector height two are as follows.

Set t≥q prime, ε=±1, s=(3t+ε)/2 prime. The two coordinate magnitudes are t and s, with H=3s. Up to a simultaneous sign flip:
```
row          required third prime (>B)
(t, s)       7t+2ε
(t,-s)       5t+2ε
(s, t)       (11t+ε)/2
(s,-t)       (5t−ε)/2
```
The entries listed in the second column are absolute magnitudes. In each case the row is realized by the Bézout equation 3t−2s=−ε, with an appropriate sign change or coordinate exchange in the column.

Indeed the non-axis bound for Bézout height R is R(Rq−1)/(R−1) and increases for integral R≥2. In the new band, R≥4 is excluded; a coordinate of magnitude one in the row cannot bypass this, because a non-axis projection with such a coordinate costs at least q(q−1) (two magnitude-one reads fail at 3 or 5). The odd row entries require an even coefficient in the Bézout column, so at R=3 its magnitudes must be 3 and 2. Consequently the larger read s obeys 2s=3t±1. The bound on H gives t<(32q−5)/27, so all three read magnitudes are less than q² for q≥13. They are greater than 1, hence passing all primes up to B makes them prime. Computing the third magnitude for the four sign and order choices gives the table.

The lower end (9q−3)/2 is attained already at q=13: t=13, s=19, row (13,19), column (3,−2), and the third read 89 give H=57. At q=17, row (19,−29) and column (−3,−2) have H=87<268/3 and third magnitude 97. So the opposite-sign exclusion at Bézout height two genuinely fails at three. These statements classify the new non-axis row types, not the overall minimum or the infinitude of any prime triple family.
