# The cosine first blank when cutoff and integer rounding compete

This combines the [exact Stieltjes cutoff shift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9f5665d90ee2ecc1e86f63e8361cdb07195576b0/research/artin-stieltjes-finite-frequency-shift-of-blank-threshold.md) with the [integer-quota quadratic for two monomial sites](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6c8211cceeafe4e4a63b885fd5bb352c33c2542d/research/artin-common-mode-critical-blank-transition.md). Sites may vary continuously; the read counts are physical integers. The discrete resonance lattice is not used.

Take two cosine bins and B reads. In the exact continuous Stieltjes interpolation put

    λ=(3+κ/B)/B,     σ_B=γ B/Ω²,

where γ>0 is the cosine moment determinant ratio. For 3≤κ≤8, 0≤σ_B≤3/2, and B large, the leading first-blank switch in κ is

| B mod 3 | first-blank switch |
|---:|---:|
| 0 | 7 − 2σ_B/3 |
| 1 | 5 − 2σ_B/3 |
| 2 | 6 − 3σ_B/2 |

With a fixed positive margin below the displayed curve every optimum has zero blanks; with a fixed positive margin above, every optimum has one. No tie decision is made on the curves. In particular the order of the residue-one and residue-two switches reverses at σ_B=6/5. Simply translating all three monomial thresholds by the continuous shift would miss the reversal.

## Why all physical designs reduce to two positive sites

The common offset is exactly a virtual blank of weight 1/λ in the augmented independent information matrix with regressors g=(1,f). With the virtual blank present, estimability of the moment requires at least two positive sites by the [exact Stieltjes result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b87218bfba8123db55a7242d6f295b3c966f2cdf/research/artin-exact-stieltjes-continuous-saturation-before-limit.md). Remove a zero-response physical read if any: the reduced information matrix still maps the same dual vector to the target, so it retains full rank (one virtual blank and at least two positive sites), and a replacement of nonzero response strictly improves the variance. At any occupied interior positive site, location differentiation kills the scalar f′·v of the dual; the offset term disappears under differentiation. The two exact cosine derivative kernels form a Chebyshev system, so there is at most one interior positive site. Thus any optimum consists of x,1 and possibly physical blanks. This does not assume polynomial regressors.

## Moving center and variance expansion

Let c=Bλ, S=B+1/λ, and write T_ε for the total absolute dual weight of the free unknown-offset design of the [exact shared-mode theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/13d97e9acd716715286d7f9ce557dc6d6b59cbfb/research/artin-exact-stieltjes-common-mode-blank-threshold.md), in the normalized cosine moment coordinates. Put ρ=B mod 3 and write the interior count as k=floor(2B/3)+j. The physical blank count is z. The free optimum has normalized effective fractions, in order (interior, endpoint, blank),

    (1/2, 1/4−γε/16, 1/4+γε/16) + O(ε²),    ε=Ω⁻².

The first coordinate is exactly 1/2: the two endpoint weights have one sign, the interior has the opposite sign, and all three sum to zero. Substituting S=4B/3−κ/9+O(B⁻¹) shows that the effective quota deviations from the free optimum are (a,−a−d,d)+O(B⁻¹), where

    a=j+floor(2ρ/3)−2ρ/3+κ/18,
    d=z−(κ+σ_B)/12.

The full optimum variance is therefore

    T_ε²/S + B⁻³ min_[integer j, integer z≥0]
                        [108 a²+(216/5)(a+2d)²] + O(B⁻⁴).

Here is a direct check of passing the quadratic to the exact model. At fixed x let w_i(x) be the signed augmented interpolation weights and r_i the effective read fractions with total S/B. The exact identity decomposes the scaled variance as (Σ|w_i(x)|)²/(S/B) plus Σ(|w_i(x)|−r_i Σ|w_j(x)|/(S/B))²/r_i. The free extremal x_ε has unique local quadratic growth with curvature bounded away from zero for small ε, since at ε=0 the total absolute weight is 2/[x(1−x)]. Outside a fixed neighborhood, compactness and the strict monomial optimum give a uniform positive gap; divergence near x=0 or 1 is uniform, by the moment-normalized Chebyshev basis and the merging interpolation rows. Rounded physical quotas with bounded deviation (clipping the blank count at zero if necessary) give an O(B⁻³) variance excess. The identity forces x−x_ε=O(B⁻¹) and all effective quota deviations O(1) at the optimum. Put x=x_ε+y/B. As ε=O(B⁻¹), the limiting quadratic in y and quotas is the monomial one, with a uniform O(B⁻⁴) remainder in variance:

    384y² + 54a² + 108(−a−d−2y/3)² + 108(d+2y/3)².

Completing the square in y gives the displayed lattice loss. The exact kernel moment remainder controls the derivatives used in this expansion on the compact site neighborhood. In particular ε changes the center at order one in counts, but it changes the Hessian only by O(B⁻¹).

## The three lines

For fixed z, the quadratic in j has curvature 756/5, and its real minimizer is

    j* = 2ρ/3 − floor(2ρ/3) − κ/126 + σ_B/21 − 4z/7.

Also its unrestricted minimum over real j is (864/7)d². For z≥2 in the stated window d≥29/24, while the z=1 trial rounded to the nearest j has cost at most (864/7)(3/4)²+189/5. This excludes every z≥2 uniformly. For z=0 and 1 respectively, the nearest j pairs are (0,−1), (1,0), and (0,0) for ρ=0,1,2, throughout the window. Subtracting the resulting quadratic values gives the three affine crossings in the table with strictly negative slopes. The O(B⁻⁴) remainder affects only shrinking neighborhoods of the crossings. This is a competition between the finite physical cutoff and quota rounding; it does not account for rounding the sites themselves to the resonance grid.
