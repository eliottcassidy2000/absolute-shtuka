# Linear degree suffices for zero-height Mordell shifts, including all torsion

In the [Mordell norm interface](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md), fix the constant term c to handle branch value zero. Let R count forbidden (branch value, shift value) records at +1 or −1, V those at roots of unity of order at least three, and U those at all other nonzero values. Distinct records can be counted after the [Galois and integrality filtering](https://github.com/eliottcassidy2000/math/blob/6f2c584d4b2b6d94f4481b24d0a9f08fefd65558/research/mordell-zero-height-linear-shift-and-torsion-split.md) or before it.

**Theorem.** One regular shift with all nonconstant coefficients in {−1,0,1} avoids every record in degree at most **2R+84V+2U+3**. No bound on orders of roots of unity or their least common multiple is used. This replaces the quadratic torsion term by a uniform linear term. It is an algebraic refinement of the source norm shift, not a changed Lean theorem or a new final global height estimate.

## A uniform cyclotomic atom bound

If ζ is a primitive root of unity of order q≥3 and ε_j are independent fair bits, any atom of S=Σ_(j=0)^(m−1) ε_j ζ^j has probability at most **6/m**, for m≥1. Write d=φ(q). The first d powers are independent over Q. If m<q, condition on all but the first min(m,d) bits; the remaining evaluations are distinct, giving at most 2^(−min(m,d)). If m<d its product with m is at most 1. Otherwise its product with m is at most q·2^(−d).

If m≥q, put r=floor(m/q). Leave unconditioned exactly r copies of each of the first d residue classes, condition on all other bits, and group the unconditioned bits by residue. Their sums are independent Binomial(r,1/2), and the independence of the d powers fixes every sum when S is prescribed. If c_r is the largest binomial atom, this costs at most c_r^d. As in the elementary middle-binomial bound, c_r≤min(1/2,1/√(r+1)). Thus when d=2 we have m c_r^d≤q≤6; when d≥4,
    
    m c_r^d ≤ q min((r+1)·2^(−d), (r+1)^(1−d/2)) ≤ 4q·2^(−d).
    
The last maximum occurs at the crossover r+1=4. For d=4 the only possibilities q=5,8,10,12 give a bound at most 3. For d≥6 use q≤2d²; indeed q/φ(q)² is the product of p^(2−e)/(p−1)² over prime powers p^e exactly dividing q, where all odd-prime factors are at most one, and the 2 factor is at most two. Consequently 4q·2^(−d)≤8d² 2^(−d)≤4.5. The same estimates cover the case m<q. The short lists for d=2,4 can also be obtained by testing q≤2d². This argument is over Q even when the forbidden values and the curve are defined over a larger field: only differences of finite bit sums require independence over Q.

## Use two strides and keep the real torsion records fixed

Choose k among 0,…,R and start with c+Σ_(j=1)^k t^(2j). At either b=±1 its value is c+k, so one k avoids all real torsion records. Reserve the first 2R exponents.

For V>0 take m=12V. After the reserved prefix put two disjoint random signed blocks of m packets, each kind
    
    ε_j t^(A+s j)(1−t²),   j=0,…,m−1,
    
with stride s=3 in one block and s=4 in the other. The packets have disjoint supports within and between blocks; all these terms vanish at b=±1. At a nonreal root b, at least one of b³,b⁴ is nonreal: if both were real, b=b⁴/b³ would be real. Condition on the other block. The remaining evaluation is a nonzero multiple of the cyclotomic bit sum above, so its hit probability is at most 6/m. If V=0 reserve neither block.

For U>0, reserve a further tail. Select one signed packet t^J(1−t²), with J uniform over L=2U+1 consecutive starts beyond all used exponents. At a nontorsion b it gives L distinct evaluations conditional on the random blocks. It also vanishes at ±1. At any nonreal torsion record we may first condition on this tail choice before applying the block estimate. The total probability of any failure is bounded by 6V/m+U/L<1, omitting absent summands. The exponent bound is 2R+7m+L+2 (and omit L+2 if there is no tail). Every nonconstant coefficient has arithmetic height zero, by disjoint support.

## Scope at the source

For the [pinned WeightedCurveData height interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L56), homogenize within the source degree a−1 when there is enough room. The previously traced source bounds give R+V+U≤2δ⁴ and a=28δ⁹, so the linear selector fits for δ≥2; degree one has no finite ramification to handle. Since the regular finite shift preserves ramified poles and avoids all unramified cancellation records, the denominator argument is unchanged. The constant term can still cost h(c), and no formal rebuild or change in the final Mordell bound is claimed.

The key split is field dimension, not torsion order alone. A real torsion branch retains just one packet direction and is handled separately. A nonreal torsion branch supplies at least two independent directions and often many; grouping repetitions in those directions gives a uniform inverse-linear point mass instead of the square-root bound.
