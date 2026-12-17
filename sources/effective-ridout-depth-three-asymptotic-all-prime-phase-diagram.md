# Every prime is eventually uniquely worst in a depth-three Ridout range

Continue the [exact finite switch to prime two](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md). In the same depth-three dimension gate, let nu be the first-slot cutoff, e the total weight, and take nu to infinity with e/nu tending to lambda>2. Away from the transition points below, the eventual unique worst prime minimizes
```
 f_lambda(p) = (2-lambda)/p + 2/p^2 .
```
For consecutive primes p<q the transition is lambda=2+2/p+2/q. Every prime is the eventual unique worst one on a nonempty open interval. For example, the successive transitions from 2 through 13 are 11/3, 46/15, 94/35, 190/77 and 334/143. They accumulate at 2. No claim about the exact finite switch among the odd primes, the finite tie-breaking on a transition, or the regime lambda=2.

## Exact coefficient extraction and uniform error

Write C_p(q,n) for the paired count summed over all p² first-slot remainders, where n=e−q. Sums of C_p over q=0,…,e and q=0,…,nu−1 give A_p and R_p. Put a=p/2. The zero-remainder term is (q+1)(n+1)(1+aq)(1+an). For remainder r>0 the term is
```
 (q+1)n(aq+1+floor(r/p))(an+1+a-ceil(r/p)).
```
There are p² terms. Both have degree-four part a²q²n². For q²n in degree three the summed coefficient is a times the sum of 1+a−ceil(r/p) over r=0,…,p²−1, namely a(p²/2+p). For qn² it is a times the sum of 1+a+floor(r/p), namely a(p³+p²/2). Thus
```
 (4/p^4) C_p(q,n) = q²n² + (1/p+2/p²) q²n + (2+1/p) qn² + O((q+n+1)²)
```
uniformly even as p goes to infinity: every lower coefficient before normalization is a sum of p² products of at most two terms of size O(p), up to bounded integer factors. Summing the error is O(e³). The leading sum and the contribution from the constant 2 in the coefficient of qn² are common to all primes. The degree-three sums are their integrals plus O(e³), with absolute constants. Denote u=nu/e, I=∫₀ᵘ x²(1−x)² dx, I_a=∫₀ᵘ x²(1−x) dx, I_b=∫₀ᵘ x(1−x)² dx. For u near any fixed positive value ≤1/2 the denominator is bounded below by a positive constant times e⁵ after normalization. Quotient expansion therefore gives a prime-independent part plus
```
 1/(30 e I²) · [(1/p+2/p²)(5I/2−I_a) + (1/p)(5I/2−I_b)] + O_u(e^(−2)).
```
Here the two full degree-three integrals are 1/12 and the full leading integral is 1/30. Direct integration gives 5I/2−I_a=u³(1−u)²/2 and 5I/2−I_b=−u²(1−u)³/2. The prime-dependent leading term is thus a strictly positive common factor times f_(1/u)(p).

Minimizing f is nearest-neighbor selection for 1/p around (lambda−2)/4. For lambda>2 the minimum is strictly negative and is separated from the accumulation value 0. Away from a midpoint there is a fixed positive gap to the second choice, including arbitrarily large p. This is why the uniform error actually proves stabilization over **all** primes, rather than only making pairwise comparisons for fixed p. At a midpoint the same argument eventually excludes every prime except the two tied candidates.

Three archive parallels: the [depth-one Witt avoidance reserve](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/depth-one-witt-minor-avoidance-reserve.md) motivates a bound uniform over the candidate menu; [cycle Witt/Gram separation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fibonacci-cycle-witt-residue-versus-binary-intertwiner.md) separates the arithmetic gate from what a later geometric realization requires; [circular Pascal Smith compression](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/circular-pascal-staircase-boundary-smith-compression.md) distinguishes a common bulk from the lower-order term that actually selects the local observer. Here the p⁴ bulk cancels and the next-order remainder tallies choose the prime. Nothing supplies Frobenius descent or a global absolute shtuka.

## Finite illustration (not part of the stabilization proof)

The replay computes 4A_p and 4R_p by exact integer arithmetic. At nu=1600 its finite bank agrees with the phase rule at the seven displayed slopes.

```js
function count(p,E,V) {
 p=BigInt(p);let A=0n,R=0n;
 const sums=(q,n,a,b,L,H)=>{
  const N=H-L+1n,J=(H*(H+1n)-(L-1n)*L)/2n,K=(H*(H+1n)*(2n*H+1n)-(L-1n)*L*(2n*L-1n))/6n;
  return (q+1n)*n*(N*a*b+2n*(b-a)*J-4n*K);
 };
 for(let q=0n;q<=E;q++){
  const n=BigInt(E)-q,a=2n+q*p;
  const c0=(q+1n)*(n+1n)*a*(2n+n*p);
  const cm=sums(q,n,a,2n+2n*p+(n-1n)*p,1n,p-1n);
  const cu=(p-1n)*sums(q,n,a,2n*p+(n-1n)*p,0n,p-1n);
  A+=c0+cm+cu;if(q<V)R+=c0+cm+cu;
 }return [A,R];
}
const ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
function winner(E,V){return ps.map(p=>[p,...count(p,E,V)]).sort(([,a,b],[,c,d])=>a*d<c*b?-1:a*d>c*b?1:0)[0][0];}
const V=1600;
const E=[6400,5280,4640,4160,3840,3696,3600];
if(String(E.map(e=>winner(e,V)))!=="2,3,5,7,11,13,17")throw Error("sample check");
```
