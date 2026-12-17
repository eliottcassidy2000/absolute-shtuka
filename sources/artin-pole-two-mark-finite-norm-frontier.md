# The sharp Artin pole frontier under a finite test norm

The [two-mark pole split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f888ad097e5f85bbf6a61be56a4c8b0d407e7fc9/sources/artin-pole-two-mark-dirichlet-tail-and-conditioned-frontier.md) gives the endpoint frontier P₀ at fixed moments A,B. Its sharp approximants concentrate at the endpoints and have unbounded L² norm. With a squared norm cap E, the exact maximizing test is a hyperbolic profile with one common frequency k>a, and its deficit from P₀ is asymptotically an explicit constant divided by E.

Put L=T/2 and center z=u−L. Keep the notation of the two-mark split:
```
 A = ∫ H(z) cosh(az) dz,   B = ∫ H(z) sinh(az) dz,
 P = P₀ − ⟨H, D_a H⟩/(2g).
```
Here all integrals are on [−L,L] and D_a is the Dirichlet kernel solving (−∂²+a²)D_a=2a I. Define C_a=cosh(aL), S_a=sinh(aL), and W=A²/C_a²+B²/S_a². Assume (A,B)≠(0,0).

## One frequency sets the exact finite-norm optimum

For k≥a define
```
 u_k(z) = cosh(kz)/cosh(kL),   v_k(z) = sinh(kz)/sinh(kL),
 α(k) = ∫ u_k(z) cosh(az) dz,  β(k) = ∫ v_k(z) sinh(az) dz,
 c = A/α(k),                  d = B/β(k),
 H_k = c u_k + d v_k,          E(k) = ||H_k||².
```
The function E(k) is continuous and strictly increasing from the smallest feasible squared norm E(a) to infinity. For a budget E>E(a), choose the unique k with E(k)=E. The unique maximizer of P among real L² tests with those marks and ||H||²≤E is H_k, with exact deficit
```
 P₀ − P(H_k) = a/[g(k²−a²)] · (c A/C_a + d B/S_a − E).
```
At E=E(a) the only feasible test is the minimum-norm representer H_a. If nonnegativity is also required, this formula applies whenever c≥|d|; that holds for all sufficiently large E for strict admissible marks A>0 and |B|<tanh(aL) A. No smaller-budget nonnegative obstacle claim is made.

## Proof

At fixed k>a write μ=2a/(k²−a²), and let F_k=c u_a+d v_a be the frequency-a function with the same endpoints as H_k. The two functions have equal values at both endpoints. Applying −∂²+a² to μ(F_k−H_k) gives 2a H_k in the interior, so D_a H_k=μ(F_k−H_k) by Dirichlet uniqueness. Thus (D_a+μ I)H_k=μF_k is in the span of the two mark functions. The positive definite quadratic form with operator D_a+μ I is therefore uniquely minimized by H_k on the affine mark plane: expanding at H_k, the cross term vanishes for every zero-mark perturbation. Since a competitor has squared norm ≤E(k), this also uniquely minimizes its Dirichlet energy without the penalty term. The exact displayed deficit follows from ⟨H_k,F_k⟩=c A/C_a+d B/S_a.

As μ decreases, compare the two penalized minimizing inequalities and add them. The squared norms are nondecreasing as k grows. Equality would force the two minimizers to be the same; subtracting their stationarity equations would then put that test in the mark span, and also put its Dirichlet image in the mark span. The latter vanishes at both endpoints; the only frequency-a combination with two zero endpoint values is zero. Injectivity of D_a then contradicts the nonzero marks. At k=a the test is a linear combination of the two mark functions, orthogonal to all zero-mark perturbations and hence the unique minimum-norm feasible test. Continuity follows from the displayed integrals; divergence follows from the asymptotics below. For nonnegative tests, write H_k as the sum of the two positive Dirichlet interpolation profiles at frequency k with endpoint heights c−d and c+d. For strict admissible marks the endpoint heights eventually have positive leading terms.

## Exact leading price of preventing endpoint concentration

As k→∞, α(k)∼2C_a/k and β(k)∼2S_a/k. This follows by rescaling each exponential boundary layer u_k, v_k by k, or integrating the hyperbolic products. Also ||u_k||²∼1/k and ||v_k||²∼1/k; even and odd parts are orthogonal. Consequently
```
 E(k) ∼ k W/4,     c A/C_a+d B/S_a ∼ k W/2,
 P₀ − max_(||H||²≤E) P(H) ∼ a W²/(16 g E).
```
In terms of the norm itself, the penalty is inverse-square. Unlike a finite truncated sine bank, this bound conditions the test on both actual marks and the exact norm budget. Its two endpoint terms arise from the same frequency constraint, not from freely tuning two separate packets. Compare the [fixed-norm pole-loss comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3effaffbf5c4bc93757640a0e1c7e65f000c56e/sources/artin-pole-antiperiodic-green-kernel-and-sharp-window-loss.md): that is a different optimization. Neither calculation modifies the weighted logarithmic derivative or verifies the terminal Artin argument.

```js
// Numerical check of the closed form, not part of the proof.
const a=1,L=1,g=1,A=1,B=0.25;
const C=Math.cosh(a*L),S=Math.sinh(a*L),W=A*A/(C*C)+B*B/(S*S);
function f(k){
 const sh=x=>Math.sinh(x*L)/x;
 const alpha=(sh(k+a)+sh(k-a))/Math.cosh(k*L);
 const beta=(sh(k+a)-sh(k-a))/Math.sinh(k*L);
 const c=A/alpha,d=B/beta,z=Math.sinh(2*k*L)/(2*k);
 const E=c*c*(L+z)/Math.cosh(k*L)**2+d*d*(z-L)/Math.sinh(k*L)**2;
 const dist=a/(g*(k*k-a*a))*(c*A/C+d*B/S-E);
 return [E,dist,E*dist];
}
const rows=[2,10,50,100,200].map(f);
if(rows.some((r,i)=>r[1]<=0||i&&r[0]<=rows[i-1][0]))throw Error('sample ordering');
if(Math.abs(rows.at(-1)[2]/(a*W*W/(16*g))-1)>0.01)throw Error('sample asymptotic');
console.log(rows);
```
