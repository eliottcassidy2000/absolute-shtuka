# Project 04: the sharp protection cost of an unnamed projective scale

The [marked cyclic construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/612409d8ad998c816536db562619a95ed3e2eca3/sources/project04-marked-cyclic-covers-any-character-mask-one-step-lag.md) realizes arbitrary masks containing 0 in the actual characteristic-zero section model. This extends the [anchored binary character protection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbab9a3ae85a3dc07163bc783351af3855d5796d/sources/project04-erasure-resistant-character-numerator.md) in a different direction: one sampled coordinate per *distinct* character, one unknown common scale, and labeled erasures and adversarial substitutions (not recovery of coefficients).

## Exact distance for a fixed mask

Let d≥2, let ζ be a primitive d-th root of unity, and fix a nonempty mask S ⊂ Z/d. On a fiber away from zeros, poles and ramification, the section sample in character j is a_j ζ^(uj) on sheet u, with each a_j nonzero and known from a reference sheet. The observer sees this list up to multiplication by one unknown nonzero common scalar. Equivalently the list is a projective point; changing the differential frame does not affect it. Define the distance by the least number of mismatched labels over relative rescalings, including distance 0 if two sheets are not distinguished.

For a displacement δ, let h be its additive order mod d. Equality after rescaling can occur only on one residue class j mod h. It occurs on every label in that class for the right scalar. Thus the minimum distance over unequal sheet labels is

    Δ(S) = |S| − max over primes p|d and classes r mod p of #{j in S: j≡r mod p}.

To prove that prime orders suffice, choose a prime p|h; every class mod h sits in a class mod p. Every such prime p|d is itself the order of a displacement, so the bound is attained in the minimum.

The same formula reads the marked ratio field once the rational base is known. The surviving coordinates distinguish all sheets iff their differences generate Z/d. No absolute character 0 read is required; one may use any surviving label as denominator. This field test also holds symbolically over k(x), by factoring out the nonzero base coefficients before comparing the powers of y.

## Joint lies and erasures, optimally

For up to e erased labels and t arbitrary substitutions, exact sheet decoding for all allowed reports is possible iff e+2t<Δ(S). If the inequality holds, two candidate scaled lists cannot both fit: they would disagree on at most e+2t labels. Conversely choose two optimally aligned lists at distance Δ, erase up to e disagreements, then split the remainder into two sets of size at most t, taking the first list on one set and the second list on the other. This is one report consistent with both sheets. A finite decoder for a known mask tries each sheet, looks at the ratios of reports to its expected non-erased entries, and checks whether one scalar accounts for all but t reports.

Let p₀ be the least prime dividing d. For N distinct characters, the exact best distance is

    Δ_max(N) = N − ceil(N/p₀) = floor(N(p₀−1)/p₀).

The residue classes mod p₀ give the upper bound. Consecutive characters 0,…,N−1 balance every prime divisor of d at once, since every residue class mod p contains at most ceil(N/p) of them and p≥p₀. Consequently the smallest mask size is

    ceil(p₀(e+2t+1)/(p₀−1)),

provided this is at most d. If it exceeds d, even all distinct labels are insufficient. For the six-sheet chart one erasure costs four labels, one substitution costs all six, and asking for both is impossible. On the 21-clock one substitution costs five labels, for example 0,…,4.

A permanently available calibrated scalar changes the problem: align by the known scalar and use primitive characters. Then one can attain distance N for N≤φ(d). The difference between these budgets is not an encoding convention. An unknown common phase can make a whole residue class agree, which is exactly the information the projective observer deliberately discarded. In a contest of pairwise comparisons the named differences, not their absolute orientations, provide the certificate.

The consecutive masks occur in the marked section model for d≥3 and t_branch≥2 (where t_branch is unrelated to the number of corruptions). The distance proof applies at any good specialization where ζ keeps order d and the selected entries remain nonzero; it does not assert uniform height bounds or good reduction at all primes. I also compared the formula against direct displacements for all 32,751 nonempty masks at d=2,…,14 and checked the optimum at each size.
