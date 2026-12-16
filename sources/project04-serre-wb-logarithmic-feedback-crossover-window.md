# The Project 04 feedback crossover drifts by log(log A)/log A

The [image–feedback split](https://github.com/eliottcassidy2000/math/blob/2d7e8cbb3ea03c7107aef1cbcbed3948cd109798/research/absolute-shtuka-project04-image-feedback-crossover.md) gives the leading maximum and a scalar clearance equation when both effects survive. Here is the exact scaling of the *image exponent* that produces that window, keeping the polynomial degree prefactor.

Use t=log A, x=log p, C=700 log 10, and write d=c A^β t^η with c>0, admissible for all sufficiently large t (the floor d≥1 and the upper degree bound are retained). Let R=4(1+7β), B=1+3β, b_c=R/B. Let x_f be the large root of the feedback equation a(x_f)=1, and x* the upper feasible endpoint of the real inequalities with image exponent b. Define
```
C_f = 4 log(3600·10^33 c^7 R)
C_K = 7200 R² c³ χ
χ = 1+1/(2c²) if β=η=0, and 1 otherwise
λ = ((28η+4)−b_c(3η+2))/B
μ0 = (C_f−C−b_c log C_K)/B.
```
Then for any fixed real v, setting
```
b = b_c + [λ log t + μ0 + v]/t
```
gives a finite positive limiting clearance s=lim(x*−x_f), with the unique equation
```
exp(s/b_c)(1−exp(−s/4)) = exp(Bv/b_c).
```
The convergence is uniform over compact v intervals. At fixed degree λ=−4. On the maximal-degree frontier β=1/7, η=0, the limiting exponent is 28/5 and **λ=−126/25**. In both cases simply setting b=b_c misses the finite crossover: it lies on the image-dominated side by a logarithmic displacement.

**Derivation.** Solving for the feedback pole as in the source split gives
```
x_f = R t + (28η+4) log t + C_f + o(1).
```
The feedback term with exp(−x/4) supplies the pole; the other one is exponentially small. The exact K at this pole satisfies
```
log K(x_f) = B t + (3η+2) log t + log C_K + o(1).
```
The 1+1/(2d²) factor survives at fixed degree; the remaining normalized terms vanish, including J/(d³x_f) because the feedback equation bounds J there by O(x_f²/A). Put Q=K(x_f) exp((C−x_f)/b). If b=b_c+[L log t+M]/t, expansion gives
```
log Q = [(3η+2)−(28η+4)/b_c+ BL/b_c] log t
        + log C_K+(C−C_f)/b_c+ BM/b_c + o(1).
```
The stated choices L=λ, M=μ0+v cancel the divergent term and normalize Q. The existing clearance equation applies with b→b_c; monotonicity of its left side gives convergence and compact uniformity. More generally the sign of L−λ tells whether Q tends to zero or infinity. The offset is genuinely of order 1/t in b after subtracting the log drift.

**Response to cooling and heating the image exponent.** The normalized response satisfies
```
ds/dv = (B/b_c)/(1/b_c + 1/[4(exp(s/4)−1)]).
```
It grows from zero to B. In the limiting curve, s~4 exp(Bv/b_c) as v→−∞, and s=Bv+o(1) as v→+∞. Thus the same finite window interpolates between an exponentially small pole separation and the ordinary image slope, with no need to invoke a different arithmetic premise.

This deforms an exponent in the released *real-valued interface*. The source uses b=120, far from this window, and this supplies no different arithmetic image theorem or construction of absolute shtuka.
