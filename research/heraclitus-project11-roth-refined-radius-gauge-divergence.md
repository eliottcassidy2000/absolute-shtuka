# The refined Roth radius gauge has an exact divergence test

Use the real-log-degree interpolation of [Project 11's explicit height comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57109cce30507c1b8b54af257a192741122a06f9/research/heraclitus-project11-roth-radius-crossing-critical-hausdorff-gauge.md). Keep T integral, or restrict to T=a^m with a in a fixed progression as in [the perfect-power mesh](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a0a0f11617a57779a6ce51c25e49e01db390fc31/research/heraclitus-project11-roth-perfect-power-radius-gauge.md). Let E_K be the radius-crossing limsup using only levels k in an arbitrary infinite set K. Put A=ln(2)/364 and B_m=ln(2)/(2m). For small r, write y=ln(1/r) and define
```
h_γ(r)= y^(−γ) exp(−(B_m/A^(2/3)) y^(2/3)
                         + (2 B_m/(3 A^(1/3))) y^(1/3)).
```
On every nonempty open log-degree interval, the h_γ Hausdorff measure of E_K is zero if Σ_(k in K) k^(−3γ) converges, and infinite if it diverges. Using all levels, the refined transition is **γ=1/3**, and the critical measure is **infinite**. This does not contradict the earlier zero at the leading exponential gauge: the new gauge includes the positive second exponential that cancels the linear deficit.

## The critical polynomial factor

On each compact interval the original outer and inner crossing bands have comparable widths r_k with log reciprocal A(k³+k²)+O(k). Their spacing is bounded above and below by constants times Δ_k=exp(−B_m k²), as shown by the step-center derivative. The exact quadratic term gives
```
y^(2/3)=A^(2/3)(k²+(2/3)k+O(1)),
y^(1/3)=A^(1/3)(k+O(1)).
```
Hence h_γ(r_k) is comparable to Δ_k k^(−3γ). The level content is comparable to k^(−3γ); the upper bound follows from the outer bands.

## Divergence: transfer from expanded intervals

Take only the strict inner crossing bands, as balls in one dimension. Their centers differ from the original coarse mesh points by O(r_k), which does not change mesh spacing. For any closed local test interval J inside a fixed compact interval, expand inner radii by the gauge and then, if necessary, keep a smaller constant multiple of Δ_k f_k, where f_k=min(1,k^(−3γ)). Let A_k be the resulting union strictly inside J. The separation and covering mesh bounds imply for large k that |A_k| is between fixed positive multiples of |J| f_k; distinct kept balls can be taken disjoint. The constants can be chosen uniformly for subintervals of the ambient compact (the starting level can depend on J).

For k<l, in each component of A_k, the number of level-l balls that can meet it is at most a constant times its length divided by Δ_l plus one. Summing intersection lengths gives
```
|A_k ∩ A_l| ≤ C |J| (f_k f_l + f_l Δ_l/Δ_k).
```
The error terms are summable over all k<l because Δ_l/Δ_k=exp(−B_m(l²−k²)). For any sufficiently late finite block of levels in K, apply Cauchy–Schwarz to the sum of their indicators. As the block grows, divergence gives a uniform lower bound c|J| for the measure of the union of any tail, then of the limsup. Lebesgue density makes the limsup full in the ambient interval: a positive-measure complement would have a density point conflicting with this uniform local lower bound. Thus the full gauge-expanded inner balls have a full-measure limsup in every local interval.

Apply the one-dimensional [Beresnevich–Velani Mass Transference Principle, Theorem 2](https://annals.math.princeton.edu/wp-content/uploads/annals-v164-n3-p06.pdf#page=6). For small r this gauge is increasing and h_γ(r)/r is monotone, and the original radii tend to zero. The ordinary intervals have infinite h_γ measure, since h_γ(r)/r→∞. Therefore the limsup of the original inner balls has infinite h_γ measure as claimed. The use of the inner bands avoids assuming that the comparison holds at an ambiguous endpoint.

Source checkpoint: [MIT's independent verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and the [reading-edition assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/ExplicitCutoff.lean#L11-L38) still concern a natural-degree theorem. The checked reading-edition head f437404 has not changed. This is a metric theorem about the continued real-log-degree comparison with an integer step, not a claim about a fixed integer degree or the definition of an absolute shtuka.
