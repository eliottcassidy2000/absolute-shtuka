# Project 04: partially calibrated cyclic phases

Continue the [unnamed projective scale calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbeff8d30870641933e1d60cdf196dc1098170c0/sources/project04-cyclic-projective-phase-erasure-and-error-sharp.md). Work at a fixed good fiber and with known nonzero reference coefficients a_j. A sheet u gives samples λ a_j ζ^(uj), with ζ primitive of order n. Instead of knowing λ or forgetting it entirely, assume one trusted reading of λ^q. We can identify which prime-coordinate buckets that single power leaves hidden.

## Exact distance and the CRT budget

For a nonempty distinct-label set S⊂Z/n define T as the primes common to n and q and U as the primes dividing n but not q. The minimum number of mismatches over different sheets and compatible scales is
```
|S| − max( max_{p in T,r mod p} |S ∩ {j≡r mod p}|,
           max_{p in U}         |S ∩ {j≡0 mod p}| ).
```
Ignore a maximum over an empty family. To see this, consider a sheet displacement of order h. Equality on a label requires j in a single class r modulo h, with h dividing qr: it must be possible to absorb its character phase by an h-th root whose q-th power is one. Upon passing to any prime divisor p of h the class is unrestricted if p|q and is zero otherwise. Conversely, taking a displacement of prime order p realizes every bucket listed above. Erasures e and substitutions t can be corrected exactly when e+2t is below this distance, by the same two-list overlap argument as in the fully projective case. The trusted calibration itself is not one of the noisy reads.

Define V=n∏_{p in U}(1−1/p), the number of labels avoiding all calibrated zero buckets. For N≤V and T nonempty, the sharp distance is
```
N − ceil(N/p_*),      p_* = min T.
```
With T empty the sharp distance is N in this range. To construct the mask, split the n-clock by CRT into the full prime-power factors for T and U. Cycle through consecutive residues in the T-clock, using a fresh allowed U-address each time that clock wraps. Every T-prime bucket is balanced to within one, and the U-zero buckets are empty. Thus the label budget to correct e and t in this range is ceil(p_*(e+2t+1)/(p_*−1)), or e+2t+1 if T is empty. In particular *which primes are known in the scale* matters, not simply the number of possible phases left.

There is also an exact formula for all N if U contains just one prime. The hidden bucket size is optimally
```
max( ceil(N/p_*), N−V, 0 ),
```
omitting the first term when T is empty. First exhaust the available U-addresses that are nonzero modulo its prime, then admit zero-addresses as needed. For any ordered U-address blocks of the required sizes, keep the T-clock running consecutively across their boundaries, not restarting it. Each U-address uses no more than the size of the T-clock distinct T-labels. This balances all T buckets while achieving exactly the compulsory number max(0,N−V) of calibrated zero-bucket labels. For multiple U primes and N>V the fixed-mask distance still applies, but this packing formula is not claimed.

## Exact toy clocks

On the six-sheet clock, to correct one wrong read and no erasures, the minimum number of labels is:
```
q=1: 4,     q=2: 6,     q=3: 5,     q=6: 6.
```
For q=1, labels (1,2,3,5) give distance 3; three cannot work because only two labels are units. On the 21-clock for the same error target, q=1 costs 3, q=3 costs 5, q=7 costs 4, and q=21 costs 5. The earlier marked-cover construction can realize any needed set of read labels by taking a mask also containing 0 and leaving that extra label unread; no translation of a calibrated register is assumed.

This is a recovery result for a known rational base and a trusted scale power at a good fiber. It does not recover the base field when the chosen lanes lose it, as the [singleton-lane examples](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0fb3aab9040e981b2000bea099b0cdb10381600b/sources/project04-singleton-character-lanes-exact-ratio-field.md) show. Nor does it assert that a calibration is available integrally at every place.
