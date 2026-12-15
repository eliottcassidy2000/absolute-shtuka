# Integral depth banks and their exact Frobenius lift count

In balanced rank r≥2 and depth b, let X_j be the angular scalar matrix at any nontrivial weight. A bank assigns the same integer w_d to all column marks of order p^d. The exact denominator exponent of X_j diag(w) X_j^(-1) is
```text
max(0, max_(1≤d<b) ((r−1)(b−d) − v_p(w_d−w_(d+1)))).
```
Thus the ring A of integral banks has adjacent congruences with budgets s_d=(r−1)(b−d). The formula extends [Euler's rank-two depth-bank calculation](https://github.com/eliottcassidy2000/math/blob/405951ba55560f34c09dba15a4b2800aa1390e60/research/scalar-angular-depth-constant-banks-full-denominator.md). The additive index of A in Z^b is p^((r−1)b(b−1)/2).

There is a second exact result: the number of p-Frobenius lifts of this **depth-bank ring itself** is independent of r≥2. It obeys F_1=1, F_(b+1)=bF_b+1, hence
```text
F_b = (b−1)! Σ_(j=0)^(b−1) 1/j!
    = floor(e (b−1)!)       for b≥2.
```
Each is part of a commuting family with identity lifts at all other primes. This is a scalar comparison algebra, not a claim about unrestricted weights at individual marks or the original Lean projective construction.

## The all-rank denominator

Use the [balanced-rank wave decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5601bb464c3e966a10ba3c7324e5ceafeca0780/sources/scalar-angular-balanced-higher-rank-determinant.md). Input layer d with wave t is carried to output layer a=b+t−d with that same wave. Each wave map is invertible there. A depth-constant bank commutes with the individual wave maps up to scalar, so its conjugate acts in output layer a by c_t=w_(b+t−a) on wave t. If E_t averages fibers of depth a→t, its matrix is c_a I+Σ_(t<a)(c_t−c_(t+1))E_t. The off-diagonal entry at deepest shared ancestor ℓ is the sum of (c_t−c_(t+1))/p^((r−1)(a−t)) through t=ℓ. Every possible ancestor depth occurs, as all nonterminal fibers have p^(r−1)>1 children. Taking adjacent differences of such partial sums isolates each exact denominator; the diagonal adds only c_a. Substituting d=b+t−a gives the result, and the deepest output tests every d. Passing from w to w_b and the consecutive differences is a unimodular change of coordinates, so the index follows by multiplying the edge indices. In rank one there are no nonconstant waves, the order is Z^b, and the denominator is zero.

## Frobenius lifts are rootward maps with a last-jump count

Any unital endomorphism of A extends to Q^b and is pullback by a function ρ from the depth set to itself. All w_d agree mod p if b>1, so the pointwise values w_(ρ(d))−w_d^p are all divisible by p. To lie in pA, this difference also has to satisfy *one more* digit at every edge, rather than just the visible congruence. The term w_d^p−w_(d+1)^p already has valuation at least s_d+1 by the binomial theorem. For two distinct indices x,y the weakest universal valuation for w_x−w_y is s_(max(x,y)−1): it is achieved by allowing just the weakest intervening edge to change. Thus the endomorphism lifts Frobenius exactly if at every adjacent d either ρ(d)=ρ(d+1), or both images are at most d. This condition automatically guarantees preservation of A itself. At a prime other than p the localized order is the full split product, so on its reduction only the identity function gives Frobenius. Its lift is therefore unique and commutes with all the p choices.

To count p choices, there are b constant functions. Any nonconstant function has a last jump between positions d and d+1. Its initial part is an allowed length-d function on labels at most d (earlier jumps force that bound, and otherwise it is constant at its last initial value). The last constant string is any of d−1 other labels. Thus F_b=b+Σ_(d<b)(d−1)F_d; subtract adjacent formulas to get F_(b+1)=bF_b+1. The displayed formula follows by induction and the tail of the exponential series is strictly between zero and one after multiplication by (b−1)! for b≥2.

Moreover each nonconstant lift has exactly one fixed depth: on its initial constant run that value is itself a depth in the run, by the first-jump constraint; at every later position the value is strictly smaller than the position. Thus all iterates land at the same root. The allowed families are not limited to a single shift; the binomial edge check is the reason all these different scalar choices coexist.

## Replay

Direct integral products at p=3,r=3,b=2 check the budgets on banks (0,1), (0,3), (0,9), without a rational splitting. Repeated functions through b=6 are exhaustively counted by the local condition and checked to have one common fixed point.

```js
function depthDenoms(){
 const p=3,r=3,b=2,q=9,N=q**r,seen=new Uint8Array(N),V=[];
 for(let n=1;n<N;n++)if(!seen[n]){
  const x=[n%q,Math.floor(n/q)%q,Math.floor(n/q**2)],h=x.some(t=>t%p)?q:p;
  for(let u=1;u<h;u++)if(u%p)seen[x.reduce((s,t,i)=>s+(t*u%q)*q**i,0)]=1;
  V.push({x,h});
 }
 const A=V.map(v=>V.map(u=>{const c=v.x.reduce((s,t,i)=>s+t*u.x[i],0)%q;return c===3?v.h/p:c===6?-v.h/p:0;}));
 function val(x){if(!x)return Infinity;let n=0;while(x%p===0){n++;x/=p;}return n;}
 return [1,3,9].map(w=>{
  let a=Infinity;
  for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++){
   let x=0;for(let k=0;k<V.length;k++)if(V[k].h===q)x+=A[i][k]*w*A[k][j];
   a=Math.min(a,val(x));
  }
  return Math.max(0,r*b-1-a);
 });
}
function lifts(b,factor){
 const s=i=>factor*(b-i),out=[];let ok=0;
 for(let t=0;t<b**b;t++){
  const f=Array.from({length:b},(_,i)=>1+Math.floor(t/b**i)%b);
  let rule=true,edge=true;
  for(let d=1;d<b;d++)if(f[d-1]!==f[d]){
   rule&&=Math.max(f[d-1],f[d])<=d;
   edge&&=s(Math.max(f[d-1],f[d])-1)>=s(d)+1;
  }
  if(rule!==edge)throw Error("edge");
  if(rule){ok++;for(let i=1;i<=b;i++){let x=i;for(let j=0;j<b;j++)x=f[x-1];if(x!==f[f[0]-1]||f[x-1]!==x)throw Error("root");}}
 }
 return ok;
}
const a=depthDenoms(), b=[1,2,3,4,5,6].map(n=>lifts(n,2));
if(String(a)!=="2,1,0"||String(b)!=="1,2,5,16,65,326")throw Error("replay");
console.log(a,b);
```

## Archive transfers

- [Central factorial recurrence and master polynomial](https://github.com/eliottcassidy2000/math/commit/78f6558a2e28f92713d2bdb1ead76adbadcebcea) motivates factoring out a factorial growth budget. Here a last-jump decomposition gives the exact exponential truncation, not the archived factorial polynomial.
- [Natural numbers as cluster sizes](https://github.com/eliottcassidy2000/math/commit/100628455f65972e772359cf8bd1494c37691485) suggests comparing an integer count with the object that realizes it: the nonconstant stretches of ρ cannot be counted independently.
- [Tiling-tree factorization failure](https://github.com/eliottcassidy2000/math/commit/3cd09c560b5e792da99234c67141a956d7bfe8e4) cautions that level counts do not substitute for shared-ancestor data. The determinant wave dimensions give no exact denominator until partial sums are compared at named ancestors.
