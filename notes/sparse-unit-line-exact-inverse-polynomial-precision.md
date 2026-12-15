# Exact inverse interpolation precision with sparse named centers

The [same-prime inverse-span calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/be58ddc7464d864701763046a35f6aba74b0b1a9/notes/inverse-probe-smith-on-irregular-marked-affine-lines.md) and the independent [sparse inverse Smith audit](https://github.com/eliottcassidy2000/math/blob/fd7e7d7d2ef49c94aba6f5068c244c37fd443c38/research/absolute_shtuka_sparse_inverse_centers_exact_p_order_smith_20261215.md) identify the integral span of norm-probe coefficients. The same Newton steps also price the shortest **polynomial approximation**, a separate issue in the [mixed-radix inverse calculation](https://github.com/eliottcassidy2000/math/blob/dfd62bd36697995eebb0f8c22fad41f9ccc74eda/research/witt_digit_field_tower_inverse_mixed_radix_degree_20261215.md).

Let O be an unramified p-adic integer ring and u=p^t β with β a unit and t≥1. For nonempty S⊂Z_p, sample the function g(a)=(1+a u)⁻¹ only at the named members of S. Choose a p-ordering of S and let w_j be the valuation of the product of differences at step j, with w₀=0. For j<|S| (all finite j if S is infinite), the optimal worst-case valuation of g−P on S, over P∈O[a] of degree **strictly less** than j, is exactly
```
        t j + w_j .
```
For finite S and degree at most |S|−1, exact equality on S is possible.

**Proof.** The Newton polynomial through the first j centers has coefficients (-u)^k/∏_(i≤k)(1+a_i u) on the unnormalized product basis, so it is integral. Its exact remainder at a is (-u)^j∏_(i<j)(a−a_i) divided by units. The minimum on S is achieved at a_j and equals tj+w_j. For the upper bound on precision, the integral functional on j+1 evaluations that takes the j-th coefficient in the normalized Newton basis exists because the evaluation matrix is integral lower triangular with diagonal 1. It kills polynomials of degree <j but maps g to B_j(-u)^j/∏_(i≤j)(1+a_i u), of exact valuation tj+w_j. Thus any apparent extra digit must fail at one of those marked centers. Exact interpolation of all finite centers uses the same integral Newton coefficients. The case j=0 means P=0.

Consequently for target precision N>0 the least degree is the first j with tj+w_j≥N, or |S|−1 if finite S is exhausted first. For a full line w_j=v_p(j!), but on distinct mod-p branches the w-list merges the branch lists, whereas the slope charge tj still uses the global index j. For example with p=3,t=1 and S=3Z_3∪(1+3Z_3), the w-list begins 0,0,1,1,2,2,4,4. At precision 8 this requires degree 6, as does the full line, but a single residue ball requires degree 4. A coincidence at one cutoff does not identify the full profiles.

This is a read on a supplied marked line with a specified parameter. It does not turn the selected X-layout into a line, nor justify replacing the released formal inverse before the center set is fixed.
