# Translated Skolem lags: the outer radius has a third-order phase clock

[Lagrange's three-lag refinement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcff0c67b38c16b73a52927e878ba5e8c5cb889c/sources/project03-three-lag-root-interference.md) obtains the leading inward log-radius gap for a translated block of three lags. The exact curvature at its phase maximum predicts something finer: **the first correction depending on N modulo four is at order N⁻³**. Here is a general calculation for a fixed translated polynomial block with finitely many nondegenerate maxima.

## General phase quantization formula

Let F be a fixed nonconstant complex polynomial and let s_N be the logarithm of the least modulus of a solution to y^N F(y)=1. In the translated lag application y is a base radius divided by the characteristic root z, so s_N measures the inward displacement of the outer root. Assume the maxima of |F| on the unit circle are isolated and nondegenerate. Put M=max_|y|=1 |F(y)| and A=−log M. At a maximum y_j=exp(iθ_j), choose φ_j=arg F(y_j) and put
```
a_j = (y d/dy) log F(y_j),
b_j = (y d/dy)^2 log F(y_j) = beta_j + i gamma_j.
```
The maximum condition gives a_j real and beta_j>0. For each j define T_j=N+a_j and
```
E_j(N) = dist(−A gamma_j/beta_j, −N theta_j−phi_j + 2π Z).
```
Then
```
s_N = min_j [ A/T_j +
  ( (beta_j/2) E_j(N)^2 − (A^2/2)(beta_j + gamma_j^2/beta_j) )/T_j^3 ] + O_F(N^−4).
```
In particular A/N is the leading term, the O(N⁻²) term selects the maximizing A a_j, and the first angular rounding only enters at O(N⁻³). Multiple maximizing phases need not have the same rounding. The formula is local to this fixed translated-block family, not a uniform estimate for arbitrary changing polynomials.

## Proof

At the j-th maximum write y=y_j exp(w) and expand the analytic branch of log(F(y)/F(y_j)) at w=0:
```
(N+a_j) w + b_j w^2/2 + O(w^3) = A+i eta,
eta in −N theta_j−phi_j+2π Z.
```
For each bounded eta the map moving the analytic remainder to the right and dividing by N+a_j contracts an O(1/N) disk. The resulting root has
```
w = (A+i eta)/T_j − b_j(A+i eta)^2/(2 T_j^3) + O_F(N^−4).
```
The real third-order term is a quadratic in eta with curvature beta_j, minimized at eta=−A gamma_j/beta_j. Choosing the nearest lattice point yields the displayed candidate, and bounded eta suffices for those nearest points.

For completeness all minimizers are that close to a maximum, not just some constructed roots. The constructed branches give an upper bound A/N+O(N⁻²). If a smallest root lies inside the unit circle, the maximum principle gives s_N≥A/N; if outside, s_N≥0. Thus s_N=O(1/N). Moving such a root radially to the unit circle changes |F| by O(1/N), so it must approach one of the finitely many unit-circle maxima. Near a maximum, set δ=arg y−θ_j. Triangular expansion in real radius and angle yields
```
s_N ≥ A/N − A a_j/N² + c_j δ²/N
      − C_j |δ|/N² − C_j/N³
```
for fixed c_j>0. Specifically the unit-circle log modulus loses beta_j δ²/2+O(|δ|³), and the radial logarithmic derivative changes from a_j by O(|δ|). Comparing with the constructed branch at a maximum with best A a_j first rules out any strictly smaller A a_j, since completing the square in δ costs only O(N⁻³). For the remaining maxima it forces δ=O(1/N). Their eta values are bounded, so the same local expansion applies to every minimizing root. The nearest-lattice minimization in each branch now yields the formula.

## Apply it to the integer three-lag family

For F(y)=(1+2y−y²)/4 the maxima are at ±i. At +i one has A=log√2, φ=π/4, a=1, b=(1−i)/2; the other branch is conjugate. If r_N is the characteristic-root house in the cited recurrence, then
```
log(2/r_N) = A/(N+1)
 + [dist(A, −Nπ/2−π/4+2πZ)^2/4 − A²/2]/(N+1)^3
 + O(N^−4).
```
Thus the third-order coefficients differ in the four residue classes of N modulo four. The asymptotic phases record the argument equation, which a circular maximum alone cannot see. The simple numerical replay checks the selected local branch at 361 orders; the proof above, not floating point, controls the true smallest modulus asymptotically.

```js
const F=([a,b])=>[(1+2*a-a*a+b*b)/4,(2*b-2*a*b)/4];
const A=Math.log(Math.SQRT2);
let max=0;
for(let N=40;N<=400;N++){
 let tone=-N*Math.PI/2-Math.PI/4, eta=tone+2*Math.PI*Math.round((A-tone)/(2*Math.PI));
 const T=N+1, expected=A/T+(((eta-A)**2)/4-A*A/2)/(T**3);
 let w=[0,0];
 for(let i=0;i<35;i++){
  const E=Math.exp(w[0]),[x,y]=F([-E*Math.sin(w[1]),E*Math.cos(w[1])]);
  const a=x+y,b=y-x; // F(i exp(w))/F(i)
  w=[(A-Math.log(Math.hypot(a,b)))/N,(eta-Math.atan2(b,a))/N];
 }
 max=Math.max(max,Math.abs(w[0]-expected)*N**4);
}
if(max>0.1)throw Error(max);
console.log(max);
```

This refines the characteristic-root comparison in [the source crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b4d9ec33908c7f3f963e79a5be7f1b692929aa5/sources/heraclitus_project03_skolem_characteristic_radius_and_two_lag_gap.md), not the formal bound's Skolem cutoff or global descent.
