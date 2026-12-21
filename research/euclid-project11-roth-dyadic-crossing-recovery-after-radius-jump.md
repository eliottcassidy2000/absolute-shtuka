# Dyadic crossing windows collapse and recover after a radius jump

The [integer crossing width](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md) and [summed exponent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d899356311d5f0b0e4d3c348af33857ad9a69267/research/nemenyi-project11-roth-rare-register-crossing-count.md) hide a sharp local reset-and-recovery law. It is distinct from the [negative-tilt sampling law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/566983a86bd62cd8a9ffb64256c5a62d8ab6eab9/research/cauchy-project11-roth-negative-tilt-sharp-joint-mixing.md), which samples all integer parameters.

Fix the degree d>=3. For dyadic jump 2^k let w_k be the competitive crossing window length in integer parameter T, and let C_k count all competitive dyadic crossings up through the end of that window. Let
```
c=log₂(1260)+1,
b_m=m²−floor(c),
D_m=(m+1)/364,
Q=1/(1−2^(-1/2)).
```
The first dyadic window with the new radius level m is b_m. Just at that transition the individual windows collapse:
```
w_(b_m)/w_(b_m−1) = sqrt(2) · 2^(-D_m) · (1+o(1)).
```
They recover to the old width about (m+1)/182 dyadic indices later, even though all windows grow exponentially on the gross scale. More precisely, if r>=0 and r=O(m) remains in the new radius plateau, then uniformly
```
w_(b_m+r)/w_(b_m−1) = 2^((r+1)/2−D_m) · (1+o(1)).
```
In the critical recovery window, with e_m=(r+1)/2−D_m bounded,
```
C_(b_m+r)/(Q w_(b_m−1)) = 1+2^e_m+o(1).
```
Before recovery, if e_m→−infinity, the old plateau supplies asymptotically the entire count; after recovery when e_m→+infinity, the new plateau supplies it. The critical exponent sits on the explicit integer lattice e_m=(182(r+1)−m−1)/364; no random phase approximation is used.

## Proof from the source coefficients

Evaluate the exact normalized dyadic jump at n=2^k−1. The [height ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09271a78c151a526fbe4e23fc3eee5e5cf79820b/research/heraclitus-project11-roth-height-optimal-step-away-from-jumps.md) gives the jump numerator as 504000 H(n) rho² n². Dividing by 4n Gamma(n), with Gamma(n) asymptotic to 16·600·38220 H(n)n and relative error O(1/n), gives
```
j_k=rho_k²/2912+O(k 2^-k).
```
Here rho_k=2 floor(sqrt(k+c+O(2^-k)))+3. The noninteger c ensures the small error cannot shift b_m. The change of rho from 2m+1 to 2m+3 raises j_k by (8m+8)/2912 = D_m+o(1).

Combining this with the exact window formula and the source asymptotics gives, for a fixed positive constant K_d,
```
w_k=(1+o(1)) K_d · 2^(k/2) k^-2 2^(-rho_k²/2912),
K_d=728/(12 e alpha ln 2 sqrt(ln d)).
```
For r=O(m) the power prefactor changes relatively by 1+o(1) around k approximately m², so the ratio law follows. Within a plateau any fixed backward displacement a multiplies the window by 2^(-a/2)(1+o(1)). This geometric law sums to Q at the end b_m−1 of the old plateau. Contributions from before that plateau are negligible: their terminal exponents are down by order m, because the plateau's approximately 2m dyadic indices gain about m in log₂ width while the preceding radius reset costs only O(m/364). For more distant plateaus the endpoint exponents grow by order of their radius index, and geometric middle-of-plateau tails can likewise be bounded by a constant times the endpoint. This justifies truncating to the final O(1) old windows and then taking the geometric sum.

When e_m is bounded, r tends to infinity. The new plateau similarly contributes (1+o(1))Q w_(b_m+r). The integer crossing count at each window is asymptotic to its width, so its last O(1) values on each plateau have the same limits; older terms are bounded by their summable geometric tails. Adding old and new proves the two-term transition. The same comparison gives the outer regimes, with the first O(1) post-reset windows contributing negligibly. None of these counts concerns a radius window itself or claims occurrence of its anomalous integer candidates. This is an optimizer law for the explicit unrounded certificate height, not an absolute-shtuka construction.
