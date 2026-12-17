# The blank turns on earlier at finite Stieltjes frequency

The [exact continuous Stieltjes blank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/13d97e9acd716715286d7f9ce557dc6d6b59cbfb/research/artin-exact-stieltjes-common-mode-blank-threshold.md) gives the critical parameter c*=Bλ=(1−π₀)/π₀, where π₀ is the blank mass of the free unknown-offset design. The following gives its first correction away from the polynomial limit. The layout is fixed and Ω is the physical frequency cutoff.

Use n bins, ε=Ω⁻², a=1 for cosine or a=1/2 for raw sine, and the corresponding measures μ_r of the [exact Stieltjes design theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b87218bfba8123db55a7242d6f295b3c966f2cdf/research/artin-exact-stieltjes-continuous-saturation-before-limit.md). Let M be the n-by-n moment matrix with rows m_j=(∫t^(2j)dμ_r)_r for j=0,…,n−1, and put

    γ = m_n M^(-1) e_(n−1).

This is positive: it is the determinant ratio obtained by replacing the last row by m_n, and the generalized Vandermonde moment determinants have the same strict sign. Geometric expansion in the normalized moment basis gives regressors x^a times x^j+O(ε²) for j<n−1, and x^a times x^(n−1)−εγ x^n+O(ε²) for the last coordinate. The estimates hold in any fixed finite differentiability norm for the normalized kernels by the moment remainder integral. Write β=−γ below.

## All cosine degrees

For every fixed n≥1,

    c*(Ω) = 2n−1 − (n−1)γ/Ω² + O(Ω⁻⁴).

For n=1 the threshold is exactly 1. For n≥2 the coefficient is strictly negative. The free unknown-offset support also shifts: if x_i are the shifted Chebyshev extrema in [0,1], the new sites are

    x_i(ε)=x_i − εγ x_i(1−x_i)/n + O(ε²).

To see this, normalize the dual extremal function to h₀(x)=T_n(2x−1), with leading coefficient L_n. The perturbed dual has the same alternating values ±1 at its perturbed sites, and derivative zero at the interior sites. Its first variation r(x) vanishes at every old extremum (the site derivative term vanishes in the interior, and endpoints are fixed). Its only possible degree n+1 term is β L_n x^(n+1), so

    r(x)=β L_n ∏(x−x_i)= (β/n) x(x−1) h₀′(x).

Implicit differentiation of the interior derivative equations yields x_i′(0)=β x_i(1−x_i)/n. The equations giving the alternating values and the interior derivative conditions are nondegenerate: the linearized value equations first determine the coefficient variations by Vandermonde inversion, then each site variation is fixed by its nonzero second derivative. One-sided smoothness in ε suffices (the kernel remainder gives the needed derivatives up to the boundary). This local solution is indeed optimal: the exact derivative zero bound excludes all additional extrema, so it is bounded in magnitude by one. Its extremal signs match the interpolation-weight signs by continuity from ε=0, giving equality in the total-variation dual.

At these sites, estimating the last normalized coefficient has weights given to first order by the ordinary barycentric leading-coefficient weights, divided by a common factor 1+εβ Σx_i. Indeed polynomial interpolation of x^(n+1) through n+1 sites has coefficient Σx_i at degree n, by reduction modulo the monic node polynomial. The shared factor cancels out of the absolute proportions. For the barycentric absolute weights the log derivative from moving the sites is

    −Σ_(j≠i) (x_i′−x_j′)/(x_i−x_j) = (β(n−1)/n)(x_i−1/2),

using Σx_i=(n+1)/2. Its weighted average is zero by reflection of the old bank. Since π₀(0)=1/(2n), differentiation of c*=1/π₀−1 gives c*′(0)=(n−1)β.

## Two bins, including raw sine

For n=2 and either exponent a, put x₀=a/(a+1) and q=x₀^a. Then

    c*(Ω) = (1+q)/(1−q) − [2a q γ / ((a+1)²(1−q)²)] / Ω² + O(Ω⁻⁴).

Indeed the two positive sites are an interior x and 1. With normalized positive regressors F₀,F₁, the interior extremum maximizes F₀(x)F₁(1)/F₀(1)−F₁(x), which to first order is x^a(1−x)[1+εβ(1+x)]. Its unique maximizing site starts at x₀ and moves by εβ a/(a+1)³. The ratio F₀(x)/F₀(1) is q+εβ a q/(a+1)², because F₀ itself has no first-order term. The offset and zeroth-moment equations give π₀=(1−F₀(x)/F₀(1))/2, proving the formula. For raw sine the limiting threshold is 2+√3, and the multiplying factor of γ/Ω² is (6+4√3)/9. This is distinct from the limiting cosine threshold 3.

For a concrete check, take u=h=1 and two bins. If b=1 for cosine or b=0 for sine then the moments are (2j+b)![(1+r)^(-2j-b-1)−(2+r)^(-2j-b-1)], r=0,1. The determinant ratio gives γ=245/9 for cosine and 575/33 for sine.

The expansion concerns the *continuous* blank threshold at finite Ω. In terms of λ the first correction is on scale 1/(BΩ²), so it competes with the known integer B⁻² quota correction when Ω² is comparable to B. The combined discrete/integer switch, especially with a frequency lattice, is not claimed here.
