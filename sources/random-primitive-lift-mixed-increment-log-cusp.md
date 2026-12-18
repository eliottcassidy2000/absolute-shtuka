# The fully mixed primitive-lift covariance is not Brownian

The [fully mixed variance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5b21762b3b65b75b559b6d8ddc70668d45c9a78/sources/random-primitive-lift-fully-mixed-variance.md) grows linearly with side length. This does not give Brownian covariance. For nested boxes with the same origin, the limiting covariance has a logarithmic increment cusp. In dimension d≥2 let T_ℓ denote the fully mixed count in the independent odd-prime model, and set
```
E_d = (1/2) ∏_(p odd) (1−1/p)(1+1/p−2/p^d),
K(u,v) = min(u,v) − u v,       0≤u,v≤1.
```
For s,t>0, the macroscopic covariance is
```
lim_(L→∞) Cov(T_floor(sL), T_floor(tL))/L
   = E_d ∫_0^∞ K({s/x},{t/x})^d dx.
```
In particular, as ε↓0, after taking L→∞ first,
```
lim_(L→∞) Var(T_floor((1+ε)L)−T_L)/L
   = E_d · d · B(d,d) · ε log(1/ε) + O_d(ε).
```
Here B(d,d)=∫_0^1 [u(1−u)]^(d−1) du. For pairs the leading constant is E_2/3. Rescaling from base side 1 to s>0 replaces log(1/ε) by log(s/ε) in the leading local expression. These statements concern second moments only.

## Mixed covariance from the shared conductor

Use the same Fourier conductor calculation as for the variance. On modulus r, the sum over nonzero characters of two aligned interval transforms, of lengths m and n with respective remainders e,f, is exactly
```
Σ_(a mod r, a≠0) D_m(a/r) conjugate(D_n(a/r))
  = r min(e,f) − e f = r² K(e/r,f/r).
```
Whole periods contribute zero at any nonzero character, and additive orthogonality gives r times the overlap of the two residue prefixes before the zero character is removed. Thus in the variance proof one only replaces its one-coordinate factor {L/r}(1−{L/r}) by K({m/r},{n/r}). The same conductor inclusion–exclusion gives
```
Cov(T_m,T_n) = δ² C Σ_(r odd squarefree) w(r) K({m/r},{n/r})^d,
```
with δ,C,w exactly as in the linked variance proof. The bounded positive weight has the same ordinary mean. The kernel on the x=r/L scale is continuous away from zero: wrapping a fractional coordinate from 1 to 0 preserves its zero kernel value. For x larger than both side scales, the kernel power is O(x^−d); near zero it is bounded. The same compact-range weighted Riemann sum, with these uniform small- and large-x cuts, proves the limit and absorbs the floors. The limiting covariance is homogeneous of degree one in (s,t).

## An increment gains an extra logarithm

By the covariance formula its limiting variance divided by E_d is the integral of
```
G(u,v) = [u(1−u)]^d + [v(1−v)]^d − 2K(u,v)^d,
u={1/x}, v={(1+ε)/x}.
```
For x<ε the contribution is O(ε) by boundedness. For x≥ε set z=ε/x∈[0,1]. If there is no wrap, v=u+z and K(u,v)=u(1−u)−u z. Uniform Taylor expansion gives
```
G(u,v)=d [u(1−u)]^(d−1) z + O_d(z²).
```
If there is a wrap, both u(1−u) and v(1−v) are O(z), and so is K. Thus G and the proposed main term are O_d(z^d) and the same error bound holds for d≥2. Integration of z² from ε to infinity is O(ε). The remaining integral is
```
d ε ∫_0^(1/ε) [{y}(1−{y})]^(d−1) dy/y.
```
The periodic numerator has mean B(d,d), its centered primitive is bounded, and its ratio to y is integrable near zero. Integration by parts bounds the centered contribution on [1,1/ε], proving the logarithm and its coefficient.

Thus a square-root scale at each individual side length is compatible with systematically larger local increments than Brownian motion. The logarithm comes from aligning the box remainders modulus by modulus, not from a named endpoint mass. This is a covariance result for the random lattice comparison, not a Gaussian limit, a finite-modulus approximation, or a height bound on genuine shtuka sections.
