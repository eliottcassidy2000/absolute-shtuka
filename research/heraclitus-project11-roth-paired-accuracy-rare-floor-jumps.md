# Paired Roth accuracy clocks: rare square jumps cancel the mean

The [direct public branch](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L100-L106) calls [w794403](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M51623.lean#L29-L33). Its [dimension recipe](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28) enters the two floor clocks in [w879222/w885786](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L8). The [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged. Compare the [single-accuracy distribution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40b26968d4290f4d05efd4cdc9479dd6204da970/research/heraclitus-project11-roth-third-floor-law-bias-one-twelfth.md). Here **keep the degree fixed and change accuracy**.

Fix t₁<t₂, let n_i be the two source dimensions and ℓ_i=log₂ n_i. Put γ=2 log₂((t₂+1)/(t₁+1))>0 and, for the same reduced-selector prime branch, let
```
V_i = [log₂ C_i/(90,820,800,000 n_i³) − ℓ_i²]/ℓ_i^(3/2)
D = sqrt(ℓ_1) (V_2 − V_1).
```
Sample the integer depth U₁=floor(ℓ₁+log₂1260)+1 with equal weight up to H and sample uniformly in logarithmic position inside that shell, rounding to the nearest source rung. Then:
* **Weak law:** D converges to −2γ+floor(γ)+Bernoulli({γ}), with mean −γ.
* **Actual mean:** E[D]→0, not −γ. A vanishing O(H^(-1/2)) set of degrees crosses the square-root floor between the two accuracies. Its positive spikes make up the entire gap.

For t₁=0 and t₂=1, D tends in probability to −2 even though its mean tends to zero. This is a failure of uniform integrability in the exact upper-bound expression, not evidence about shrinking gaps or selected primes.

## Synchronized floor calculation

The source dimension satisfies n_i=12(t_i+1)²(floor(log₂ d)+1)+2. Therefore ℓ₂−ℓ₁=γ+O(2^(-U₁)). Let λ=log₂1260, U_i=floor(ℓ_i+λ)+1, θ_i={sqrt(U_i)}, φ_i={ℓ_i}, ψ_i={ℓ_i+λ}, and J=floor(sqrt(U₂))−floor(sqrt(U₁)). For large U₁ the bounded shift U₂−U₁ means J is 0 or 1.

Use the [third-order expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23eab248e9d05259bafb4f7920e209c0a465614a/research/cauchy-project11-roth-third-term-selector-and-floor-clocks.md). The leading difference comes from −2(θ₂−θ₁); after normalization this gives
```
−(U₂−U₁) + 2 sqrt(ℓ₁) J + O(U₁^(-1)).
```
The next contribution is −(φ₂−φ₁)−(ψ₂−ψ₁), apart from O(U₁^(-1/2)+J) (the bounded square term only changes significantly on a square crossing). The selector's fixed-accuracy additive log T term is smaller still. The ψ jump satisfies ψ₂−ψ₁=γ−(U₂−U₁)+O(2^(-U₁)), so the shifted ordinary floor cancels. The remaining equation, away from an exponentially small set where rounding crosses an ordinary boundary, is
```
D = −2γ + floor(φ₁+γ) + 2 sqrt(ℓ₁) J + O(U₁^(-1/2)+J).
```
Uniform logarithmic position gives uniform φ₁ in each shell, so the ordinary term has precisely the asserted two-point law and mean −γ. Rounding across a square boundary can cost O(sqrt U₁), but the measure error per shell is O(2^(-U₁)), negligible even in the mean.

## Counting the rare term

In the continuous logarithmic coordinate, a jump through the integer square j² occurs on the interval of length γ immediately before ℓ₁+λ+1 reaches j² (endpoints do not affect the integral). Distinct jump intervals are disjoint for sufficiently large j. Each complete jump contributes 2γ j+O_t(1/j) to the integral of 2 sqrt(ℓ₁) J. Summing j up to sqrt H gives γH+O_t(sqrt H); the final truncated jump can also cost at most O_t(sqrt H). Their frequency is O_t(1/sqrt H). Thus after dividing by H the jumps vanish in probability but contribute exactly γ in the mean. The displayed error has average O_t(1/sqrt H).

The coupling is at the same degree and attaches to the original named numeric wrapper. It uses no new prime estimates, no Lean rebuild, and no claim of recovering the unpublished geometry.
