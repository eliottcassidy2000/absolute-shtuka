# Moving and counting the weighted Witt-erasure blind sets

Extend [the weighted blind-cone calculation](https://github.com/eliottcassidy2000/math/blob/569ae775eb6df8e46761d7396395b2817dcfc7e8/research/ramanujan_project11_weighted_witt_erasure_quadratic_cone.md) by shifting the *constant* part of the marked point. For unit labels a_1,…,a_r over F_p, put S=Σa_i, Q=Σa_i², P=∏a_i. In the literal top-Witt-slot erasure at depth three, the full Boolean difference at basepoint c is
```
P · [t^(p−r)] exp((c+S/2)t) ∏_i sinh(a_i t/2)/(a_i t/2).
```
This is over F_p in degrees ≤p−r, for 2≤r≤p−2. It generalizes the unweighted [Cauchy profile](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d522074aef2a362661d52ac4cf2a53bb0b4eaf7a/sources/project11-witt-erasure-cauchy-interaction-profile.md). At the centered shift c=−S/2, **every odd codimension p−r is blind**, for all weights. The even centered coefficients only use the even weight moments: this follows immediately from taking the logarithm of the even product (truncated below p).

In particular write u=c+S/2. The two highest arities have exact responses
```
r=p−2:   P(12u²+Q)/24
r=p−3:   Pu(4u²+Q)/24.
```
Thus at maximal arity the number of blind shifts is two, one, or zero according as −Q/12 is a nonzero square, zero, or a nonsquare. At one slot down it is three or one according as −Q is a nonzero square or not. **At least p−3 shifts repair any weighted bank.** On an existing source fixture with strict height slack, realize these repairs by adding one residue representative between 0 and p−1 to a single marked input and recomputing Z=pΣX_i. This keeps the relation, its degree and coefficient height, the named factor and the fact that its value is divisible by p. Choose the common large offset once so the height margin holds for all p shifts. It changes only the modified read; the intact scalar still evaluates to zero.

**Derivation.** Apply the r Boolean differences to f(c+Σa_i b_i) with f(s)=(s−s^p)/p. The linear term disappears. Wilson's theorem turns the coefficient −p!/p into 1 modulo p in the surviving expansion. The resulting coefficient is [t^p] exp(ct) ∏_i(exp(a_i t)−1), keeping only terms with each input exponent positive (so the truncated factorials are units). Factor each increment as a_i t exp(a_i t/2) sinh(a_i t/2)/(a_i t/2). This proves the centered formula. The needed even product begins 1+Qt²/24. In particular none of the formulas identifies Witt coordinates with ordinary radix digits.

## How often is an unshifted bank blind?

For independent uniform a_i in F_p^× the unshifted blind probabilities are
```
r=p−2:    1/p                + error at most √p · (√p−1)^(−r)
r=p−3:    2/p − 1/p²         + error at most √(2p−1) · (√p−1)^(−r).
```
These estimates are for random choices of **labels**, not random primes or genuine vanishing. The algebraic sets in (S,Q) consist respectively of a parabola with p points, and a line plus a parabola meeting once with 2p−1 points. Their probabilities are very close to these uniform densities. For the proof, the single unit packet (a,a²) has Fourier coefficient (p−1)⁻¹Σ_(a≠0) exp(2πi(ua+va²)/p). A nontrivial linear coefficient has absolute value 1/(p−1). A quadratic coefficient is ≤(√p+1)/(p−1)=1/(√p−1): the complete quadratic sum has squared absolute value p, by expanding its square and summing in the two difference coordinates, and removing the zero label costs at most one. Convolution raises coefficients to the r-th power. Cauchy–Schwarz and Parseval bound the Fourier correction for a set E by √|E|·(√p−1)^(−r). This uses no independence of S and Q before taking the Fourier correction.

The replay gives exact counts by integer convolution, not just rates. At p=7 and r=5 the numbers of banks with 0, 1, or 2 blind shifts are 3,456; 960; 3,360. At r=4 the counts with 1 or 3 blind shifts are 816 and 480. These are different from counting banks that fail at the *fixed* shift c=0 (1,320 and 366).

```js

function hist(p,r){
 let v=Array(p*p).fill(0n);v[0]=1n;
 for(let j=0;j<r;j++){let t=Array(p*p).fill(0n);for(let s=0;s<p;s++)for(let q=0;q<p;q++)for(let a=1;a<p;a++)t[((s+a)%p)*p+(q+a*a)%p]+=v[s*p+q];v=t;}
 let blind=0n,dist=[0n,0n,0n,0n];
 for(let s=0;s<p;s++)for(let q=0;q<p;q++){
   if(r===p-2?(3*s*s+q)%p===0:s===0||(s*s+q)%p===0)blind+=v[s*p+q];
   let z=0;for(let c=0;c<p;c++)if(r===p-2?(12*c*c+12*c*s+3*s*s+q)%p===0:
     ((2*c+s)*(4*c*c+4*c*s+s*s+q))%p===0)z++;
   dist[z]+=v[s*p+q];
 }
 return {p,r,blind:String(blind),total:String(BigInt(p-1)**BigInt(r)),dist:dist.map(String)};
}
const ans=[7,11,17,31].flatMap(p=>[hist(p,p-2),hist(p,p-3)]);
if(ans[0].blind!=="1320"||ans[1].blind!=="366")throw Error("p7");

if(String(ans[0].dist)!=="3456,960,3360,0"||String(ans[1].dist)!=="0,816,0,480")throw Error("shift profile");
```
