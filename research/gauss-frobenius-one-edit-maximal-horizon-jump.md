# One named lattice edit can move the Frobenius horizon by the maximum possible amount

December 19, 2026. Extend [Erdős's rank-four one-edit fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3049eb986ffdf9d64301fec42cc40a364b3276e3/research/frobenius-all-increment-profiles-hidden-smith-depth-assignment.md) and the [sharp horizon interval](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a15de17301ed76772d884362aaa6fe0173d7c14/research/riemann-frobenius-orbit-window-sharp-profile-classification.md). In every rank r=2m≥4 with a degree-r unramified cyclic extension, a single named coefficient edit takes the horizon from r−1 down to m while preserving the complete final Smith list. Those are the two extremes allowed for initial residual rank two, so the jump m−1 is sharp and unbounded.

## Construction

In a fixed Frobenius-stable carrier lattice M of rank r, choose an integral basis e_0,…,e_(r−1) cyclically permuted by σ. Such a basis exists in the split semilinear carrier O^r for the degree-r unramified extension. Choose a basis β_0,…,β_(r−1) of its residue field over the base residue field and take a vector of their lifts in O^r. The r successive Frobenius vectors reduce to the columns of an invertible Moore matrix: if there were a relation, the associated nonzero q-linearized polynomial of ordinary degree at most q^(r−1) would vanish on the entire q^r-element field by linearity. Thus the vectors are an integral basis and σ cycles them.

For any a≥1, compare these two marked lattices:
```
L  = O e_0 + O e_1 + π^a M,
L' = O e_0 + O (e_1+e_m) + π^a M.
```
The sole edit changes the e_m coefficient of the second named generator from 0 to 1. Relative to M both lattices have exactly two free directions and r−2 directions of exponent a. In both cases the final orbit sum is exactly M.

For L, the first k conjugates span e_0,…,e_k modulo π until this reaches the full board; the horizon is r−1. For L', the first m conjugates contain e_0,…,e_(m−1) and e_(i+1)+e_(i+m) for 0≤i<m. Using i=0,…,m−2 successively extracts e_m,…,e_(2m−2). The final mixed vector e_m+e_(2m−1) then gives the last direction. Hence m conjugates suffice and fewer cannot supply r independent directions from two columns per conjugate. This argument works over every residue characteristic. Nakayama turns the spanning assertions into exact integral equality of the orbit sums.

The universal upper horizon r−1 for two initial directions also follows directly: successive residue-span dimensions strictly increase until stable, and the first contributes two. Thus editing one named coefficient allows the entire possible range between the extremes in this family. The result tests what a marked local frame must retain. It does not supply compatibility between primes.

## Why this does not contradict the stable-axis bound

[Shannon's simultaneous one-edit bound](https://github.com/eliottcassidy2000/math/blob/60845c99591f52c4276c68b34206c899701e9d1e/research/frobenius-hull-stopping-time-stability-under-marked-edits.md) is for coordinates whose axes are fixed by Frobenius. The basis above is instead *transported*: its edited axis e_m successively points along different axes. Both results are instances of a single comparison. If two banks share a final hull and their differing columns have residue differences in a subspace W, then their t-step prefix spans agree after quotienting by
```
W_t = W + σW + … + σ^(t−1)W.
```
When the faster bank closes at t, the slower one has codimension at most dim W_t, and every next step gains at least one until it closes. Thus the delay is at most dim W_t. For a stable one-dimensional axis this is one. In the moving-axis family at t=m the comparison span is m-dimensional, and the actual delay is m−1, which is already the maximum permitted by the rank-two initial bank. The distinction is whether the edit is stable under transport, not how many coordinates it occupied on the original chart.
