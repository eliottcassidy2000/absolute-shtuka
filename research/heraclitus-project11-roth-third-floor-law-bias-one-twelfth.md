# Project 11 Roth: a third-order mixture with mean bias 1/12

This follows the original [direct-prime constructor](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L13) and [wrapper](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M09223.lean#L20-L22), through [the final height block](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M12451.lean#L6) and [the actual outer dimension parameter](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L19-L28). The [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged and serves as a reading aid, not the source of the constants.

Fix the accuracy t. Use the notation of [Cauchy's exact third-order expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23eab248e9d05259bafb4f7920e209c0a465614a/research/cauchy-project11-roth-third-term-selector-and-floor-clocks.md): ℓ=log₂n, λ=log₂1260, a={λ}∈(0,1/2), U=floor(ℓ+λ)+1, θ={sqrt U}, φ={ℓ}, ψ={ℓ+λ}, b=3−2θ, and T=12(t+1). Subtract the leading two scales, the exact displayed selector term, and the deterministic intercept:
```
Z = (log₂ C_reduced/(90,820,800,000 n³) − ℓ² − bℓ^(3/2)
     − 728(ℓ+log₂ T))/ℓ − (λ+3).
```
Then Z=b²/4−φ−ψ+O(ℓ^(−1/2)). Weight each admissible U up to H equally, and within that shell weight the logarithmic coordinate ψ uniformly (round to the nearest valid n). The limiting random variable is
```
Z∞=X²−S,
X uniform on [1/2,3/2],
S independent of X, density (1/2)1_[a,2−a] + (1/2)1_[1−a,1+a].
```
Its exact mean is **1/12**, variance **121/180−a(1−a)**. The distribution error is O_t(H^(−1/2)) uniformly over thresholds. In particular the centered arithmetic correction has positive mean even though each fractional-part register alone has mean 1/2. The number −1/12 would appear on reversing the subtraction; there is no analytic-continuation or modular-form identity here.

## Why the registers have these laws

By the [equal-depth floor count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0542827cfd3ae4c96b49b09af05d547c5918f627/research/heraclitus-project11-roth-floor-law-two-sampling-clocks.md), θ has discrepancy O(H^(−1/2)); count fractional square roots separately for each complete square block. Independently sample ψ uniformly in each bin. The first floor uses φ={ψ−a}, not an independent fractional part. For ψ≥a the sum S is 2ψ−a, covering [a,2−a]; otherwise it is 2ψ+1−a, covering [1−a,1+a]. Each has slope two, which gives the two overlapping density pieces. This gives the exact CDF ∫_(1/2)^(3/2) (1−F_S(x²−z)) dx. Conditioning on S instead shows that the θ discrepancy bounds the resulting distribution error uniformly in z. The rounding within each depth bin changes ψ by O_t(2^(−U)) except on a set of the same order at the discontinuity of φ. The bounded conditional density in ψ handles the intrinsic O(U^(−1/2)) source remainder, averaged over depth. Thus discrete admissible degrees and the finite-height remainder produce errors of the stated order.

The source factors have distinct roles: w879222 sets the integer sqrt floor on the U bin, while w885786 separately attaches the ordinary Nat.log layer and the E^4 witness cost. Applying the same count to the formal dimension-only specialization k=1 removes both witness costs but leaves the identical centered law after omitting the 728 selector term; this is a check on the separation of the two floor registers from the witness parameter in the original formula. It is not an admissibility claim for k=1.

Finally, E[X²]=13/12 and Var(X²)=61/180 from direct integration. The two fractional parts have total mean 1 and Var(S)=1/3−a(1−a), giving the asserted moments. This refinement is an audit of numeric data that could serve as a height layer. There is no Lean rebuild, theorem about prime selection statistics, or reconstruction of an absolute shtuka.
