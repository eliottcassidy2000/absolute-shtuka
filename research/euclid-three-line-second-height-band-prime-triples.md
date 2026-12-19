# The second height band for the three-line projection

The [first-band result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc7de35a1b989fb193e7b70a316d67a61f31f526/research/heraclitus-integral-mark-first-height-band-prime-pairs.md) classifies the height below 2q for the inputs e₁,e₂,(1,4), where q is the first prime above the cutoff B. The unit-coordinate regime actually extends to **4q−2**. Below the next threshold **(9q−3)/2**, the first two-nonunit projections are governed by two explicit prime triples, not by an unconstrained two-variable prime pattern.

## Integral height obstruction

Write P=v(a,b) with v=(u,w)ᵗ and ua+wb=1. Its matrix max-entry height is H=max(|u|,|w|)max(|a|,|b|). Passing all primes through B means all three reads a,b,a+4b are nonzero and their absolute values have no prime factor ≤B.

If neither coordinate read is a unit, then |a|,|b|≥q and both are odd. Neither coefficient of v can be zero. Their absolute values cannot be equal: equality in absolute value would first force both to be ±1, and then the pairing would be even. Put m=max(|u|,|w|), l=min(|u|,|w|)≤m−1, and attach A to the coefficient of magnitude m and C to that of magnitude l. The terms have opposite signs, so |mA−lC|=1. Consequently

    H ≥ m(mq−1)/(m−1) = (m+1)q−1 + (q−1)/(m−1).

This is increasing for integral m≥2, giving 4q−2 at m=2 and (9q−3)/2 at m=3. If one row read is a unit then projection onto its coordinate axis has the same reads and no larger height. Thus below 4q−2 the *minimum* is completely decided by the coordinate-axis prime pairs. This does not assert that every nonoptimal projection there has an axis image.

## Exact first nonunit band

Assume q≥23 and H<(9q−3)/2. If both coordinate reads are nonunits then m=2,l=1. Their absolute values are t and 2t+e, with e=±1 and t≥q; the projection height is 4t+2e. All three nonunit reads are <q²: the last is at most 5H/2 and for these two coordinate sizes it is strictly greater than 1 in every orientation. Thus all three are prime. The small-read and large-read placements give exactly these possibilities:

| Absolute row | Surviving third read | Prime conditions |
|---|---:|---|
| (2t+e,t) | 6t+e | t, 2t+e, 6t+e |
| (t,2t+e) | 9t+4e | t, 2t+e, 9t+4e |

For the first placement, the rejected opposite-sign read is 2t−e; one of 2t±1 is divisible by 3. For the other placement, the rejected read is 7t+4e: since 2t+e is prime, t≡−e mod 3, so this is divisible by 3. Both surviving orientations use equal row signs, and a signed Bézout vector with magnitudes 1 and 2 gives the converse. Both triples are locally admissible; for e=+1 the only bad residues at 2 or 3 leave a choice, and for every p≥5 there are at most three forbidden residues. The e=−1 case is obtained by negating the argument.

In particular the height 4q−2 can be attained with two nonunits iff 2q−1 is prime and at least one of 6q−1 and 9q−4 is prime. For q=157 (e.g. B=156), (a,b)=(313,157) and v=(−1,2) give reads 313,157,941 and matrix height 626. This attains the two-nonunit floor, not necessarily the unrestricted minimum.

For unit-coordinate rows and q≥23, the original pair criterion remains exact throughout this enlarged band: the nonunit coordinate t and its last read t±4 or 4t±1 are below q² and above 1 in magnitude, so any passing such read is prime. Taken together, the pair and triple tests decide whether a witness exists up to any height strictly below (9q−3)/2. The result concerns this integral projection model only, not existence of an absolute shtuka.
