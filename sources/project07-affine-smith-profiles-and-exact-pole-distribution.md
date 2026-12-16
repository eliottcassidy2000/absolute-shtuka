# Project 07 comparison model: all bordered affine Smith profiles

The [combined slope-and-shift frame](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1caae1629d717c9f768a0460da4f3d9e548a4dc8) extracts a degree-one Smith spectrum from the [original slope substitution](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M00797.lean#L13-L37) and [normalizing shifts](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95). The [spectrum probe atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/96a8fca6f336c8ea40c4d69a4303e2cc299b7310) distinguishes spectrum information from the chosen frame. Here we classify the full range and distribution in the higher-rank bordered *operator model*. This does not claim that an arbitrary marked shift can arise from the Lean normalization.

Let O be a DVR with uniformizer π, normalized valuation v and finite residue size q. Take an integral nonsingular m×m operator A with ordered Smith exponents 0≤α₁≤…≤α_m. Apply unimodular changes to reduce A to diag(π^α_i) and carry the shift b along under the left change. Compare the lattice under M=[A,b; 0,1]. Set d_i=max(0,−v(b_i)); d=max_i d_i, and S_j=Σ_(i≤j)α_i, with S₀=0. The frame for b matters.

## Exact spectrum and exhaustive range

For 1≤l≤m let
```
r_l = max(0, max_i [d_i − max(0,α_l−α_i)]).
```
The minimum valuation of nonzero l-minors is S_(l−1)−r_l. To see this, including the bottom row and the homogeneous column gives S_(l−1); omitting the homogeneous column cannot improve it because α_i≥0. Otherwise the minors using b_i have valuation v(b_i) plus the cheapest l−1 diagonal exponents excluding i. This exclusion costs exactly max(0,α_l−α_i). Determinant valuation is S_m. Thus the ordered degree-one exponents are
```
−d,
α_(l−1)+r_(l−1)−r_l     for 2≤l≤m,
α_m+r_m.
```
Homogeneous degree D gives every i₁λ₁+⋯+i_(m+1)λ_(m+1) with Σi_j=D, with multiplicities; this follows by taking symmetric powers of the two unimodular basis changes and the diagonal, without factorial denominators.

**Exactly** the following profiles occur at pole depth d:
```
r₁=d;     0≤r_l−r_(l+1)≤α_(l+1)−α_l;     r_m≥0.
```
Necessity comes from the upper envelope of nonincreasing, 1-Lipschitz clipped ramps in the α variable. For sufficiency take b_i=π^(-r_i); every other ramp at α_l is bounded by r_l by the displayed inequalities, and i=l attains it. Equal α indices have the same effective register. The number of distinct spectra is the number of integer sequences of decrements bounded by the successive α gaps and with sum at most d. In particular inverse degree-D bills are **every** D-times-integer between max(α_m,α₁+d) and α_m+d, with constant forward bill Dd. For α=(0,s), this contains the matched-shift and unmatched-shift endpoints of the linked rank-two result.

## Exact simultaneous distribution, not independent jet tests

Choose b=π^(-d)u with independent Haar O-coordinates. For any nonnegative proposed caps t_l on the same profile set
```
h_i=max(0, max_l [d−t_l−max(0,α_l−α_i)]).
```
The entire conjunction r_l≤t_l is equivalent to v(u_i)≥h_i for each i. It therefore has probability q^(−Σh_i). If d≥1 and we condition on d being the exact pole of b, not merely a bound, the joint probability is
```
(q^(−Σh_i) − q^(−Σmax(1,h_i))) / (1−q^(−m)).
```
The subtraction removes the simultaneous common leading-zero event. No independence between the profile coordinates is asserted. These probabilities are local operator statistics for the stated sampling law; they do not describe primes of the released proof automatically.

A finite replay at q=3, α=(0,1,3), d=2 enumerates u mod 9 with at least one unit. The five profiles 210,211,220,221,222 have respective counts 18,36,54,108,486 of 702. Replay: for each triple of residues 0,…,8 replace each entry by d_i=2 if it is a unit, 1 if it is a nonzero multiple of 3, and 0 if it is zero, discard max d_i<2, and apply the envelope. Inverse degree-one bills are 3,4,5. This extends the local comparison ledger, not the global shtuka definition or descent.
