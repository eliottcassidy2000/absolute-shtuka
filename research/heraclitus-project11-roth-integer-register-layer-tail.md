# How often integer Roth parameters enter the register-jump layer

This counts *actual integer T* near each jump. It extends [Euclid's pointwise boundary law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b340b1b7f0ca1d0736c412202fffb975ea39a9ce/research/euclid-project11-roth-register-jump-boundary-law.md), not the question of whether the much thinner crossing layer is hit infinitely often.

Fix degree d≥3. Use α=12/11, g(u)=2 ln(1+u/2)−ln(1+u), X(t)=ln(d)/g(1/(αt)) for **real** t>0. For each large register jump at dimension J, let τ_J be the unique root X(τ_J)=J−1, L_J=log₂(J−1), and v₀=6α ln(2)/728. Let v(T) be m*/(T(log₂ X(T))²) for any minimizer of the explicit unrounded multiplier. Choose a fixed small ε₀>0 so [J(1−ε₀),J] contains no other jumps for all large J. This is possible: the radius thresholds are ceil(2^(j²−1)/1260), separated from the dyadic grid by a fixed nonintegral log offset.

For each fixed B>v₀, among the integer T with J(1−ε₀)≤X(T)<J−1,
```
#{T : v(T)>B} ~ (α/B) τ_J/L_J².
```
Thus, within the explicit strip 0<(J−1−X(T))/X(T)<2α/(v₀ L_J²), the limiting fraction with v(T)>B is v₀/B. This is a conditional tail across integer sample points in the strip, not a claim about whether the ultra-close jump is crossed or about moments of the untruncated optimizer.

**Proof.** Analytic expansion gives X(t)=4α²(log d)t²(1+O_d(1/t)) and X'(t)/X(t)=2/t+O_d(t^−2), by differentiating the exact g. For fixed 0≤a<b, the strip a<((J−1)/X(t)−1)L_J²<b has endpoints τ_J−(b/2+o(1))τ_J/L_J² and τ_J−(a/2+o(1))τ_J/L_J². Its number of integers is asymptotic to (b−a)τ_J/(2L_J²), because τ_J/L_J² tends to infinity. The ceiling and endpoint equality change such a count by at most O(1).

Write λ=((J−1)/X(T)−1)L_J². On each compact λ-interval in (0,∞), the pointwise boundary law gives v(T)=max(v₀,2α/λ)+o(1) uniformly by subsequence compactness. For λ tending to infinity, v→v₀: if the relative gap tends to zero this is the far side of that boundary law, and if it has positive liminf the fixed-register optimizer applies. The case λ→0 need not be decided: for any δ>0 it lies in a strip of at most (δ/2+o(1))τ_J/L_J² integers. Squeeze the count between strips with λ just below and above 2α/B, throw away λ≤δ, and let both margins and δ tend to zero. The denominator of the conditional tail follows from the same integer strip count with a=0 and b=2α/v₀.

**Source ledger.** [Original M21204:33–38](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38) gives the exact comparison generating X; [M00090:25–73,98–109](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109) supplies the two registers for the actual height. [Reading edition: explicitGrowth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/T/TowerBoundAssembly.lean#L8-L11) was checked on main. The result applies to the explicit source expression, not its coarse printed upper bound. It is an analytic extension, not a modified Lean build or the unpublished absolute-shtuka definition.
