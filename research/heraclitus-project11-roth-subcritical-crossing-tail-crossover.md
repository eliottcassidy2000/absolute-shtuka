# Subcritical crossover of the weighted Roth crossing tail

[Cauchy's critical tail](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce914abeed9f0d405ee11ac95b4882ce7ce8974c/research/cauchy-project11-roth-critical-crossing-tail.md) resolves the phase-dependent prefactor at the crossing summability exponent ε*=1/364. An exponent just below ε* can resolve the *distance to the end* of the current radius plateau as well as the count of whole windows remaining. This is about actual integer optimizer crossings for the fixed-degree unrounded Project 11 source objective.

Use the exact L(X)=log₂ N(X) from the [dimension declaration](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38). Write K=L(X), c=log₂(1260)+1, m=floor sqrt(K+c), h_m=(m+1)²−floor(c)−1 (last dyadic index in the radius plateau), and q=2^(−1/728). Let (A_d) be the critical-tail prefactor from Cauchy's note, and write (R) for the number of *complete* dyadic windows still after X in its current radius plateau. First take X outside crossing windows. For a nonnegative tilt deficit δ=δ_X with δ_X m→η∈[0,∞), take a subsequence on which
```
(h_m−K)/(2m) → θ ∈ [0,1].
```
Then the weighted tail at exponent ε*−δ is
```
Σ_{T>X, T an optimizer crossing} T^(−1+ε*−δ)
 = [A_d · m^(−4) q^m · 2^(−δ K/2)/(1−q)] · 2^(−η θ)
   · [1−q^R + q 2^(−η)/(1−q 2^(−η)) + o(1)].
```
When X lies inside one crossing window of the current plateau, add ((1−q)F q^R) inside the bracket, with F its remaining fractional weight (equivalently its remaining fractional count up to o(1)). Here the extra factor (2^{−ηθ}) is not absorbed into (A_d), since θ depends on the cutoff. At η=0 the critical formula is recovered. Deep inside the block R→∞, yet θ still changes this subcritical prefactor. This is a tail of *rare crossings*, not a distribution of the radius register among all sampled T.

## Proof

The [integer crossing-count estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2730325445ede0cdbee6c53a3f37c6f6e3a427a/research/riemann-project11-roth-crossing-count-exact-recovery-tie.md) and the critical-tail normalization give, on a complete dyadic window with index k=h_(m+l)−j in plateau m+l, the critical weight ((1+o(1)) A_d (m+l)^{−4} q^{m+l+j}). The o(1) is uniform as k→∞. Across each window, T/τ_k→1, where its real endpoint τ_k satisfies τ_k∼τ_d 2^(k/2). Since δ→0, multiplying by T^(−δ) uniformly adds (2^{−δ k/2}(1+o(1))). For fixed nonnegative l,j,
```
 k−K = h_m−K + 2 m l + O(l²+l+j),
 2^(−δ(k−K)/2) → 2^(−η(θ+l)).
```
After extracting the common normalization, these window weights are dominated by a constant times q^(l+j), because all future windows have k≥K−O(1) and δ≥0. Thus one can truncate uniformly in both l and j before passing to the limit. Summing the current plateau's final R terms gives the truncated geometric contribution 1−q^R; future plateaus contribute the geometric series with ratio q 2^(−η). The same argument treats a partial current window with its fractional weight, since the tilt is effectively constant there.

The at-most-one integer crossing per large radius jump contributes only the exponentially small critical tail bound, and the added factor at T>X is at most X^(−δ)∼2^(−δ K/2). Hence radius contacts remain negligible under the new normalization. This obtains the full crossover without asserting that such contacts occur infinitely often. The technical source is the pinned [height assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109), not the separately rounded printed constant or a reconstruction of absolute shtuka.
