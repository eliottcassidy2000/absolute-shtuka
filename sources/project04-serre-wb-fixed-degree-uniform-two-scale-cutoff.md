# Project 04: a uniform cutoff before maximizing over the degree parameter

The [exact real boundary](https://github.com/eliottcassidy2000/math/blob/debfed9c4da4c753bea2782ea55ecb6b39b9791e/research/absolute-shtuka-project04-exact-uniform-real-exponent.md) and [Euler's Lambert comparison](https://github.com/eliottcassidy2000/math/blob/d9443e57b1ba16ce84406fa1d48362c8ee275d85/research/absolute-shtuka-project04-asymptotic-real-exponent.md) treat the worst permitted degree parameter d=(A/10³⁰)^(1/7). Retain an arbitrary allowed d in the same height frame instead. The finite-d correction then survives in a different term of the expansion; it cannot uniformly be treated as exponentially small. This is a sharpened **real** interface for the [released Project 04 lemma](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M72190.lean), not a refinement of its arithmetic premises.

For t=log A, 1≤d≤exp((t−30 log 10)/7), and x=log p, define
```
w₀(d)=1+1/(2d²),
w₁(d)=(80+log d)/(2d)+log(6)/(2d²)+1/(2d³),
r(d)=w₁(d)/w₀(d),
G=120t+360 log d+700 log 10+120 log 7200+120 log w₀(d).
```
Let y>240 be the large solution of y−240 log y=G. The exact largest feasible log p at fixed (A,d) satisfies, uniformly over the whole permitted range of d,
```
x_*(t,d) = y + 120 log(1+r(d)/y)/(1−240/y)
                + O(r(d)²/t³ + exp(−t)/t).
```
Equivalently the cutoff in p itself is
```
p_* = 10^700 (7200 A d³ w₀(d))^120 y^240
         · [1+120r(d)/(y−240)+O(r(d)²/t²+exp(−t)/t)].
```

## Normalization independent of the degree optimization

Use exactly the local J,a,K,H of the earlier real cutoff, now with d fixed rather than saturated. For x≥120t the feedback coefficient satisfies a=O(t exp(−28t)), and J=O(t³ exp(−29t)), uniformly in d. This follows by using d⁷≤exp(t)/10³⁰ in their definitions and monotonicity of x^j exp(−x/4) for the relevant j and x. In particular the maximal height is still K/(1−a). The normalized quantity W=(d+H)/(7200 A d³ x²) obeys
```
W = w₀(d)+w₁(d)/x + O(exp(−t)/x).
```
Indeed the displayed terms in the exact normalized K are precisely w₀ and w₁/x apart from the 1/A term and J. The feedback and added d are absorbed by the uniform remainder. This expansion does not discard any term of order d⁻² when d is fixed.

On x≥120t the real feasibility function is strictly decreasing in x: it is (-x+240log x) plus a constant and 120 log W, and all the terms of W are nonincreasing in x by the exact formula. It is positive at 120t and tends to negative infinity, so its zero is the largest feasible cutoff. Also x_* and y are both ≍t, uniformly in d. The equation is exactly
```
F(x_*) = G + 120 log(1+r/x_*) + O(exp(−t)/t),   F(x)=x−240 log x.
```
Since F'(x)=1−240/x is bounded below, δ=x_*−y=O(r/t+exp(−t)/t). Taylor at y incurs O(δ²/t²) on F; replacing x_* by y in log(1+r/x_*) incurs O(r|δ|/t²). This proves the first displayed estimate; exponentiating proves the second. The bounds use r≤42 and r≫1/d, with no assumed lower positive limit in d.

## The two limiting reads

Let γ_d=120+360 log(d)/t and B_d=700 log 10+120 log 7200+120 log w₀(d), so G=γ_d t+B_d. In leading form
```
x_*/t = γ_d + [240 log t+B_d+240 log γ_d]/t + O(log t/t²)
```
uniformly. If d is fixed then x_*/t tends to **120**, not 1200/7, and the relative correction from w₁ is polynomial: x_*−y is asymptotic to r(d)/t. At maximal d, γ_d tends to 1200/7 and r(d)∼t/(14d); thus (x_*−y)/t ∼60/(7(1200/7)dt), recovering Euler's exponential-scale correction. For intermediate degree growth the same formula retains the interpolation rather than imposing the worst degree.

## Sharp polynomial–logarithmic envelope, with the same worst point

Define the normalized real cutoff `R(A,d)=p_*/[A^120 d^360 (log A)^240]`. Its global maximum occurs at **A=10³⁰, d=1**, not just the maximum of the pure A exponent. Thus the sharp multiplicative constant for this different envelope is
```
R_max=(10³⁰)^(α₀−120)/(30 log 10)^240,
```
where α₀ is the earlier sharp real exponent at that point.

Here is a finite monotonicity check. At fixed d use the exact equation x−240 log x=G+120 log(W/w₀), and differentiate with respect to t at fixed d. For x≥120t on the relevant range, W_x≤0, and W_t/W≤2a with x held fixed: the only increasing A-dependence is the factor (1−a)^−1, with a_t=a; the remaining 1/A terms decrease. Hence
```
x_*'(t) <= (120+240a)/(1−240/x_*) < 120+240/t.
```
The strict comparison follows from x_*−120t−240>x_* a t. For the left side the exact root gives at least 700 log 10−240>1000. For the right side use x_*≤300t and the explicit a bound (already x_* a t<1 for t≥30 log 10). The elementary bound x_*≤300t follows by evaluating the boundary there using W≤2, 120t+360 log d≤(1200/7)t, 700 log 10+120 log 7200<3000, and log(300t)≤t/4. Thus R decreases with t for every fixed d; the worst point for that d is t=30 log 10+7 log d.

Along this minimal-t locus d is the maximum allowed degree. The earlier theorem makes α_*(t) strictly decreasing there and W(t,α) nonincreasing at fixed α. Also α²W(t,α) is strictly increasing in α at fixed t,d in the relevant domain. To check the last statement, multiply the exact normalized height by x²: the numerator's dominant derivative is at least 2x−xJ/8, and the possibly negative feedback derivative costs at most 4x²a, since |a_x|≤a. Both corrections are much smaller than x uniformly on x≥120t; the added d term is constant after this multiplication. Therefore α²W decreases along the locus. The identity `R=10^700·7200^120 (α_*² W)^120` proves the global claim. This envelope is still only for the exact real relaxation.

**Archive transfers.** The [factorial/MRB correction](https://github.com/eliottcassidy2000/math/commit/418ab63a996814a6aac0e5e1e6027aa1dd6d5d96) keeps the two factorial normalizations distinct before comparing the peak; here keeping d fixed changes the leading exponential scale. The [quadratic anti-invariant residue gate](https://github.com/eliottcassidy2000/math/commit/c91aaf7cd5b220d3d013a723de58e28a111d3732) distinguishes an invariant normalization from a term that survives it; w₀ survives at fixed d and must be incorporated into the inverse. The [Ramanujan flat-extension census](https://github.com/eliottcassidy2000/math/commit/f99e93604aff22a132e9c601e5f45189c1c65eae) is not needed for the proof; its useful lesson is to distinguish exact inverse coordinates from the coarser asymptotic labels.
