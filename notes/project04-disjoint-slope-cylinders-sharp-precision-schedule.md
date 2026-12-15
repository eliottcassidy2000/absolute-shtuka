# Exact precision schedule for disjoint Project 04 coefficient-read cylinders

In the [rank-two one-residue-line obstruction](https://github.com/eliottcassidy2000/math/blob/50a1002da2e99d7559698bdec9317bf15de5b643/research/project04-rank-two-fixed-bank-unbounded-at-one-residue-line.md), pairwise disjoint cylinders force distinct numerical reads, even though the residue direction is fixed. There is also a sharp **precision** budget. The example there uses quadratic maximum precision; its same cylinders can be forced at linear precision, and the new cost is optimal.

Work over a DVR R, with primitive read (a,b) and affine projective coordinate t=b/a when a is a unit. Prescribe pairwise disjoint cylinders C_i given by t≡t_i mod π^(d_i), with d_i≥1. Set ℓ_ij=v(t_i−t_j)<min(d_i,d_j); this is their common prefix length. Assume the two total coefficient slots are independent already mod π, so a degree cut with exactly one optimal low-degree read is a rank-one truncated high block in the [Smith degree profile](https://github.com/eliottcassidy2000/math/blob/0c2d57832aefdadeabe5cb0a4872fb078615b958/research/project04-smith-degree-banks.md).

For a prescribed order of the cylinders at increasing test precisions, the exact componentwise smallest precisions are
```
k_1=d_1,
k_j=max(d_j, max_(i<j) [k_i+d_j−ℓ_ij]).
```
In particular each depends on the common prefix lengths, not just the number of distinct residue directions.

## Lower bound

Distinct disjoint cylinders cannot occur at equal precision: the high rows are nested as the degree cutoff increases, so the available primitive reads at that precision are nested. Also for increasing precisions k_i<k_j the degree cutoffs must strictly increase. Otherwise the later high block contains the earlier high block and imposes its congruences to at least the earlier precision, forcing containment, which is impossible here.

At test j let v_j be the first Smith exponent of its high block. The second exponent is ≥k_j by the one-low-generator requirement. Therefore over R the high rows have an integral linear combination of the form π^(v_j) times a primitive normal. The primitive kernel at precision k_j is the disk of depth k_j−v_j around that normal's slope. Thus v_j=k_j−d_j≥0; after a unit scaling the normal is b−t'_j a with t'_j≡t_j mod π^(d_j). Since those high rows occur among the older high rows at test i, they vanish on (1,t_i) modulo π^(k_i). Applied to the primitive linear combination, this gives v_j+ℓ_ij≥k_i: using t'_j instead of t_j leaves the common prefix length unchanged. These are precisely the lower inequalities.

## Attainment using the later rows instead of discarding them

Put an independent pair in the constant and linear coefficients. At successive degrees j+1 add the row π^(k_j−d_j)(b−t_j a) and use the cutoff j at precision k_j. The j-th row gives exactly C_j. Every later row is automatically compatible on C_j, since its value there has valuation (k_l−d_l)+ℓ_jl≥k_j. So it is unnecessary to demand that all later rows vanish on **every** input at precision k_j; they only need to vanish on the already allowed cylinder. This proves sharpness.

## Euler's cylinders at the new optimum

For t_j=π^(j−1), d_j=j with j=2,…,L, the optimal increasing-depth schedule is k_j=2j−2: build degree-j rows π^(j−2)(b−π^(j−1)a). The maximum precision **2L−2** is optimal even if the cylinders may be presented in a different order. In any order the first precision costs at least the first depth, and each further precision increase costs at least one plus the positive part of the depth increase, because ℓ_ij=min(i,j)−1 for these labels. The first depth plus its positive increases is at least L, and there are L−2 transitions. Combined with the construction this gives 2L−2. The minimum menu still has L primitive reads, counting the independent residue direction.

This is an exact local comparison-budget result, not a statement about arbitrary polynomial equations defining the same vanishing locus, a Lean rebuild, or a global section estimate.
