# Growing Roth accuracy: a triangular square-resonance law

This extends the [fixed-accuracy coupling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7befc9fa88bb186a4649a966dadd8bb7503ef412/research/heraclitus-project11-roth-paired-accuracy-rare-floor-jumps.md) on the same [original dimension recipe](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28) and [square-root height factor](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L8). Keep one degree, but let the second accuracy grow in a specific square-root regime. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains at the same revision. The constants below are in the paper-level source arithmetic, not a new Lean build.

Use the earlier normalization V_i=[log₂ C_i/(90,820,800,000 n_i³)−ℓ_i²]/ℓ_i^(3/2), with ℓ_i=log₂ n_i and U_i=floor(ℓ_i+log₂1260)+1. Fix t₁, an integer h≥1 and a real β. At each degree choose t₂ by rounding
```
t₂+1 ≈ (t₁+1)·2^((2h sqrt(U₁)+h²+β)/2).
```
As before sample U₁ up to H with equal weight and sample logarithmic position uniformly within each bin, rounding to an admissible degree. Put D=sqrt(ℓ₁)(V₂−V₁). Then:
* D converges in distribution to **−β plus the difference of two independent Uniform[0,1] variables**, a triangular density on [−β−1,−β+1].
* Its actual mean still tends to **zero**. When β≠0, rare jumps carry signed mean β. Their frequency is asymptotic to |β|/sqrt(H); conditional on a jump, its absolute height divided by sqrt(H) tends to Uniform[0,2].

Thus the fixed-accuracy two-point ordinary law turns into a triangular ordinary law when the accuracy is tuned to follow a nonzero whole number of square-root ticks. In particular β=0 has a continuous centered limit, not merely the no-change atom.

## The cancellation at the square resonance

Rounding costs o(1) exponentially in sqrt(U₁), so write δ=ℓ₂−ℓ₁=2h sqrt(U₁)+h²+β+o(1). Define θ_i={sqrt(U_i)}, φ_i={ℓ_i}, ψ_i={ℓ_i+log₂1260}. With J=floor(sqrt(U₂))−floor(sqrt(U₁))−h, the identity U₂=(sqrt(U₁)+h)^2+β+ψ₁−ψ₂+o(1) gives
```
sqrt(ℓ₁)[−2θ₂+2θ₁]
 = −β−ψ₁+ψ₂ + 2 sqrt(ℓ₁)J + O(U₁^(−1/2)).
```
By the [uniform source expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23eab248e9d05259bafb4f7920e209c0a465614a/research/cauchy-project11-roth-third-term-selector-and-floor-clocks.md), the next term contributes −φ₂+φ₁−ψ₂+ψ₁+O(U₁^(−1/2)+|J|). The changed witness term is still in the error: log₂ T₂ is O(sqrt(U₁)), and after rescaling its extra term is O(U₁^(−1/2)). Thus the ψ terms cancel and
```
D = −β+φ₁−φ₂ + 2 sqrt(ℓ₁)J + O(U₁^(−1/2)+|J|).
```
Since h is integral, φ₂={φ₁+2hθ₁+β+o(1)}: the other terms are integers. Equal depth allocates θ₁ asymptotically uniform by the square-block count, independently of uniform within-bin φ₁; multiplication by the nonzero integer 2h preserves uniform circle measure. Consequently (φ₁,φ₂) converge jointly to two independent uniforms, giving the triangular law. Unlike the fixed-accuracy case, the synchronization keeps the integer floor displacement anchored at h but randomizes the ordinary fractional-part displacement.

## Counting the exceptional shifts

Let x=U₁+ψ₁=ℓ₁+log₂1260+1. Near x=j², the condition U₂≥(j+h)^2 is equivalent to
```
x−j² + β + 2h(sqrt(U₁)−j) + o(1) ≥ 0.
```
A crossing shifted relative to the unperturbed threshold x=j² must have x within bounded distance of j², and there the extra square-root term is O(1/j). The crossing therefore moves by β+O(1/j), contributing J=1 immediately before the square for β>0, or J=−1 immediately after it for β<0. Elsewhere J=0. At β=0 the total exceptional length is O(log H) and the weighted jump contribution is O(H^(-1/2)). Summing at β≠0 gives frequency |β|/sqrt(H)+o(H^(-1/2)), and weights proportional to 2j give signed mean β+o(1). Equal-length intervals make j/sqrt(H) uniform in the conditional limit. Rounding affects only summably small within-bin sets at integer thresholds. This proves both claims, and explains why the same mean cancellation persists under resonance.

These are statements about the explicit cutoff expression under a specified sampling and coupling. They make no claim about prime-selection statistics, the best possible Roth cutoff, or an absolute-shtuka construction.
