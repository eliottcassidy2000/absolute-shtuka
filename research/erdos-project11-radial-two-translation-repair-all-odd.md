# Two-translation repair bounds at every odd binary degree

[Heraclitus's radial census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) finds exact best cost 500/1024 in F_32. For q=2^m, odd m≥5 (not necessarily prime), write D_q for the minimum number of whole labels changed to impose both named binary translations, keeping the four pins and Frobenius. Minimize over pinned Frobenius-invariant radial maps with degree at most q−1 in the full indicator register. The repaired map has no degree constraint. Then

    7q²/16 − (3q+15)/8 ≤ D_q ≤ 15q²/32 + O(mq).

In particular the best repair is separated from both one-quarter and one-half, asymptotically. No sharp limiting fraction is asserted.

## Lower bound: all three directions share a collision budget

On a binary translation square x+B (B=F_2²), the best repair retains the maximum occupancy M of the corrected labels P(x+d)+d. Write E for the number of unordered equal-label pairs among those four labels. Directly from the five partitions of four,

    M ≤ (3+E)/2.

Let N_a be the number of projective directions labeled a before removing any direction. Sum E over all squares. It counts each successful unordered translate pair once, in one of the three directions e≠0. By the projective pair bijection in the census, the contribution for e is 1+N_0(N_e−1)+N_bN_(b+e): remove the fixed line Ke, labeled e. Hence

    Σ E = 3 + Σ_(a<b) N_a N_b − 3N_0
        ≤ 3 + 3(q+1)²/8.

There are q²/4 squares. Subtracting the resulting upper bound on ΣM from q² gives the claimed lower bound, with the slightly looser stated error. It remains valid without Frobenius or the indicator degree restriction.

## Upper bound: random line colors, then parity repair

Color all nonfixed projective Frobenius orbits independently and uniformly with the four labels, except for four reserved orbits. There are at least (q−2)/m≥4 such orbits. The binary directions already have their pinned labels. An odd clock makes every projective orbit odd, so assigning the four reserved colors can correct the four direction-count parities to (odd, even, even, even). Indeed the discrepancy vector has even weight; assign one reserved orbit to each defective parity and spend the remaining reserved orbits in same-label pairs. This is exactly the degree-q−1 indicator test in the census.

Call a binary translation square clean if its four points are nonzero, have distinct projective Frobenius orbits, and avoid fixed and reserved directions. Fixed and reserved directions mark O(mq) points and hence at most O(mq) squares. For any nonzero translation direction, same-line pairs lie on that direction's fixed line. Among distinct lines in the same projective Frobenius orbit there are at most (q+1)(m−1)/2 unordered pairs. The projective pair bijection gives at most that many corresponding point pairs in this translation direction. There are only three directions, so only O(mq) squares are not clean.

On a clean square the four corrected labels are independent uniform draws. The occupancies (4), (3,1), (2,2), (2,1,1), (1,1,1,1) have respectively 4, 48, 36, 144, 24 assignments out of 256. The expected maximum is 17/8. The reserved colors may depend on all the other choices, but do not change any clean square. Hence some permissible radial coloring keeps at least (17/8)(q²/4−O(mq)) points after optimal repair. Choosing a maximum on one square per Frobenius orbit and transporting it realizes the squarewise optimum: an odd-order stabilizer of a square acts on it by a binary translation and must act trivially. The pinned square already works. This proves the upper bound.

The two sides use different information. The lower bound uses pair collisions shared across all translation directions; the upper bound uses the actual four-label occupancies on the binary squares. This is a finite Witt point model, not a descent or a degree bound on the repair.
