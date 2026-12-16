# Project 04: sharp erasure-and-error budget for mixed pencil jets

Combine the [mixed-precision hidden-index theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6b15ac01dae43a45b3e1344bf30a2f94525766a/sources/project04-pencil-fiber-power-test-sharp-linear-budget.md) with the usual two-candidate fault test. A report at base point a_i is the *whole* scalar characteristic-polynomial jet of positive thickness h_i. A labeled erasure deletes one report, and one substitution may change one entire report arbitrarily. Work over the same characteristic-zero geometric model without a separate observer-dimension witness.

## Exact condition for a fixed design

Let e be the allowed erasures, t the allowed substitutions, f=e+2t, N the number of distinct base points and k=N−f. If k≤0 decoding is impossible. Otherwise sort thicknesses h_1≤⋯≤h_N, set V=h_1+⋯+h_k, and write R=rad(d), the product of the distinct prime divisors of d. The exact criterion is
```
V>d,  or  V=d and R divides every h_1,…,h_k.
```
Indeed two different hidden indices can give the same corrupted report exactly when some two true reports can agree off at most f labeled coordinates. Such disagreements can be split into at most e deletions and two sets of at most t replacements, and no other ambiguity is possible. For each possible agreeing k-subset, apply the pinned clean theorem: total thickness greater than d suffices, less than d is ambiguous, and equality is safe exactly when every thickness is divisible by R. The k smallest entries give the least volume, and all other minimum-volume k-subsets have the same multiset of thicknesses (only ties may switch). Thus a single sorted scan is necessary and sufficient. Sharpness inherits the geometric counterexamples for the chosen agreeing subset; there is no need for the candidate geometries to agree on the discarded coordinates.

## Exact design cost when N is fixed

Count cost by total base thickness and allow the positive h_i to be chosen freely. With k=N−f>0, let B=max(k,d+1). The least achievable cost is
```
min of
  B + f ceil(B/k),                                      always;
  d + f R ceil(d/(k R)),                                 if k≤d/R.
```
For the first branch the k smallest entries must sum at least B; their maximum is at least ceil(B/k), which the remaining f entries must meet or exceed. A balanced integer allocation of total B on the first k and a repetition of its maximum on the remaining f attains the bound. For the second branch the first k entries must be positive R-multiples summing to d; balance their divided values and repeat the largest original thickness on the f remaining coordinates. These are the only branches by the fixed-design criterion.

At d=12 and one wrong whole jet (f=2), four probes cost **24** exactly, with thicknesses (6,6,6,6); three probes cost 36, while with five probes the cheapest design costs 23, using (4,4,5,5,5). Without faults two surviving thicknesses (4,8) still fail despite total 12, whereas (6,6) work. These numbers count base thickness, not bit complexity or the number of scalar polynomial coefficients.

If the number of probes is unrestricted and f≥1, ordinary fibers already achieve globally minimal cost d+1+f: the first branch never costs less, while the second costs at least d+fR≥d+1+f. Thick jets thus trade physical probe count for volume, rather than lowering the unconstrained volume once a fault must be tolerated. With no faults, one jet of length d is optimal.

This is an exact characteristic-polynomial read with whole-block adversarial faults, not an arithmetic height result or a global comparison.
