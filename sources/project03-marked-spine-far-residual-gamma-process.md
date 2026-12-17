# Far-spine residual mass: a Gamma process limit and an exact first correction

Take the [spatially marked large-total limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/577c9aa18aa62378486e6af98f4e1703e93ace36/sources/heraclitus-project03-large-total-spatially-marked-pd-law.md) first. Thus P has PD(0,2), independent E_i are Exp(1), and the physical scaled positions are E_i/(2π²P_i). Measure position in units with 2π² absorbed, and write R(u)=sum_i P_i 1{E_i>uP_i} for the mass beyond radius u.

For each fixed t>0, **A R(At) converges in law to Gamma(shape 2, rate t)** as A grows. Jointly at finitely many t it converges to a decreasing process Z(t) with independent decrements. Its decrement from s to t (0<s<t) has Laplace transform
```
E exp(-ell [Z(s)-Z(t)]) = [(1+ell/t)/(1+ell/s)]².
```
Equivalently the decrement is the sum of two independent terms, each zero with probability s/t and otherwise Exp(rate s). In particular the residual mass is not asymptotically its mean: A R(A) has limit variance 2 as well as mean 2. This measures what remains far from the root in the limiting spatial process, not a simultaneous regime with the original load threshold.

### Factorial window and its first correction

Use the [gamma-Poisson representation of PD](https://statistics.berkeley.edu/tech-reports/625). Its ordered factorial density for k masses is
```
2^k (1-sum p_i)_+ / prod p_i.
```
For clarity this follows by inserting the k specified jumps into the gamma PPP with intensity 2 e^(-y)dy/y. The remaining total v has Gamma(2,1) density v e^(-v). Make the change y_i=T p_i, v=T(1-sum p_i); the Jacobian is T^k. Integrating T e^(-T) over T>0 gives one. The independent exponential marks multiply this density by their product density.

For fixed t_1,...,t_m>0 and nonnegative ell_j put
```
g(x)=E_E exp(-x sum_j ell_j 1{E>t_j x}) - 1,
I=int_0^infty g(x) dx/x,    J=int_0^infty g(x) dx.
```
Apply the factorial moment expansion to the marked product with x=A p. The rescaled density has the one factor (1-sum x_i/A)_+; dropping this factor gives exp(2I). Replacing it by the untruncated linear expression gives the sharper joint formula
```
E exp(-sum_j ell_j A R(A t_j))
     = exp(2I) [1 - 2J/A] + O(exp(-c A)),
```
where any fixed 0<c<min_j t_j suffices. Indeed |g(x)|=O(x) at zero and |g(x)|<=exp(-x min t_j) at infinity. To bound the truncation error on sum x_i>A, charge exp(c(sum x_i-A)); the resulting exponential series with integrals of |g(x)| exp(cx)/x and its first moment is finite. This also justifies exchanging the original product and factorial integrals.

In the one-coordinate case g(x)=exp(-tx)(exp(-ell x)-1), so explicitly
```
E exp(-ell A R(At))
 = [t/(t+ell)]² [1 + 2ell/(A t(t+ell))] + O(exp(-c A)).
```
The same factorial expansion (or differentiation for ell in a neighborhood of zero) yields moment convergence. In particular the mean correction is -2/(A t²), consistent with the spatial-mass formula in the marked-spine note.

### Spatial carrier

The limiting cloud has intensity 2 dx/x exp(-e) de. In the position coordinate v=e/x this becomes 2 exp(-vx) dx dv. Thus Z(t)=sum_{v>t} x; disjoint strips in v give independent decrements, and integrating exp(-vx) over v>t gives the gamma Lévy density 2 exp(-tx)dx/x. The positive limiting jumps in the near-root theorem and the small masses controlling this far-residual fluctuation are different observations of the same limiting marked measure. None identifies the specific arithmetic Frobenius object.
