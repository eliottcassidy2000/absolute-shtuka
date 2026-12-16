# Linear-degree binary shifts even at small torsion

The quadratic torsion block in the [torsion/nontorsion split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d99da2c5575688f444e186a60a761d56eb36140f/sources/mordell-torsion-split-monomial-and-binary-shifts.md) can be removed **without a common multiple of torsion orders** and without using coefficients other than zero and one away from the constant. Let U count forbidden pairs (b,r) at nontorsion b≠0, V at nonreal roots of unity, and W at b=±1. Fix the constant c to handle b=0. Then an avoiding polynomial exists with

    degree ≤ 4U + 48V + 2W + 2.

This treats even the small torsion omitted in the [short-prefix result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f2c584d4b2b6d94f4481b24d0a9f08fefd65558/research/mordell-zero-height-linear-shift-and-torsion-split.md). It is an existence bound on degree, not a claim of linear running time for finding a choice. A finite search over the displayed family gives a deterministic construction.

## Cyclotomic anti-concentration

If z is a nonreal root of unity of order d and ε_i are m independent fair bits, then

    sup_x Pr[Σ_{i=0}^{m−1} ε_i z^i=x] ≤ 6/m   (m≥1).

Write r=φ(d). The first min(r,m) powers are linearly independent over Q by the degree of the cyclotomic polynomial. Conditioning on all later coefficients gives the bound 2^(−min(r,m)). In a second bound, leave free precisely those bits whose index is congruent to 0,…,r−1 modulo d. Each residue class contributes an independent binomial count multiplying one basis power. Prescribing the sum determines all these counts once every other bit is fixed. There are at least floor(m/d) bits per class, so the probability is at most (floor(m/d)+1)^(−r/2) ≤ (d/m)^(r/2). Here the largest atom for n fair bits is at most (n+1)^(−1/2), by the central binomial coefficient bound.

For completeness the constants are uniform. When m<r use 2^−m. For r=2, the order is at most 6 and the second bound suffices. For r=4 the order is at most 12; use the second bound at m≥24, the first otherwise. For r=6,8,10 the largest orders are 18,30,22. At m≥d² use the second bound, and at m<d² use d²·2^−r≤6 to bound m times the probability. Finally d≤2r², since φ(p^k)²/p^k≥1 at each prime power except (p,k)=(2,1), where it equals 1/2. For r≥12 one has 2^(r−2)≥2r² (the inequality holds at 12 and propagates as r increases). If m≤2^r the first bound suffices; otherwise m^(1−2/r)≥2^(r−2)≥d, and the second bound is at most 1/m. The small-order list can be checked by totients through 200, since d≤2r².

## Make the real torsion tests deterministic

Take m=12V and L=2U+1. Reserve three disjoint exponent blocks. Put H=2W+2, an even integer.

1. In the first block use t²+t⁴+⋯+t^(2j) for one j in 0,…,W.
2. For each i=0,…,m−1, in the block beginning at H+4i choose exactly one of exponents H+4i and H+4i+2, and exactly one of H+4i+1 and H+4i+3. Make all two-way choices independently and uniformly.
3. Choose one monomial of exponent H+4m+2k, uniformly for 0≤k<L.

Add these three polynomials to c. At 1 the second block is always 2m, and at −1 it is always zero. The last monomial is always one at both. Consequently each forbidden test at ±1 excludes at most one j. Fix an admissible j now, before making any other choices. All nonconstant coefficients are 0 or 1, with fixed constant c, and the highest exponent is at most 2W+4m+2L.

At a nontorsion b, fix the entire middle block. The last monomial has L different images at b (b² is also nontorsion), so one test is hit with probability at most 1/L. At a nonreal root of unity b, fix the last monomial. After subtracting a fixed value and dividing by a nonzero factor b^H(1−b²), the random contribution is, up to a uniform sign convention,

    Σ_{i=0}^{m−1} (ε_i+bη_i)(b⁴)^i.

If b⁴ is nonreal, condition on the η-track and use cyclotomic anti-concentration on the ε-track. If b⁴=±1, the two tracks lie along the independent real directions 1 and b. Complement the coins on negative signs if needed; the two independent binomial counts give concentration at most 1/(m+1). Thus every nonreal torsion test is hit with probability at most 6/m. When V=0 the torsion term is absent. The union bound is at most

    U/(2U+1) + 6V/(12V) < 1,

where the second term is read as zero for V=0. At least one simultaneous choice therefore avoids every test, including the small roots of unity and the exceptional real roots.

## Source interface and limit

The [existing polynomial-shift comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md) identifies the allowed homogeneous degree a−1 and the sum of coefficient heights. The bound fits that interface: where the source uses a=28δ⁹ and at most 2δ⁴ relevant nonzero pairs, the degree is at most 96δ⁴+2<a for δ≥2. The degree-one cover has no finite ramification to repair. Homogenize with zero padding and charge only h(c). The shift is regular at finite places, and our selection avoids the unramified cancellations; it preserves the full finite norm denominator under the same algebraic calculation. This does not rebuild the theorem that currently uses a constant shift in Lean, change the absorbed final global height bound, or supply an absolute-shtuka descent.
