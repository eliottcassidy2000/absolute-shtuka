# Coherent cyclic towers with a trusted finite-precision scale power

Combine the [coherent-tower pooled decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/45b14205babbe566e8df0df584f64d40b60a44af/sources/project04-coherent-cyclic-tower-optimal-fault-distance.md) with [partial phase calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c4100f9195c5415ae60ca16f2c576762beb90d0/sources/project04-periodic-partial-phase-calibration.md). Let R be a cyclotomic DVR with uniformizer π and primitive root ζ of order n. At ordered precisions a_1≤⋯≤a_h, the marked unit scale λ is the *same* across charts. In addition to the labeled reports assume a trusted value for λ^q modulo π^A. Normalize known reference coefficients that remain units. This is a local model with known base and no error in the calibration.

For p|n put ρ_p=ζ^(n/p), ν_p=ord_π(ρ_p−1). A chart sees a displacement of order p iff a_i>ν_p. It is a suffix condition. Let S_p be the pooled multiset of labels in that suffix, M_p its size. Then the exact distance for the order-p sheet contrast, with permitted relative rescaling, is:
```
p|q or A≤ν_p : M_p − max_r |{j in S_p : j≡r mod p}|,
p∤q and A>ν_p : M_p −       |{j in S_p : j≡0 mod p}|.
```
The full sheet distance is the minimum of these expressions over p|n. If a suffix is empty its expression is zero; no calibration can restore a sheet digit absent in all labeled reports.

For an order-p contrast an agreeing reported entry forces the common relative scale κ to equal the corresponding root ρ_p^r at that observation precision (up to sign of the displacement, irrelevant to the bucket size). Two visible levels can agree only at the same bucket. If p∤q and both the observation and trusted calibration see ρ_p, a nonzero r is forbidden: κ^q≡1 mod π^A and κ≡ρ_p^r at precision a_i would imply ρ_p^(rq)≡1 at precision min(A,a_i)>ν_p. All permitted buckets are attained by a single root rescaling, which is invisible on the lower levels. For a general displacement whose order has prime divisor p, raise an agreeing pair of scaled predictions to the power that makes the displacement order p. This preserves every agreement and the condition κ^q≡1 mod π^A. Thus minimizing over primes already gives the exact minimum. The ordinary threshold e+2t<distance handles noisy and erased labeled reports.

## Sharp simultaneous assignment below the calibrated capacity

Call p calibrated if p∤q and A>ν_p. Let V=n∏_(p calibrated)(1−1/p), the number of labels avoiding their zero buckets. Insist even on all physical labels distinct across all precision levels. If the total number of labels is ≤V, the optimal distance is
```
min over p|n [
   M_p                                      if calibrated,
   M_p − ceil(M_p/p)                       otherwise
].
```
To attain all terms simultaneously, use the CRT clock of all uncalibrated prime-power factors as one running consecutive address. Use a fresh calibrated address with every wrap, choosing only coordinates coprime to those calibrated primes. Every suffix balances the uncalibrated buckets; all calibrated zero buckets are empty. This sharpness respects nesting and uses the trusted calibration only at the prime digits it can actually see.

If there is exactly one calibrated prime, the same construction works even beyond V. Give the last V physical labels the nonzero calibrated addresses, the earlier labels the zero addresses, and keep the uncalibrated clock running across that seam. Then for any suffix M_p the calibrated zero count is max(0,M_p−V), necessarily minimal, and every uncalibrated bucket remains balanced. This gives an exact capacity law for that case, with the calibrated term replaced by min(M_p,V). With several calibrated primes beyond V the fixed-label distance is still exact, but no simultaneous assignment formula is claimed.
