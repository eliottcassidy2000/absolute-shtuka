# The centered clock's exact aperiodic threshold by repeated even-run reduction

The [first narrow symbolic bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d77b2d07cd0ab1932175a4282a4fe9725cb473c/sources/two-anchor-coherent-centered-digit-spike-refined-symbolic-bracket.md) can be iterated. For odd p, the infimum of limsup |k_m|/p^m over irrational coherent centered towers is the common limit of the following rational recurrences:
```
a₀=1/(p+1), b₀=p/(p²+1), α₀=1/p, β₀=1/p²
a' = b
b' = b + β(1−α²)(b−a)/(1+βα²)
α' = β
β' = βα².
```
At every stage the threshold lies in [b, b+β(b−a)]. At p=5 its value begins **0.1932923051757188…**; for the fixed rational mark 6 and reserve {2}, twice that threshold is a valid limsup lower bound on log₂ J_m/5^(m−1). The exact threshold is for all irrational *symbolic towers*, not necessarily the actual limsup for 6.

## Even-run renormalization lemma

For arbitrary switching between two decreasing affine contractions T₀(x)=a−α(x−a), T₁(x)=b−β(x−b), with a<b and α²<1−β, define I as the infimum of limsup x over aperiodic switching words. Initial value is immaterial by contraction. Set Δ=b−a, γ=T₁(a)=b+βΔ and R_j=T₁∘T₀^(2j). Then R_j(z)=γ−βα^(2j)(z−a), and
```
I(T₀,T₁) = I(R₀,R₁).
```
Here are both directions. First let U be the fixed point of the increasing contraction R₁∘R₀. One has b<U<γ and R₀(U)>a. In fact R₀(U)>a+(1−β²)Δ and α²(U−a)<α²(1+β)Δ<(1−β²)Δ. Thus R₂(U)>U. The interval [R₀(U),U] is invariant under R₀,R₁ (both decrease, R₀≤R₁ there). Any aperiodic word in these maps expands by replacing the two symbols by 1 and 001. The expansion remains aperiodic because splitting at each 1 recovers the unique block word; the two intervening T₀ states are below the preceding post-T₁ state. This proves the upper direction and I≤U.

Conversely, choose a cap c just above U but still below γ with R₂(c)>c and R₀(c)>a. Any nearly optimal aperiodic trajectory is eventually below c. Both symbols occur infinitely often. Each post-T₁ value exceeds a since T₁(c)>a. An odd run of T₀ then followed by T₁ would exceed γ; an even run of length ≥4 would exceed c because its next return is at least R₂(c). Thus each eventual run has length 0 or 2. Compress these blocks into R₀,R₁, preserving aperiodicity, and the limsup is unchanged because the intermediate states are below their preceding return. Taking infima proves the reverse inequality.

## Applying the lemma and certifying the limit

For the original signed digit clock below γ at the initial stage, the earlier elementary argument forces alternating nonzero ±1 digits with zero or one zero between successive nonzero digits. Its post-nonzero magnitudes use precisely the initial T₀,T₁. Aperiodicity is equivalent to irrationality of the coherent tower as proved in the [first bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d77b2d07cd0ab1932175a4282a4fe9725cb473c/sources/two-anchor-coherent-centered-digit-spike-refined-symbolic-bracket.md). The invariant interval construction above supplies a symbolic tower below γ, so this initial restriction does not change the infimum.

The fixed points and slopes of R₀,R₁ give the displayed recurrence. The hypothesis α²<1−β persists since α'=β and β'=βα²<β(1−β)<1−β². At any stage aperiodicity requires infinitely many T₁ visits; a limsup below b is impossible because T₁ sends inputs below b to outputs above b. The construction gives the other bound U<γ. Finally Δ'=β(1−α²)Δ/(1+βα²)<βΔ, so the brackets shrink to one point.

At p=5, successive lower endpoints b₀ through b₃ are 5/26, 121/626, 75505/390626 and 29494065121/152587890626. The first upper endpoint in the earlier narrow bracket becomes irrelevant after iterating: at step 3 the certified remaining interval has width less than 2.5×10^(−22).
