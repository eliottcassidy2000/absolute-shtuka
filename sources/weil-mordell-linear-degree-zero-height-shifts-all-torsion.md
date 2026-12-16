# Halving the linear torsion budget for zero-height Mordell shifts

At the [Mordell norm interface](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md), fix the constant c to handle t=0. Let R count forbidden (branch, shift-value) records at ±1, V those at the other roots of unity, and U those at nonzero nontorsion values. Then an avoiding polynomial with every nonconstant coefficient **0 or 1** exists in degree at most
    
    2R + 24V + 4U + 2.

No common order multiple is needed. The [independent linear construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80a81855df5cc47df42b95e935bde8e3acd01395/sources/mordell-zero-height-linear-degree-all-torsion.md) gave the same packed binary selector with a torsion cost 48V. The saving below is to group powers up to sign before applying cyclotomic independence.

## A uniform cyclotomic atom bound of 3/m

For a nonreal root of unity z of order q, set d=φ(q) and define the signed period p=q if q is odd, q/2 if q is even. Then z^(i+p) is z^i or −z^i. Moreover d≤p: for even q this follows from φ(q)≤q/2. The first d powers are independent over Q. In a fair bit sum of m consecutive powers of z, complement any free coin whose weight is the negative of its residue representative mod p; this changes the sum only by a fixed translation and keeps fair independence.

If m<p, conditioning on all but the first min(m,d) coins bounds the probability of any atom by 2^(−min(m,d)). If m≥p, put r=floor(m/p). Leave unconditioned exactly r coins in each of the first d residue classes mod p. By independence of the d powers, hitting a prescribed value fixes each of d binomial counts, so the probability is at most c_r^d, where c_r is the largest Binomial(r,1/2) atom. Use c_r≤min(1/2,1/√(r+1)) for r≥1. Hence:
    
    m<p:       m·prob ≤ max(1,p·2^(−d));
    m≥p,d=2:   m·prob ≤ p;
    m≥p,d≥4:   m·prob ≤ p min((r+1)2^(−d),(r+1)^(1−d/2)) ≤ 4p·2^(−d).

The last maximum is at the crossover r+1=4. For d=2 the possible signed periods are 2 or 3. For d=4 they are at most 6 (q=5,8,10,12). For d≥6, p≤d²: the prime-power ratios in q/φ(q)² are ≤1 for odd primes, and the ratio at 2 is at most 2, canceled by passing to q/2. Then 4p·2^(−d)≤4d²·2^(−d)≤9/4. This proves the **3/m** bound, uniform in q. The small-degree cases can be checked through q≤2d². The argument only needs independence of the finite integer bit sums over Q, even when the branch or forbidden record lies in a larger field.

## Insert the bound into the packed binary shift

Use the two-track layout from the parallel construction above. Set m=6V and L=2U+1, and H=2R+2. First choose j∈{0,…,R} and use the even prefix t²+t⁴+⋯+t^(2j). In each block H+4i,…,H+4i+3, for 0≤i<m, choose one of the two even exponents and one of the two odd exponents using independent fair coins. Finally choose one monomial at exponent H+4m+2k, uniformly for 0≤k<L. These supports are disjoint. At +1 and −1 the block and last monomial are fixed, so each forbidden real torsion record excludes at most one prefix index j; pick that index before any random choices.

At a nontorsion b, conditioning on the middle choices gives L distinct last-monomial values. At a nonreal torsion b, conditioning on the last monomial reduces evaluation, up to a fixed translation and nonzero scalar, to
    
    Σ_i (ε_i+b η_i)(b^4)^i.
    
If b^4 is nonreal, condition on the η-track and apply 3/m to the other track. If b^4=±1, the two real directions 1 and b are independent; complement coins with negative signs when necessary and bound the two binomial counts by 1/(m+1). The union bound is therefore at most 3V/m+U/L<1, with an absent term interpreted as zero. The maximum exponent is 2R+4m+2L as stated. Finite search can find a passing candidate; the theorem does not claim polynomial running time.

## Mix with optimized independent blocks

The same atom bound drops directly into the [independent-block allocation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df82dbcc7688a651cb0306411f556b1874ce55fb/sources/mordell-zero-height-linear-degree-all-torsion-cyclotomic-rank.md). Use a binary random block of length m, a variable-length even prefix with B+1 choices, and a monomial with L choices, on disjoint exponent ranges. Conditioning outside the relevant block gives the respective expected charges 3V/m, R/(B+1), U/L. Put S=√U+√(3V)+√(2R). For each nonzero count, choose the corresponding L,m,B+1 to be the least integer strictly above S√U, S√(3V), S√(R/2), respectively. The expectation is strictly below one and degree at most S²+6. The same calculation divides the main term by A+1 if a valid nonnegative weighted sum of these event indicators bounds the **integer** denominator loss and loss ≤A is enough; take the thresholds divided by A+1. Higher jets still require valid weights, not merely a check of values. The packed selector and this allocation are complementary; use the cheaper for the record counts.

## Sharper uniform atom: 3/(2m)

For signed period p=2 (order 4) the two free binomial counts suffice. For p=3 (orders 3 and 6), retain all three counts. Up to coin complementation their directions are the three cube roots; prescribing the sum fixes two differences between the three counts. Writing their binomial masses as f_i, the probability is therefore a sum of shifted products of the three f_i. By Hölder it is at most the geometric mean of the three values Σ_x f_i(x)^3. A Binomial(n,1/2) mass f has Σ f^3≤c_nΣ f²=c_n c_(2n). The uniform bound c_n≤1/√(1+3n/2) follows for even n=2k by induction: the squares of successive middle-binomial probabilities have ratio ((2k+1)/(2k+2))², and multiplying by (3k+4)/(3k+1) gives a ratio ≤1. For odd n use c_(2k+1)=c_(2k+2).

For signed period 2 and n=floor(m/2), this gives m·prob≤(2n+1)/(1+3n/2)≤4/3. For signed period 3 and n=floor(m/3), the Hölder bound gives m·prob≤(3n+2)/√((1+3n/2)(1+3n))≤3/2 for n≥3. For m=1,…,8 the respective maximum hostile counts before division by 2^m are 1,1,2,3,5,10,16,28; multiply successively by (1+X), (1+Y), (1+X⁻¹Y⁻¹), repeating in order. For d=4 the earlier bound 4p·2^(−d)≤3/2 already suffices. For d=6 the possible q=7,9,14,18 give p≤9 (check q≤72); for d≥8 the estimate 4d²·2^(−d)≤1 suffices. Thus the collision bound is 3/(2m) uniformly.

Substitute this in the independent-block degree allocation to obtain **(√U+√(3V/2)+√(2R))²+6**, with the same weighted allowed-loss modification. This is the sharper general-count bound. For the packed selector the same constant also gives degree 2R+12V+4U+2 (using m=3V), matching the independently sharper [two-track proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a6104da427c131828a5325f267343f004cc9440/sources/mordell-zero-height-torsion-two-track-twelve.md); the present refinement additionally bounds the ordinary consecutive binary block, without the two-track constraint.

## Source boundary

The [pinned WeightedCurveData height interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L56) permits a homogeneous shift of degree a−1 and charges the sum of coefficient heights. Existing a=28δ⁹ and at most 2δ⁴ nonzero records leave enough room for the selector for δ≥2; a degree-one cover has no finite ramification to repair. A regular shift preserves finite ramified poles and avoids the unramified cancellations, so it preserves the full denominator. Only the constant c can carry height. This is a local arithmetic refinement, not a Lean rebuild, a global shtuka construction, or a new final Mordell bound.
