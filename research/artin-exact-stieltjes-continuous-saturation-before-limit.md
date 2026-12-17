# Exact saturation for the Artin Stieltjes interpolants

The [replicated-design saturation theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9003cf079ca576ff946319ce427820b52b453a6f/research/artin-replicated-optimal-design-exact-saturation-all-budgets.md) is for the limiting scalar polynomial experiment. The [exact Stieltjes dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d38dec2487d605f1d1b325507ca27abb7b5e3bf/research/artin-uniform-bin-resonant-stieltjes-exact-grid-recovery.md) gives an exact continuous interpolation of the grid-resonant reads. For independent equal-variance reads and the highest marked moment as target, saturation holds in that exact interpolation as well:

- **Cosine:** every optimum at every positive frequency cutoff has exactly R occupied sites, including the cutoff, for every B≥R.
- **Sine:** the same holds for all sufficiently large cutoffs, simultaneously for every B≥R. For R=1 the cutoff endpoint assertion fails at small cutoffs.

This optimizes the continuous Stieltjes interpolation. It does not assert exact saturation with the physical frequency constrained to the discrete resonance grid, or with arbitrary nonresonant Fourier observations. It is not a Lean assembly result.

## Exact model and estimability

Use x=(Ω/ω)² in [0,1], ε=Ω⁻², and a=1 for cosine or 1/2 for raw sine. After dropping a scale common to all sites, the r-th regressor for r=0,…,R−1 is

    f_r(x)=x^a K_r(εx),   K_r(z)=∫ (1+z t²)^(-1) dμ_r(t),
    dμ_r(t)=t^b exp(−rht) u exp(−ut)(1−exp(−ht)) dt,

with b=1 for cosine and 0 for raw sine. The target is the last member of the ordered moment basis: the linear functional with coefficients m_(R−1,r)=∫ t^(2R−2)dμ_r(t). All nonnegative moments are finite. Allowing negative coefficient perturbations in the observation model is legitimate even locally on the interior of the strictly decreasing positive coefficient cone.

R distinct positive sites give full rank by the Stieltjes determinant of the cited source. The target is not in the row span of fewer sites, at any cutoff. It suffices to add distinct positive sites to make R−1 rows and prove that those rows plus the target are independent. With z=t², clear the positive common denominator D(z)=∏(1+εx_i z) of those R−1 kernel functions. Their numerators span all degrees 0 through R−2, by evaluation at the distinct poles; the target numerator is z^(R−1)D(z), a positive linear combination of powers with exponents ≥R−1. On any strictly ordered positive t's the corresponding evaluation determinant has one strict sign: for each of those powers use the generalized Vandermonde determinant for increasing nonnegative integer powers (equivalently their positive leading Wronskians). The bin-side determinant in exp(−ht) likewise has one strict sign. The paired integral determinant therefore is nonzero. The case R=1 just says the moment is nonzero.

In either phase an optimum exists by lower semicontinuity of the extended variance, as in the cited saturation theorem. Write M for its information matrix and v=M⁻¹ times the target. Any zero-response physical read f(x)ᵀv=0 can be removed without changing the variance: the reduced information matrix still maps v to the target, so it retains full rank by the preceding estimability result. Replacing that read by one of nonzero response strictly improves the variance. In particular x=0 is never used. At every occupied interior site, differentiation of one physical read gives f′(x)ᵀv=0 because its response is nonzero. It therefore suffices to show a nontrivial linear combination of the R derivative kernels cannot have R distinct interior zeros.

## Cosine: derivative kernels are strictly sign-regular at every cutoff

For cosine, d[x/(1+εxt²)]/dx=(1+εxt²)⁻². The determinant of these kernels evaluated at increasing positive x_i and increasing t_j has a fixed strict sign. Indeed, remove positive row factors and write it as the squared Cauchy kernel (y_i+z_j)⁻², with y_i=1/(εx_i) strictly decreasing and z_j=t_j² strictly increasing. For increasing y and z the determinant is strictly positive: represent (y+z)⁻² by ∫₀∞ s exp(−ys)exp(−zs) ds, and use the strict equal signs of the two exponential Vandermonde determinants on ordered s. Reversing the y rows only supplies a fixed sign. Pair this derivative-kernel determinant with the exp(−rht) bin determinant under the positive integral as before. The R-by-R determinant of f′_r(x_i) is nonzero for every R distinct positive sites. Thus R interior occupied sites are impossible. Estimability forces R occupied sites altogether, including x=1.

## Sine: uniform control through nodes approaching zero or colliding

Form the invertible R-by-R moment matrix with rows m_j for j=0,…,R−1. Its invertibility follows by pairing the ordinary Vandermonde in t² with the bin determinant. Let b_j denote its inverse columns. Define normalized functions

    Q_j(x)= (−ε)^(-j) Σ_r (b_j)_r K_r(εx).

Then Q_j(x)=x^j+O(ε^(R−j)) in C^R([0,1]). To justify the derivative estimate even at x=0, use the finite geometric expansion through degree R−1 with exact remainder (−εx t²)^R/(1+εxt²). Up to R derivatives of its integral are bounded by ε^R times a constant from finitely many moments, for 0≤ε≤1. Multiplication by ε^(-j) gives the stated rate. The Q_j are an invertible change of the kernel basis at each fixed ε>0.

After removing the positive common factor x^(a−1), the corresponding derivative functions are aQ_j+xQ′_j. They converge in C^(R−1) to (a+j)x^j. Each leading Wronskian of this limit, in increasing j, is a strictly positive constant. The Wronskians therefore remain strictly positive uniformly on the closed interval for small ε. The standard Wronskian criterion follows here by repeated Rolle: divide by the first nonvanishing function and differentiate; leading Wronskians of the reduced list are the former leading Wronskians divided by positive powers of the first function. Induction then bounds the number of distinct zeros by R−1. This excludes R distinct interior occupied sites at a threshold depending only on the bin layout and cutoff, not on B or the spacing of sites. Estimability again forces exactly R sites including x=1.

The sine high-cutoff restriction cannot simply be dropped. For one bin the positive raw interpolant ω∫ (ω²+t²)⁻¹ dμ₀(t) tends to zero as ω↓0 and as ω→∞. At zero use dμ₀=O(t)dt near zero: the integral is O(1+|log ω|), so multiplying by ω makes it vanish. Hence for sufficiently small cutoff the best single site is strictly above the cutoff (at an interior maximum). This is already an endpoint failure before integer quotas become relevant.
