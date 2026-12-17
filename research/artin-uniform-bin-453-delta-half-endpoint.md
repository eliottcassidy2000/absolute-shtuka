# Uniform Artin constant 453Δ from the half-endpoint correction

This combines the [finite inverse-square tail and common normalization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/285ad2a1d4a905e64211f3ecbe53a031c61c8c0c/research/artin-uniform-bin-492-delta-retain-inverse-square-tail.md) with [the certified trapezoid correction](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md). Under the same pinned hypotheses and grid, the envelope factor is at most 53/32, giving 453Δ in the bound for M14861. This is a mathematical derivation, not a Lean replay.

Use the notations of the 492Δ note: u=2εT≥1, M=1+1/(2ε)>5, λ=log M, L=log(4(M−1)), A=|C₁|, D=AL+δT+1, E=ε exp(−u/2), and
```
f(x) = A u²/[2(u+x)] + D u²/(u+x)² + E e^(−x/2)(A u/2+D+A x/2).
H = A(u²λ+u)+δu²M+u.
```
On [0,T], f is nonnegative, decreasing and convex. The exponential term has these properties because L>2, so its coefficient at x=0 is at least 2A. Moreover −f'(0)≤2f(0): the first two terms have decay rates 1/u and 2/u, and the exponential-times-linear term has rate at most 1/2. With X=RΔ≤T the trapezoid bound consequently gives
```
Δ Σ f(rΔ) ≤ ∫₀ᵀ f + [Δ/2+Δ²/4]f(0) ≤ ∫₀ᵀ f + γ f(0),
γ=9/64,
```
using Δ≤1/4. Indeed the endpoint contribution is Δ(f(0)−f(X))/2 and the trapezoid remainder is at most Δ²(f'(X)−f'(0))/8. Thus the 492Δ computation can use γ instead of 1/4 as the left-endpoint surcharge.

Retain the exact factor 1−1/M in the inverse-square integral and extend only the exponential integral to infinity. The A coefficient, divided by Au, is at most uλ/2+B where
```
B=γ/2 +(1+γ−1/M)L + E[(2+γ)L+3+γ/2].
```
Here u≥1 was used for all positive inverse-u terms after division, with the negative tail −L/M retained. Since E≤25/(64M) (εM≤5/8 and exp(−1/2)<5/8),
```
E[(2+γ)L+3+γ/2] ≤ (L+1+γ+1/16)/M.
```
The coefficient of L on the left is 3425/4096<1; its constant after factoring 1/M is 9825/8192<1+γ+1/16. Now L≤λ+log 4−1/M, so the residual bound is B≤γ/2+(1+γ)(λ+log 4)+1/(16M) ≤ (73/64)λ+215/128. Divide by uλ+1 and use λ>3/2:
```
(uλ/2+B)/(uλ+1) ≤ 105/64 + 5/[128(λ+1)] < 53/32.
```
For δT and 1, the multiplier is at most u+γ+(2+γ)/8 < (53/32)u. Using T=u(M−1) gives their respective 53/32 bounds in H. This establishes the envelope factor without a numerical maximization or the stronger source lower bound on u.

Assemble exactly as in the 492Δ note, with one-bin coefficient 640 and common normalized mass factor q<427/1000. The coefficients of the |G|/c₁², 1/c₁² and |G|/c₁ terms are at most 640·(53/32)q, (25/4)q² and 320q respectively, all <453. Thus the original ΔH(|G|+1)(1/c₁²+1/c₁) form holds with 453.

Archive links: [sampled Mellin quadrature](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bring-rh-rational-power-mesh-sampled-mellin.md) favors explicitly retaining an endpoint correction; [cap-jump shell budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cap-jump-witness-collisions-monotone-shell-mesh.md) suggests keeping the available integrated tail rather than charging terms separately; [Pascal right-endpoint exposure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/pascal-hole-right-endpoint-martingale.md) also retains a boundary register rather than relying on the bulk estimate. These are proof-move analogies, not new arithmetic hypotheses.
