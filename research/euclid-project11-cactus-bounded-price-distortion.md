# Sharp bounded-distortion premiums for cactus precision prices

[Hadamard's cactus rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d95d98998b6d41925775ae78ec55e90b875724f/research/hadamard-project11-cactus-arbitrary-price-coupling.md) allows an unbounded ratio when successive levels can change the cheapest edge without restriction. A bounded change has an exact interpolation.

Suppose each cycle's active suffix has at most d levels, and all edge-digit prices have the form c_{e,j}=w_e r_{e,j} with 1≤r_{e,j}≤D, D≥1 and w_e>0. Then on every cactus the common cost is at most
```
[D − (D−1)/d] × separate cost.
```
This factor is sharp over cacti, including at d=2 on one triangle. If some cycles have shorter active suffixes, use their actual lengths and sum their bounds.

To prove it, fix a cycle with t active levels. Let a_j=min_e c_{e,j}, attained at e_j. That edge has base price w_{e_j}≤a_j, so putting the entire defect on e_j costs at most a_j+D(t−1)a_j. Pick a level with a_j at most their average. Hadamard's exact common-cost rule and separate-cost rule now give the factor [1+D(t−1)]/t. Sum across the cycle blocks; on bridges both costs vanish.

For equality use a cycle with at least max(3,d) edges and a unit total gain, so all d levels are active. Mark a different cheap edge at each level. Give every base edge price 1, its marked digit price 1, and all other digit prices D. The separate cost is d. The cheapest constant-edge repair costs 1+(d−1)D. This is the only sharpness required for the uniform bound. If the quotient has more than d levels, a cycle gain of valuation exactly a−d realizes the same example on the last d levels.

For different proportional level weights, c_{e,j}=λ_j w_e r_{e,j}, the same argument gives a per-cycle factor
```
D − (D−1) (sum_j λ_j^2)/(sum_j λ_j)^2
```
as an upper bound. Indeed if A=sum_j λ_j and b_j=min_e w_e r_{e,j}, assigning e_j costs at most [D A−(D−1)λ_j] b_j. The exact sharper factor is 1/[sum_j λ_j/(D A−(D−1)λ_j)]: multiply the pointwise lower bounds on b_j from the common cost by λ_j and sum. The displayed bound follows by the weighted arithmetic-harmonic mean inequality. For sharpness, assign one edge per level j a base price 1/[D A−(D−1)λ_j], with distortion 1 on its named level and D elsewhere. These base prices have ratio at most D, so each named cheap edge still attains its own level minimum. Each named edge costs exactly 1 as a full repair. Give any additional cycle edges sufficiently large base price. The separate cost is then exactly the denominator of the sharper factor.

This measures bounded price variation in the gain-graph selector model. It does not establish integral descent for the Lean comparison.
