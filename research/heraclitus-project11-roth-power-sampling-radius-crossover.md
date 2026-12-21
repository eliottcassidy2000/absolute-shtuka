# Roth register sampling has a crossover at inverse square-root log scale

[Fermat's ordinary sampling law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3978a350ec6a26f3e13a2da1d4ead387035483db/research/fermat-project11-roth-ordinary-sampling-register-boundary-law.md) retains a common backward shift for the two registers. [Logarithmic sampling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57b3eb075ee1e18aaeb78b141b3603f461a9266a/research/heraclitus-project11-roth-third-height-coefficient-joint-register-law.md) instead makes them independent uniforms. Here is the transition for sampling integer T≤X with weight T^(−1+ε_X), where ε_X≥0 and ε_X→0.

Keep the degree fixed and use the same exact limiting dimension N(T)=ln(d)/g(1/(αT)) as in the [source dimension comparison](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38). Write L=L(T)=log₂ N(T), M=L(X), c=log₂(1260)+1, and set
```
a(T)=3−2{sqrt(L+c)}, b(T)=2−{L}.
```
Let Z be the centered third height coefficient in the logarithmic law, so Z=a²/4+b+o(1) off the thin jump strips.

* If ε_X sqrt(M)→0, the phases are jointly uniform, as at ε_X=0.
* If ε_X sqrt(M)→κ in (0,∞) and the top fractional radius tends to θ on the circle, let W be exponential with rate κ ln 2. Then the limiting phase pair is
```
A=3−2{θ−W},    B=Uniform[1,2] independent of W.
```
In particular, at κ=1 and θ=0, P(A≥2)=1/(1+sqrt(2)), not 1/2. The limiting observable pair is (A,A²/4+B).
* If ε_X sqrt(M)→∞, the dyadic phase is still independent uniform, but the radius freezes away from jumps. Use the distance to the nearest radius jump in the L-coordinate, multiplied by η_X=ε_X ln 2/2. When that absolute scaled distance tends to infinity and a(X)→a₀, take A=a₀. When the **signed** scaled distance above a jump tends to λ (finite), take A=3 if an independent mean-one exponential Y satisfies Y<λ, and A=1 otherwise. In particular a nonpositive λ never sees the new phase. These claims concern indicated subsequences; periodic phases are taken modulo one.

## Proof

The exact source frontier has L(T)=2log₂ T + constant + O(1/T), with logarithmic derivative tending to 2/ln 2. Replacing the integer weight on a unit cell by its integral changes total unnormalized weight by O(1), using monotonicity of t^(−1+ε_X) for large X. The normalization diverges. Away from bounded T the integer sampling and phase computations can therefore be replaced by the continuous density proportional to exp(η_X(L−M)) on the L-coordinate, with o(1) error against continuous phase tests. One way to check the approximation is to use L(t)=2log₂t+constant first, whose transformed density is exact, and then use the uniform O(1/t) error away from small t; at discontinuities first remove small circular phase neighborhoods. The effective length of the density is of order min(M,1/η_X), with the convention 1/0=∞.

For the slow regime, any product of continuous periodic dyadic and radius tests with its joint uniform mean removed has a primitive integral O(sqrt L) when the tests are Lipschitz. Average the dyadic factor interval by interval: the radius changes by O(1/sqrt L) on each unit interval, and the total error is O(sqrt L). Integrating the mean-zero radius factor under u=sqrt(L+c) leaves O(sqrt L), since the weight in u is linear. Partial summation with the monotone exponential density keeps the unnormalized error O(sqrt M). Divide by the effective length, which is much larger than sqrt M in this regime. Approximation extends this to continuous periodic tests.

For either faster regime, η_X M→∞. Put Y=η_X(M−L); its law is a mean-one exponential truncated at η_X(M−L₀), so the truncation disappears. The dyadic fractional phase {M−Y/η_X} becomes uniform independently of Y: for an exponential density restricted to a bounded Y interval, integrate over cells of length η_X and compare the density within each cell; then drop the exponentially small tail. In the critical regime, on bounded intervals of Y,
```
sqrt(M+c)−sqrt(L+c) = Y/(2η_X sqrt(M)) + o(1).
```
Its limiting shift has the claimed rate κ ln 2. With κ=1 and θ=0 the event A≥2 is {W}≥1/2, of probability (2^(−1/2)−2^(−1))/(1−2^(−1)). In the fast regime the square-root shift tends to zero. Near a threshold the sign relative to that threshold is the sign of λ−Y, almost surely in the limit. It gives the endpoint mixture while the dyadic phase still mixes independently. This differs from ordinary sampling, where the fast phase does not mix.

Finally, the discarded height strips have finite total L-length and the continuous sampling density is bounded by a constant divided by the effective length, which tends to infinity; the discrete correction is also negligible by the shrinking L mesh. To justify the endpoint interpretation a and b can first be tested on the circle and then mapped to their representatives away from null boundaries (in the fast threshold case the one-sided sign limit handles the radius boundary). The same limiting laws therefore apply to Z. This is a phase law for the explicit source threshold, not a new Lean build or an absolute-shtuka reconstruction.
