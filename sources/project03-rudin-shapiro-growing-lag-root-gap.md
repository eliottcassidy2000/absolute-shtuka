# Project 03: a growing signed lag block beats every pair

The [three-lag calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcff0c67b38c16b73a52927e878ba5e8c5cb889c/sources/project03-three-lag-root-interference.md) retains interference between equally spaced lags. The [signed form card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) and [October archive's Rudin–Shapiro flattening](https://github.com/eliottcassidy2000/math/commit/9258bf9d528eb1a2a473cc2039d029e0c1ff3f50) suggest taking an entire dyadic block instead. The gain grows logarithmically with block size in the natural rescaled log-radius. This is a characteristic-root bound only, not a Skolem zero-set cutoff or a modification to the released Lean.

## A full-block certificate

In the [original recurrence chart](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L36-L61), put k=N+(M−1)q, with M≥2, spacing q≥1, and minimum lag N≥1. Use signed coefficients b_(N+iq)=σ_i M^(N+iq−1), i=0,…,M−1, elsewhere zero. The unsigned radius is exactly M: at that radius all M weights equal 1/M.

Write z=Mw and F(X)=Σ_i σ_i X^i. The characteristic equation becomes
```
w^k = (1/M) sum_i σ_i w^((M−1−i)q).
```
By the unsigned bound, |w|≤1. The maximum-modulus principle applied to the polynomial on the right gives |w|^k≤||F||∞/M, with the norm taken on the unit circle: reversing F does not change that norm, and exponentiation by q covers the circle. Thus the root house is at most M(||F||∞/M)^(1/k). The signed norm and the lag offsets enter separately.

Start P=Q=1 and perform d steps (P,Q)↦(P+X^m Q,P−X^m Q), m=1,2,4,…,2^(d−1). At M=2^d the coefficients are signs, and |P|²+|Q|²=2M pointwise on the circle, by the parallelogram identity. Use F=P. For odd d≥3, P(1)=√(2M) and Q(1)=0, so the norm is exactly √(2M). If R denotes the root house, this proves the explicit cutoff
```
log(M/R) ≥ log(M/2)/(2k).
```
Parseval also gives ||F||∞≥√M for any length-M sign word, so a signed boundary norm cannot improve the leading log(M)/2 in this certificate.

## Asymptotic sharpness and a separation from every pair

Fix odd d≥3 and q=M!. Increase N along N≡1 mod q, so the lags are distinct, odd and pairwise coprime: a common prime divisor of N+iq and N+jq must divide (i−j)q, and all primes of i−j already divide q, whereas every lag is 1 modulo q.

The cutoff gives a lower bound for the limiting inward loss. For an upper bound on that loss, find a positive root via w=exp(−s/N). The exact equation is
```
exp(−s) = F(exp(qs/N))/M.
```
Uniformly for s in a fixed neighborhood of s0=log(M/2)/2, the right side is exp(−s0)+O(1/N) with fixed M,q. The left side has derivative −exp(−s0) at s0. Testing s=s0±C/N for a sufficiently large fixed C and using continuity gives a root with s=s0+O(1/N). Together with the cutoff, this proves
```
log(M/R) = log(M/2)/(2N) + O(N^(−2)).
```

By contrast the [two-lag certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b4d9ec33908c7f3f963e79a5be7f1b692929aa5/sources/heraclitus_project03_skolem_characteristic_radius_and_two_lag_gap.md) has δ=2/[M(j²+l²)]≤1/(MN²) for every incompatible pair here: the lags are coprime, odd, and have equal weights at the unsigned radius. Even using the exact solution to B(r)=1+δ, the certified log-radius gap is at most log(1+δ)/N, since B(r)≥(M/r)^N. So the full-block certificate is of order N^(−1) versus at most order N^(−3) from picking any one pair. This compares those certificates; it does not say that solving the full characteristic polynomial is hard.

The [joint all-pairs energy relaxation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a6d3298d4f12162d95af71bab5ad75d337df729/sources/project03-skolem-joint-incompatible-lag-energy.md) also cannot improve that order on this family. Give every lag chord variable the value 1/N. Every row then reads (j+l)/N≥2, so the vector is feasible even when **all** incompatible pairs are used. Its unsigned-boundary energy is 1/(2N²), so the relaxation certifies a log-gap at most log(1+1/(2N²))/N. Even with weights evaluated at a trial radius r, the same primal vector costs just B(r)/(2N²); the all-pairs test cannot exclude r unless B(r)−1<B(r)/(2N²). Thus the full-block separation is against the optimized pair relaxation, not just the best single pair. This does not bound a relaxation that also imposes true three-lag or other phase constraints.

The result applies before the integral house bound is fed into Project 03. It does not say that rounding, or changing only that input, improves the downstream interpolation cutoff.
