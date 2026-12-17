# Chebyshev quota retuning has an exact discrete cosine spectrum

In the [all-degree moving-site quota metric](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b4bdb354732f2c09d0964a19b9ad1d2efc4710a/research/artin-common-offset-all-degree-site-retuned-quota-quadratic.md), keep n fixed, use shifted Chebyshev extrema, and let e be the effective quota errors. Write t_i=cos(iπ/n), s_i=T_n(t_i)=(-1)^i, and define the marked coefficients
```
d_m = Σ_(i=0)^n e_i s_i T_m(t_i),    0≤m≤n.
```
The leading variance penalty from that paper, divided by C² for C=2^(2n−1), is exactly
```
Q(e)/C² = d₀²+dₙ² + 2 Σ_(m=1)^(n−1) d_m²/(1+(m/n)²).
```
At fixed sites the same sum has each denominator equal to one. Thus retuning attenuates mode m by 1/(1+(m/n)^2), except for the untouched modes 0,n. Since e sums to zero, d_n=0 in the physical quota plane. The greatest possible fractional reduction in the continuous quadratic at fixed n is (n−1)²/(n²+(n−1)²), approached by the high-frequency mode and always below one half. This is a comparison of metrics on real error vectors, not a claim every extremal direction is attained by an integer quota at a particular budget.

## Derivation

Use the paper's matrices P=diag(p_i), D=Da(x*) and H=diag(a_j |T''(x_j*)|) on the interior sites, with p_i=1/n inside and half that at the endpoints. Minimizing the quadratic in displacement u, or completing a square by the Woodbury identity, yields Q/C²=eᵀ[P+D(CH)^−1Dᵀ]^−1 e.

For a test vector y, let Y be the interpolation polynomial whose values at the named sites are s_i y_i. The signed barycentric weights w_i=s_i a_i extract its highest coefficient. If just the site x_j moves and its assigned value is kept fixed, differentiate interpolation: the derivative polynomial is −Y'(x_j) times the j-th cardinal polynomial. Consequently (Dᵀy)_j=−w_j Y'(x_j). Change to t=2x−1; its derivative scaling cancels from Y'^2/|T''|. At interior nodes |T_n''(t_j)|=n²/(1−t_j²), by the Chebyshev differential equation and T_n'(t_j)=0. We get the two forms
```
yᵀ P y = Σ p_i Y(t_i)²,
yᵀ D(CH)^−1Dᵀ y = (1/n³) Σ_(j=1)^(n−1) (1−t_j²) Y'(t_j)².
```
Now expand Y(t)=Σ b_m T_m(t). Cosine orthogonality on the endpoint-half-weight grid diagonalizes the first form as b₀²+bₙ²+Σ_inside b_m²/2. For the second, multiply its derivative by sin(jπ/n): the response is Σ m b_m sin(mjπ/n). Interior discrete sine orthogonality gives Σ_inside m² b_m²/(2n²); the endpoint frequency n vanishes identically there. Both orthogonalities follow by summing the corresponding roots-of-unity series. Inverting the combined diagonal form with the dual coordinates d_m proves the formula and the extremal attenuation bound.

The archive mechanisms are marked interpolation transport, the fixed total quota, and checking the discrete sampling null mode before taking the inverse. This diagonalizes the continuous-site integer-rounding metric. It does not address the discrete resonance grid, numerical finite-budget errors outside the expansion, or the Artin arithmetic normalization.
