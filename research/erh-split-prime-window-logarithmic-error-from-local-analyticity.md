# A hard split-prime window with O(1/log x) error from the source germ

The [residue-based window argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc282d7986c0d0503ccea5c30f7ca72232644f98/research/heraclitus-erh-split-prime-sharp-window-from-residue.md) identifies the exact limiting mass without effective Chebotarev. Retaining **local analyticity**, not just the value of the residue constant, gives a quantitative hard-window version. For fixed finite Galois L/ℚ of degree n, let Q_L be the rational primes unramified and completely split in L. Then uniformly in b≥a→∞,

    Σ_(p∈Q_L; a≤log p≤b) 1/p = (1/n)log(b/a) + O_L(1/a).

In particular the window from x^A to x^B, A>0 fixed, has error O_L(1/(A log x)), uniform in B≥A. This is a paper argument from the source germ; it uses neither a zero-free region nor a new Lean replay. Constants here are for a fixed field, not a uniform discriminant bound.

## The source supplies a holomorphic difference

Let Φ(z)=Σ_(p∈Q_L) p^(−1−z) for Re z>0. In [M77887, the identity w036682](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77887.lean#L106-L182), the real-axis quantity nΦ(z)+log z is a sum of three terms. The term log|z ζ_L(1+z)| is the real part of a local holomorphic logarithm, since z ζ_L(1+z) extends and is nonzero at z=0. The h term is holomorphic near 1 before taking real parts; the finite ramified correction is entire in z. On real z any such real part has a holomorphic extension by averaging the function with its conjugate reflection. Thus nΦ(z)+log z extends across z=0 as a holomorphic germ. Equality of the reflected expressions and the original series on the right half-disc follows from equality on the positive real interval.

Put μ=Σ_(p∈Q_L) (1/p) δ_(log p) and ν=1_[1,∞)(t) dt/(n t). The Laplace transform of ν has the same logarithm and an analytic remainder: differentiate its integral, obtaining −exp(−z)/(nz), and subtract the derivative of −log z/n. Therefore the Laplace transform of ρ=μ−ν extends holomorphically through a disc about zero. Both measures grow at most logarithmically on [0,T]: for μ use μ([0,T])≤e Φ(1/T), by positivity. In particular ρ is tempered.

## A fixed smoothing kernel, then a hard edge

Choose an even nonnegative Schwartz function K of integral one, positive near zero, with smooth Fourier transform supported strictly inside that disc along the imaginary axis. For example square the absolute value of the inverse Fourier transform of a nonnegative even smooth bump supported in a sufficiently short frequency interval, and normalize.

The convolution K*ρ is Schwartz. Indeed e^(−εt)ρ tends to ρ in tempered distributions on its nonnegative support. Its Fourier transform is the Laplace difference at ε+iξ. On the support of the Fourier transform of K these values converge smoothly to the holomorphic boundary values. Multiplying by the compact smooth Fourier transform gives a compact smooth function; its inverse is Schwartz.

Now (K*ν)(T)=O_L(1/T) for T large: use the density O(1/T) for t≥T/2 and rapid kernel decay below T/2. Positivity of K and μ, together with the Schwartz error K*ρ, then gives μ([T,T+1])=O_L(1/T) (cover the unit interval by a fixed finite number of intervals where translated K is bounded below). The same bound is immediate for ν.

For a hard interval I=[a,b], the pointwise difference between 1_I(t) and (K*1_I)(t) is bounded by the sum of two rapidly decreasing kernel tails, centered at a and b. At an endpoint e, integrate this error against μ+ν: on t≥e/2 sum over unit intervals with the local mass bound O_L(1/e); below e/2 use the logarithmic cumulative mass and rapid decay. The result is O_L(1/e), including possible atoms at the endpoints. The smoothed signed error is ∫_a^b (K*ρ)(t) dt, which is O_L(a^(-j)) for every fixed j, uniformly in b. Undoing the two edges gives the claimed O_L(1/a) result.

## Consequences and the remaining sign question

If a→∞ and b−a→∞ with b−a=o(a), the completely split reciprocal mass is asymptotic to (b−a)/(na). For a unit target mass, some field-dependent constant C>0 suffices in the log-coordinate window [a, e^n a+C]; the mass is strictly below one for [a,e^n a−C] when a is large. Equivalently the exact critical upper prime endpoint x^(A e^n) need only be multiplied or divided by a fixed factor to decide the eventual strict side.

The rate is sharp for the abstract local analytic hypothesis. Take positive model density (1+η cos(ωt)) dt/(nt) for t≥1, with 0<η<1 and fixed ω>0. Its Laplace difference is analytic near z=0: split into exp(±iωt), and the two logarithmic singularities are at ∓iω, not at zero (or integrate the derivative explicitly). Its hard-window error at b=e^n a is

    η/(nω) [sin(ωb)/b − sin(ωa)/a] + O(a^(-2)),

by integrating by parts twice. Along sin(ωa)=+1 and sin(ωa)=−1 this has opposite strict signs and size comparable to 1/a. Thus local analyticity gives an effective scale for the critical window, but alone cannot force the sign or an o(1/a) error. These are abstract densities, not assertions about the actual prime error.
