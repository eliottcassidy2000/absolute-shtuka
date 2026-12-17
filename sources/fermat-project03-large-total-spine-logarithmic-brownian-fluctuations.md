# The logarithmic shells have Brownian finite-dimensional fluctuations

In the fixed-positive-depth limiting Project03 spine, condition on S>x, put λ=π² and L=log x, and define H_x(b)=Σ_(1≤Y_i≤x^b) Y_i R_i for 0≤b≤1. Then, in finite-dimensional distributions,
```
(λ H_x(b) − b L)/sqrt(L)   ⇒   standard Brownian motion indexed by b.
```
In particular if C=ΣY_i R_i/S is the actual center of mass, then (λ x C−log x)/sqrt(log x) converges to standard normal. Disjoint fixed logarithmic size bands have independent Gaussian fluctuations, with variances equal to their widths in b. This strengthens the [logarithmic shell law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b74323a64e931fa406c482c825a211fd3381cb9b/sources/fermat-project03-large-total-spine-logarithmic-center-of-mass.md) without interchanging the conditioning and the large-depth cutoffs. No process tightness is asserted.

## Uniform insertion comparison

The [first spectral mode](https://github.com/eliottcassidy2000/abstract-structures/blob/27eb91f2aa1a0e4d35644331980e6102169ad2f8/research/project03-large-total-spine-poisson-dirichlet-law.md) gives a mixture of zero, Exp(λ), and Erlang(2,λ); the remaining load W has an exponential moment at some η>2λ. Conditioning on W≤s and using the exact survival of the two nonzero mixture components shows
```
F(s)= e^(−λs)(A s+B) + O(e^(−(λ+δ)s))     (s→∞),
```
where A>0 and δ>0. To extend the tilted integrals in the linear term from W≤s to all W, bound coefficients by C(1+s+W) and use the exponential moment; the W>s probability, including the zero component, is also exponentially smaller. Constants may depend on fixed t>0.

Use the cutoff U=x exp(−L^(1/4)). For every fixed k and all 0≤s≤kU, the insertion multiplier K_x(s)=exp(−λs)F(x−s)/F(x) differs from one by O_k(exp(−L^(1/4))). This follows by substitution in the linear-polynomial tail. Compare any fixed finite list of disjoint log bands, clipped at U, to a Poisson process with intensity exp(λy)μ(dr,dy) on those bands. Expand any mixed raw moment of total order k by partitions of the k labelled factors into physical jumps, then apply the [multivariate Mecke identity](https://stoch.math.kit.edu/img/Last/lastpenrose2017.pdf). In each integral the conditional expression differs from the tilted Poisson expression only by K_x evaluated at the sum of the distinct inserted sizes. The nonnegative individual integrals are O_k((1+L)^k), since each positive power of λyr integrates to O_k(1+L). Thus each raw moment differs by O_k(exp(−L^(1/4))(1+L)^k). The bound is smaller than every inverse power of L and survives the polynomial expansion of the centerings.

## Gaussian moments and the untrimmed center

For each fixed integer j≥1, the tilted intensity integrated against (λyr)^j has density
```
2^(1−j) j!/y + O_j(1/y²),    y≥1.
```
Indeed for mode zero the v coordinate has exponential density as in the earlier note, and λyr=v/2+O(v²/y) with 0≤λyr≤v/2. This follows from Taylor's bound for 1−(1+h)^−1/2 at h=0, valid for all h≥0. The finite-depth truncation error is exponentially small for fixed t>0, and the higher spectral modes have exponentially decaying tilted densities. These integrated powers are the Poisson cumulants on a band. In particular the first and second coefficients both equal one. A clipped band [x^a,x^b] therefore has mean and variance (b−a)L+O(1+L^(1/4)), and cumulants of each fixed higher order O(L). Centering at (b−a)L and scaling by sqrt(L) gives Gaussian moments. Poisson disjointness, the mixed-moment comparison, and Gaussian moment determinacy give the joint band limit.

By the one-insertion bound in the earlier note, the expected conditional contribution from U<Y≤x is O(log(x/U))=O(L^(1/4)); the contributions from Y<1 and Y>x have bounded conditional expectation. Consequently all omitted terms vanish on the sqrt(L) scale in conditional probability. The tail equivalent gives S−x=O_P(1) conditionally, so replacing the unnormalized spatial moment by x times its ratio to S does not affect the limit.

## Three adjacent results that do not imply this one

- [The marked PD Poisson log clock](https://github.com/eliottcassidy2000/abstract-structures/blob/baa63557054f124b19a30b817120a9f0b4f97622/research/project03-marked-spine-log-poisson-clock-and-late-mass.md) counts pieces in the *already formed* limiting profile. Here the threshold still controls the process, and the summands are size times distance.
- [The tilted interior spatial field](https://github.com/eliottcassidy2000/abstract-structures/blob/fdd8feba2b725097f281c6172c516ccffc3b1a6d/research/project03-tilted-interior-root-zoom-poisson-field.md) integrates one region under a fixed root zoom. The growing logarithmic band needs the uniform insertion estimate, not merely local convergence of its intensity.
- [The ordered two-scale Gamma process](https://github.com/eliottcassidy2000/absolute-shtuka/blob/769c56414ba544093c0b6718d23f835b099261d6/sources/project03-two-scale-gamma-process-log-radius.md) keeps spatial-tail correlations. The Brownian covariance here is in the logarithm of jump *size*, and comes from disjoint size bands under the same rare conditioning.

This does not give a uniform finite-tree estimate, a shrinking-depth crossover, or an arithmetic identification.
