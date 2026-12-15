# The entire donor-linear Roth torsion has a two-axis clearance staircase

This extends the [lowest-weight marked lane](https://github.com/eliottcassidy2000/math/blob/20ce449d0584d2cb4510f373303ece2f54abdeb9/research/roth_binomial_lowest_weight_vertical_lane_named_clearance.md) on the [first higher binomial graph](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116). Donors themselves stay variables, and we take the graded part of donor degree one. In particular this is **not** the d×d Smith matrix after putting the donors in the coefficient field.

Let k have characteristic p>d, F=x^d−y^d, S=k[x,y]/(F), m=p(d−1), κ=p mod d and ℓ=d−κ. In q=donor degree one, use G=d(x^m u−y^m v). Here u,v denote the two higher donors. Define r_b=(b+κ) mod d, e_b=max(b,r_b), and H_b=x^b y^(e_b−b)u−x^r_b y^(e_b−r_b)v as in the named-lane construction.

## All donor-linear torsion, with coefficients over k[y]

The y-saturation of S·G in S u⊕S v is freely generated over k[y] by the d elements H_b. Indeed after passing to a splitting field and writing x=ρy, the branch-divisibility condition in homogeneous head degree E forces donor coefficients of the form A(ρ)(u−ρ^κ v). In the x^b basis of S, E restricts Fourier indices to 0≤b≤min(E,d−1). Both coefficient supports fit iff each occupied b has b,r_b≤E. Thus the degree-E piece is exactly the span of y^(E−e_b)H_b for e_b≤E. This works in every head degree, including E≥d, by first reducing powers of x with x^d=y^d, and the displayed basis descends to k.

On branch ρ, x^j G=d y^(m+j)ρ^(j−κ)(u−ρ^κ v), for 0≤j<d. Hence the relations in the saturated basis are diagonal, with lengths
```
n_b = m+r_b−e_b =
    m,     0≤b<ℓ,
    m−ℓ,   ℓ≤b<d.
```
The donor-linear y-torsion is ⊕_b k[y]/(y^n_b) in the named generators H_b (shifted by head degree e_b, plus one donor). This prices the entire homogeneous strip rather than the cheapest lane alone. It does not conflict with the earlier [generic-donor Smith calculation](https://github.com/eliottcassidy2000/math/blob/2177a2341c506a41b99de8dccb944a18f0fffe26/research/roth_binomial_first_witt_graph_exact_smith_matching.md): there the coefficient field contains u,v and the torsion problem has forgotten the donor grading.

## Uniform annihilator and the actual split of axis spending

Multiplication by x carries H_b to y^(1+e_b−e_(b+1 mod d)) H_(b+1 mod d). Therefore x^s y^t kills the entire donor-linear torsion iff
```
s+t ≥ m + max_b (r_(b+s mod d)−e_b).
```
If i=s mod d this maximum is exactly i−ℓ·[i≥ℓ]. In the unwrapped family b<ℓ, the difference is i when r_b+i<d and i−d otherwise; the first case exists iff i<ℓ. The wrapped family always achieves i−ℓ at r_b=0 and cannot exceed it. Hence the uniform clearing condition is
```
t ≥ max(0, m−d floor(s/d)−ℓ·[s mod d≥ℓ]).
```
The smallest total axis degree is m, but at that total only s≡0 or ℓ mod d clears every lane. At d=5,p=11, m=44 and ℓ=4: y^44, x^44 and x^4y^40 clear the full donor-linear strip, but xy^43 does not. This is stronger than pricing the sum of the axis exponents.

If the source insists on lower bounds s≥s₀ and t≥t₀, the exact cheapest admissible total is a **d-residue** check. For each i, take the smallest s=i+d n≥s₀. Its cost is max(s+t₀,m+i−ℓ·[i≥ℓ]); making s larger in that same residue never helps. For an individual marked lane replace the second term by m+r_(b+i mod d)−e_b. These formulas can be fed actual row thresholds as soon as their membership conditions are identified. A capped degree inequality alone does not certify those conditions. Independently checked 85,140 cyclic index maxima across d<45 and three periods of s.

The [weighted elimination staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) concerns which generators remain available, not whether a named product is in the powered output ideal. The [Newton demand repair](./newton-row-profile-least-repair-and-frozen-marks-20261215.md) gives a related way to price two fixed restrictions; the axis here acts as a permutation and a y-depth debit rather than a generic norm read. Neither the [absolute-shtuka target](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) nor the released Roth nonvanishing condition follows from this strip computation.
