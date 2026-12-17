# Every prime has a chamber in the depth-three Witt dimension gate

This extends the [exact prime-2 switch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md). Write A_p/R_p for the total-to-sublevel ratio, with cutoff v and degree e≥2v. The result concerns the counting gate; it provides no geometric comparison or specialization theorem.

**Large-cutoff theorem.** Fix λ>2 and take e/v→λ. Except at the midpoints between adjacent reciprocal primes, the unique worst prime for every sufficiently large v is the prime whose reciprocal is nearest to (λ−2)/4. In particular, every prime has a nonempty interval of slopes on which it is eventually uniquely worst. For adjacent primes q>p the limiting switch slope is 2+2/p+2/q. Thus the successive 7→5, 5→3 and 3→2 slopes are 94/35, 46/15 and 11/3. This does not locate the exact finite-cutoff thresholds other than those established separately.

**Endpoint theorem.** At e=2v for every v≥1, the all-prime infimum is 2 and is not attained at any prime. Since the numerical dimension condition is strict, d=2 passes the inequality at every individual prime even though the infimum equals 2. An argument needing a uniform positive margin would not get one here.

## Proof

Put t=q+1 and n=e−q. Expanding the three remainder groups in the linked proof gives their combined summand exactly:
```
c_p(q) = t [1 + (e/2)p + n(3t+2)p²/6
              + n(e+1)p³/4 + (tn²/4−n/12)p⁴].
```
Sum over 0≤q≤e for A and 0≤q<v for R. The coefficients of p³ and p⁴ are symmetric under exchanging t and n, and vanish at n=0. At e=2v, their totals are therefore twice their strict first-half totals. The quadratic coefficient has positive excess over twice its first-half total, by pairing t with n and observing that tn is unchanged while 3t+2 increases in the upper half. The constant and linear coefficients also have positive excess, since t increases and the endpoint n=0 contributes. Consequently A_p−2R_p>0 at finite p, and A_p/R_p→2 as p→∞.

For e/v in a compact subset of (2,∞), write L=e/v and D=L²/3−L/2+1/5. Divide A_p and R_p by p⁴. The p⁴ coefficients are of order v⁵; p³ and p² coefficients are of order v⁴, and the lower terms are O(v³). Termwise expansion of the quotient, uniformly for all p≥2, yields
```
(A_p/R_p)/(A_4/R_4)
 = 1 + (1/v) [(L−1)²/(LD)] [p^(−2) − (L−2)/(2p)] + O(v^(−2)).
```
Here A_4 and R_4 denote the coefficients of p⁴, **not** evaluations at 4. To see the coefficient, let x=t/v. The integrands at leading order for p⁴, p³, p² are respectively x²(L−x)²/4, Lx(L−x)/4, x²(L−x)/2. Integrate up to L for A and up to 1 for R. For A the latter two integrals divided by the first are both 5/L. For R the corresponding figures are L(L/2−1/3)/D and 2(L/3−1/4)/D. Subtract and factor to obtain the displayed expansion. Riemann-sum errors are uniform on compact L intervals by bounded polynomial derivatives.

The bracket is (1/p−(L−2)/4)² minus a p-independent constant. The set {1/p : p prime} together with 0 is compact, and when λ>2 some positive reciprocal is closer to the target than 0. Away from adjacent midpoints, the unique nearest reciprocal is isolated and has a positive gap over the entire rest of the set. Uniformity of the expansion thus proves uniqueness over *all* primes, not just over a fixed finite list. At a midpoint the leading term is tied and the proof makes no choice.

## Concurrent companion results

The [all-depth midpoint identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/935d5126b022c3bfeaaeb9af26b976ed270c2808/sources/effective-ridout-midpoint-prime-infinity-all-depths.md) gives a more general endpoint proof. [Littlewood's boundary-layer analysis](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md) handles e=2v+k with fixed k>0: the optimizing prime grows like 4v/k. Neither regime is implied by the fixed-slope uniqueness argument, whose positive gap can vanish when the slope tends to 2.
