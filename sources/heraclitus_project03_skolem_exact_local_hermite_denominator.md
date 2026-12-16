# Project 03: the exact interpolation denominator is the last Smith factor

## The released proof edge

In the original archive, [M29836, w414228](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M29836.lean#L65-L125) proves the interpolation spec w565012 by constructing the evaluation matrix with entries k^j α_i^k. Initial uniqueness proves invertibility, not an arithmetic inverse bound by itself. The proof chooses D = det V and uses Cramer numerators. Its ordinary uniform house cap is N! (N^N (M+1)^N)^N. The original [M24575, w066276](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M24575.lean#L9-L53) accepts interpolation as an input and propagates the resulting polynomials from the first N values into a recurrence solution. [M85133](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M85133.lean#L25-L59) supplies w414228 to its several assemblies. The pinned [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/39b84ff7eb41ca90fff24c2e70e7a3136bcb5999/Edition/P/Roth/E/ExponentialPolynomialInterpolationBounds.lean#L70-L131) preserves the matrix, determinant and Cramer choices. The nearby [positivity consumer](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/39b84ff7eb41ca90fff24c2e70e7a3136bcb5999/Edition/P/Roth/E/EffectiveAlgebraicDataBound.lean#L131-L144) still uses the uniform bound. Checked here against source text, not recompiled. At this reading pin the newest merge #1040 is the cyclotomic zeta trace, a separate lane.

Below is an independent refinement of the *local denominator* on that exact interpolation matrix. It does not substitute a smaller archimedean house bound into the downstream specification, prove Skolem, or recover the absolute shtuka.

## The exact local minimum

Work in a characteristic-zero discretely valued field, with valuation ring O, normalized valuation v and distinct nonzero integral roots α_i. Omit zero multiplicities. Write m_i for positive multiplicities and N for their sum. V maps monomial-basis coefficient vectors to the first N values. Let e be the least exponent such that π^e V^(-1) sends every integral right side to integral coefficients. This is the last local Smith exponent, not the sum of all Smith exponents.

For each i define
```
Q_i(T) = product over s != i of (T - α_s)^m_s
t_{i,r} = [x^r] 1 / Q_i(α_i + x)
```
with the inverse in formal power series over the fraction field. Then, exactly,
```
e = max over i and 0 <= j < m_i of
    { v(j! α_i^j) - min_{0 <= r < m_i-j} v(t_{i,r}) }.
```
This formula remains valid at bad residue primes and when some α_i are nonunits. A coordinate right side attains the worst denominator: the largest negative valuation occurs at an entry of the inverse, and its column is the inverse image of a standard basis vector. Thus the worst case is already present among 0/1 initial values.

## Proof

Put H_{k,(i,r)} = binomial(k,r) α_i^(k-r), interpreted as zero for k<r. The transpose H^T evaluates Taylor coefficients at the roots. The falling-factorial expansion of k^j gives V=H D U, where D has the diagonal entries r! α_i^r. The blocks of U are the upper-unitriangular matrices of Stirling numbers of the second kind. Multiplication by U or its inverse preserves the integral coefficient lattice. Accordingly e is the maximum denominator valuation across rows of D^(-1) H^(-1).

The row of H^(-1) at (i,j) is the coefficient vector of the Hermite cardinal polynomial
```
(T-α_i)^j Q_i(T) · sum_{0 <= r < m_i-j} t_{i,r} (T-α_i)^r.
```
Indeed all other root jets vanish and at α_i the polynomial is congruent to (T-α_i)^j modulo (T-α_i)^m_i. The first two factors form a monic integral polynomial, so multiplying by them does not change the minimum coefficient valuation (Gauss's lemma; reduce the normalized factors modulo the maximal ideal). Translation by α_i also leaves that minimum unchanged, since both translations are integral matrices. The row minimum is therefore the minimum displayed for the truncated inverse, with the exact loss v(j! α_i^j) from D. This proof tracks the same row throughout; it cannot replace a named row minimum by that of a different row.

## Sharp checks

- **One root, multiplicity m.** The exact local exponent is v((m−1)! α^(m−1)); the D used in the source has valuation sum of v(j! α^j) for 0≤j<m. For α=2,m=5 at 2, the exponents are 7 versus 15.
- **Two roots.** For the i-side, put δ=α_i−α_s. Its inverse coefficient is (−1)^r binomial(m_s+r−1,r) δ^(−m_s−r). This gives the full wild-prime formula with no determinant computation. If both roots are units and the residue characteristic p>N, the exact common exponent is (N−1)v(δ). The determinant exponent is m_i m_s v(δ), since the Taylor evaluation determinant is δ^(m_i m_s) up to sign and all factorial and root factors are units. At α=1,8, multiplicities 3,3, the least denominator at 7 has exponent 5, not the determinant's 9.
- **Simple roots.** This is the maximum over i of v(product_{s≠i}(α_i−α_s)), the classical denominator in Lagrange interpolation. If all root differences are units, the exact local contribution is just max_i v((m_i−1)! α_i^(m_i−1)).
- **What still has to glue.** Every local exponent can be converted into a universal integer denominator using the maximum of the corresponding ceilings divided by the ramification index over each rational prime. That does not by itself give the optimal denominator as an algebraic integer with small house, or a replacement bound on all resulting numerators. The source uses both features. This is the distinction between a first failed local coefficient and a global norm estimate, as in the [mixed lower-envelope work](https://github.com/eliottcassidy2000/absolute-shtuka/blob/410463695a152ed8c9152a65868f087366c7abe5/sources/project04-switching-smith-minors-pruned-lower-envelope.md).

## Exact fixtures

The standalone calculation compares the formula against the determinant/minor ideal on 3,240 deterministic integer-root/place fixtures, and checks the two displayed sharp exponents.
```js
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function rat(a,b){if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const plus=([a,b],[c,d])=>rat(a*d+b*c,b*d), times=([a,b],[c,d])=>rat(a*c,b*d);
function vp(a,p){if(a===0n)return Infinity;let w=0;while(a%p===0n){a/=p;w++;}return w;}
function bin(m,r){let x=1n;for(let i=1;i<=r;i++)x=x*BigInt(m+1-i)/BigInt(i);return x;}
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;}
function calc(a,m,p){
 let D=0;
 for(let i=0;i<a.length;i++){
  let t=Array.from({length:m[i]},(_,j)=>j?[0n,1n]:[1n,1n]);
  for(let s=0;s<a.length;s++)if(i!==s){
   const d=a[i]-a[s];
   const u=t.map((_,j)=>rat(bin(m[s]+j-1,j)*(j%2?-1n:1n),d**BigInt(m[s]+j)));
   t=t.map((_,j)=>Array.from({length:j+1},(_,r)=>times(t[j-r],u[r])).reduce(plus,[0n,1n]));
  }
  const w=t.map(([x,y])=>vp(x,p)-vp(y,p));let v=Infinity;
  for(let r=0;r<m[i];r++){
   v=Math.min(v,w[r]);const j=m[i]-1-r;
   D=Math.max(D,vp(fact(j)*a[i]**BigInt(j),p)-v);
  }
 }
 return D;
}
function det(A){
 const n=A.length;if(!n)return 1n;
 const B=A.map(a=>a.slice());let old=1n,sg=1n;
 for(let k=0;k<n-1;k++){
  let r=k;while(r<n&&B[r][k]===0n)r++;if(r===n)return 0n;
  if(r!==k){[B[r],B[k]]=[B[k],B[r]];sg=-sg;}
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
   const x=B[i][j]*B[k][k]-B[i][k]*B[k][j];if(x%old)throw Error("Bareiss"); B[i][j]=x/old;
  }
  old=B[k][k];
 }
 return sg*B[n-1][n-1];
}
function pair(a,m,ps){
 const N=m.reduce((x,y)=>x+y,0);
 const V=Array.from({length:N},(_,k)=>a.flatMap((x,i)=>Array.from({length:m[i]},(_,j)=>BigInt(k)**BigInt(j)*x**BigInt(k))));
 const D=det(V), minors=[];
 for(let k=0;k<N;k++)for(let j=0;j<N;j++)minors.push(det(V.filter((_,r)=>r!==k).map(r=>r.filter((_,c)=>c!==j))));
 const actual=ps.map(p=>vp(D,p)-Math.min(...minors.map(x=>vp(x,p))));
 const predicted=ps.map(p=>calc(a,m,p));
 if(String(actual)!==String(predicted))throw Error(JSON.stringify({a:a.map(String),m,actual,predicted}));
 return [ps.map(p=>vp(D,p)),actual];
}
const primes=[2n,3n,5n,7n,11n,13n];
let seed=333333,checks=0;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
for(let r=0;r<540;r++){
 const n=1+rnd(3),a=[],m=[];
 while(a.length<n){const x=BigInt(rnd(41)-20);if(x&&!a.includes(x))a.push(x);}
 for(let i=0;i<n;i++)m.push(1+rnd(3));
 if(m.reduce((x,y)=>x+y,0)>7)m[0]=1;
 pair(a,m,primes);checks+=primes.length;
}
const z=[pair([1n,8n],[3,3],[7n]),pair([2n],[5],[2n])];
if(JSON.stringify(z)!=="[[[9],[5]],[[15],[7]]]")throw Error(z);
console.log(checks,JSON.stringify(z));

```
