# The resonant Artin envelope is a Stieltjes transform, and R samples recover its R bins

Use the marked uniform envelope F(x)=c_r u/(u+x) on [rh,(r+1)h], r=0,...,R−1, and zero after Rh, as in the [group-phase assembly](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce746c955219699c4d58f5ddfd3dfb1f17be19dd/research/artin-uniform-bin-group-average-and-global-phase-gain.md). Euler's [resonant real/sine split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e68c39f21abe90f52793884b68418b2cb2001ee/research/artin-uniform-bin-resonant-real-phase-quadratic-gain.md) arises from a common positive Stieltjes measure. There is also an exact finite inverse: **any R distinct positive grid resonances recover all R coefficients, even reading only the sine or only the cosine.** No approximation in the frequency is used. This concerns exact scalar Fourier samples, not a grant of access to them in the arithmetic proof.

## Common positive measure and signed expansion

Write ω positive with ωh∈2πZ and λ=ω². Represent b(x)=u/(u+x)=u∫₀^∞ exp(−(u+x)t)dt. The phase at every bin endpoint is 1, so
```
  H(ω) = ∫ F(x) exp(iωx) dx
       = ∫₀^∞ (t+iω)/(t²+λ) · dν(t),
 dν(t) = u exp(−ut)(1−exp(−ht)) [Σ_(r<R)c_r exp(−rht)] dt.
```
Absolute convergence justifies the exchange. In particular the *same* positive ν supplies C(λ)=Re H(ω) and S(λ)=Im H(ω)/ω. These are Stieltjes transforms with numerators t and 1, respectively. The formulas also define functions C and S of every positive λ, interpolating the resonant samples, and give
```
(-1)^j S^(j)(λ) = j! ∫ (t²+λ)^(-j-1) dν(t)
```
and the corresponding t-weighted identity for C. Hence both are completely monotone, with strict inequalities for a nonzero positive envelope. Expanding 1/(λ+t²) gives the alternating expansion at every order: after M terms for S the remainder has the sign (−1)^M and magnitude at most λ^(-M-1)∫t^(2M)dν. The real side uses the odd moments. The leading cosine and sine charges differ because the former reads one extra power of t from the same measure.

## Exact finite inversion by a sign-definite determinant

For distinct positive resonances ω_j, let λ_j=ω_j² be increasing. Reading only S gives an R-by-R system with columns r=0,...,R−1 and entries
```
A_(j,r) = ∫₀^∞ [1/(λ_j+t²)] (exp(−ht))^r  u exp(−ut)(1−exp(−ht)) dt.
```
Expand det A and symmetrize the R product integrals. Equivalently use the integration identity for a determinant of paired functions: det A is the integral over 0<t₁<...<t_R of
```
det[1/(λ_j+t_l²)]_(j,l) · det[(exp(−ht_l))^r]_(l,r)
```
against the product of positive weights u exp(−ut_l)(1−exp(−ht_l))dt_l. The first determinant is the Cauchy determinant for increasing positive arguments; its explicit product of successive differences is strictly positive. The second is the Vandermonde determinant at strictly decreasing exp(−ht_l), with sign (−1)^(R(R−1)/2). The integrand has this strict sign on the whole ordered chamber, hence det A≠0. Replacing the weight by t times itself proves the identical inversion from C alone. Distinctness and positivity of the frequencies are the only choices required, apart from resonance.

R real scalar observations are necessary in general, since fewer linear reads have a nonzero kernel even on the open cone c₀>...>c_(R−1)>0. This lower bound and the reconstruction concern exact data and a known grid; this argument gives no noise condition number promise. It also does not license a new normalizer or extra observations in Lean.

Atlas transfers: [two-axis Mondrian forests](https://github.com/eliottcassidy2000/math/commit/f87f25f0793063659dfacd23d5cc5ba448048069) separate identifiability from raw sample count, the [marked pencil](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (A09) keeps which coordinate each observation reads, and [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (B04) separates injectivity from a robust inverse. The two phases look asymmetric in x, but in the common Stieltjes coordinate they are merely adjacent weights, and positivity is what makes finitely many marked reads complete.

## Both phases together need exactly ceil(R/2) frequencies

With m distinct positive resonances λ_j and both real reads at each, the kernel functions are 1/(λ_j+t²) and t/(λ_j+t²). Multiply them all by the common positive denominator P(t)=∏(λ_j+t²). The even kernels span the even polynomials of degree at most 2m−2: independence follows by evaluating the associated polynomials in t² at the distinct −λ_j. The odd kernels are t times that basis. Thus all polynomials of degree less than 2m divided by P(t) are linear combinations of the measured kernels.

For 2m≥R, take the first R monomials divided by P(t). Their R-by-R evaluation determinant on the ordered chamber is a positive Vandermonde divided by ∏P(t_l). The bin-side determinant is the same reversed Vandermonde as before; the paired determinant is nonzero. This proves that **any ceil(R/2) distinct positive resonances suffice when both phases are retained**. Fewer frequencies have fewer than R real linear reads, so cannot suffice even on the strictly decreasing positive coefficient cone. The joint count is sharp even though either marginal phase separately needs R frequencies.
