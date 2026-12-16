# First logarithmic correction to the Project 04 staircase gain density

Continue the [signed staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c862fd2718635cb9cf7df0d636b59c8a9cd6550/sources/project04-integer-degree-signed-sawtooth-distribution.md). Let t=log A, D=(A/10^30)^(1/7), θ={D}, γ=1200/7, and C=B+240 log γ as in [the real asymptotic](https://github.com/eliottcassidy2000/math/blob/d9443e57b1ba16ce84406fa1d48362c8ee275d85/research/absolute-shtuka-project04-asymptotic-real-exponent.md). Let y_D be the leading-height log frontier retaining w₀ and x_n the true log cutoff at integer degree n=floor D. Uniformly in θ,
```
D(1−240/y_D)(x_n−y_D)
 = (1/20)[1+(560−30 log 10−(240 log t+C)/γ)/t]
   −360θ + O((log t)^2/t² + D^−1).
```
Consequently, for A sampled uniformly up to X and t_X=log X, the proportion with x_n>y_D is
```
1/7200 + [560−30 log 10−(240 log t_X+C)/γ]/(7200 t_X)
       + O((log t_X)^2/t_X²).
```
The estimate holds for real length or integer A. It concerns real-inequality parameters, not a sample of curves or realized primes.

The [fixed-degree equation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/21e938a2c410f8a0edc3a02560aea0257e9676f3/sources/project04-serre-wb-fixed-degree-uniform-two-scale-cutoff.md) gives the scaled finite-height gain as 120D log(1+r(D)/y_D), up to O(D^−1). Here 2D r(D)=80+log D+O(D^−1), with log D=(t−30 log 10)/7, and y_D=γt+240 log t+C+O(log t/t) by the scalar inverse. Division gives the finite-height term above. The inverse-derivative-scaled integer loss contributes 360θ+O(D^−1) by the staircase calculation, with negligible error when changing the derivative base from x_D to y_D.

For the distribution, divide the finite-height term by 360 to get the moving threshold h(t) for θ. Uniformly on A≥sqrt(X) the approximation error is O((log t_X)^2/t_X²); the smaller range has negligible mass. On each complete rung the normalized θ density is 1+O(1/n), while h(log A) varies by O(log t_X/(n t_X²)). Thus the fraction is the average of h(log A) plus the stated error and a negligible O(D_X^−1) from the last rung. Replacing it by h(log X) changes the average by at most O(log t_X/t_X²): that bounds the derivative and the normalized mean of log(X/A) is at most one. Integer counting changes each rung by at most a bounded endpoint error. Thus the logarithmic drift is larger than the partial-rung effect.
