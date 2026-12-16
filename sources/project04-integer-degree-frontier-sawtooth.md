# Project 04: rounding the degree produces a first-order sawtooth

The [fixed-degree real comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/21e938a2c410f8a0edc3a02560aea0257e9676f3/sources/project04-serre-wb-fixed-degree-uniform-two-scale-cutoff.md) makes it possible to restore the integer-degree condition without replacing it by an error of unspecified size. Write t=log A, D=(A/10^30)^(1/7), n=floor D, and θ=D−n. Let p_R(A) be the largest feasible p with real d, and p_Z(A) with integer d, leaving all the other variables real. The exact height increases with d in the comparison range, so these optima use D and n respectively. As A→∞, uniformly in θ,
```
log(p_R/p_Z) = 360 θ/D + O(1/(Dt) + 1/D²).
```
Thus the loss in log-base-A exponent is 360 θ/(Dt) to first order. On the degree staircase, at the jump where the permitted integer degree moves from n to n+1, the multiplicative p-cutoff jump is 1+360/n+o(1/n).

Use F(x)=x−240 log x and the earlier uniform real equation
```
F(x_d)=120t+360log d+700log 10+120log 7200
       +120log(w₀(d)+w₁(d)/x_d+O(e^(−t)/x_d)).
```
Near d=D both w₀(d)−1 and the variation of w₀(d) over an interval of length one are O(D^−2). Also w₁(d)=(log d+80)/(2d)+O(D^−2) and its variation over unit steps is O(t/D²). The change in the normalized height from x_d is O(|x_D−x_n|/(Dt)), since both x's are comparable to t. The remainders e^(−t)/t are o(D^−2). Hence the log-height terms differ by O(D^−2+|x_D−x_n|/(Dt)). By the mean-value theorem F'(x)=1−240/x=1+O(1/t), which first gives |x_D−x_n|=O(1/D), then gives the displayed asymptotic from log(D/n)=θ/D+O(D^−2). The same comparison at the boundary D=n+1, now with n as the left-hand value, proves the jump formula by continuity at fixed d.

Rounding and the original finite-height correction have the same asymptotic scale: both log-cutoff corrections are order 1/D, and both exponent corrections are order 1/(Dt). The limsup and liminf of D·log(p_R/p_Z) are 360 and 0. These are refinements of the released inequalities, not arithmetic counterexamples or a global construction.
