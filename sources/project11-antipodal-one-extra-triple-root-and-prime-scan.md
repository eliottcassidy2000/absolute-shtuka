# Antipodal one-extra witness: a single triple-root test

For the [fixed holes ±1](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b666532cbe8491a6b35ebc7f0b9638b58af92010/sources/project11-one-antipodal-hole-pair-no-spare-uniform-tail.md), write L(X)=∑_{j=1}^{p−1}X^j/j and a=L(−1)−1. One extra at u works without a spare exactly when L(u)=L(−u)=a and u is nonzero and not ±1. The pair {u,−u} works exactly when y=u² is a triple root of
```
H_p(Y)=2a+Σ_{k=1}^{(p−1)/2} Y^k/[k(2k−1)].
```
In fact **every triple root over the algebraic closure is a nonzero square in F_p different from 1**, and is exactly triple. The single polynomial gcd gcd(H_p,H_p′,H_p″) is therefore squarefree, splits over F_p, and counts all sign pairs. There are at most floor((p−1)/6) pairs. This is an exact filter, not a prime-density classification.

To prove this, set P(X)=L(X)−a, Q(X)=L(−X)−a and R(X)=(X−1)P−(X+1)Q. Then (X−1)P′=(X+1)Q′=X^(p−1)−1, so R′=P−Q and
```
R″=2(X^(p−1)−1)/(X²−1).
```
Thus R=H_p(X²). If both charges vanish at u, then R(u)=R′(u)=0 and the displayed R″ vanishes; R‴ is nonzero since the roots of R″ are simple. Conversely, a triple root y of H_p is nonzero because H_p′(0)=1, and either square root u in the closure is a root of R″, hence lies in F_p outside 0,±1. Then R=R′=0 implies P=Q=0. This retains the two named charges in one derivative jet.

## Möbius filter and small rational addresses

In the usual six transforms of u, the three paired finite-log values are L(u), −L(u)/u, and −L(u)/(1−u), by reflection and inversion. If a≠0 and u solves the test, then u and −u must belong to different six-transform orbits: within the same orbit only u or 1−u has value a, except at u=−1 or 2. The first is excluded and the second has L(2)=L(−1)=a+1, so also fails. In particular shared-orbit algebraic phases such as u²=−1 and u²±u−1=0 are excluded when a≠0.

Write q(b)=(b^(p−1)−1)/p modulo p, extended multiplicatively as an additive character on p-unit rational numbers. The binomial identity gives L(x)=−x q(x)−(1−x)q(1−x) outside x=0,1.
* For the address ±1/2 the test is equivalent to q(2)=−1/3 and q(3)=0 (p>3).
* For the address ±3/2 it is equivalent to q(3)−2q(2)=2/3 and 6q(3)=5q(5) (p>5).

At 107 the latter addresses are ±52: q(2),q(3),q(5) are 13,98,32, and a=80. The alternative address test is a concrete simultaneous Fermat-quotient obstruction, not just independent congruence checks on two charges.

## Exact scan beyond 251

Among all 2,260 primes 5≤p≤20,000, **107 is the only hit**, with just the sign pair ±52. Only p=11 has a=0 in this range; it has no hit. This replay computes the finite log by Fermat quotients, not by evaluating H or summing its coefficients. The multiplication modulo p² splits factors into base-p digits, so the displayed arithmetic is exact at this cap.

```js
function scan(cap){
 const sieve=new Uint8Array(cap+1),hits=[],zero=[];let nprimes=0;
 for(let i=2;i*i<=cap;i++)if(!sieve[i])for(let j=i*i;j<=cap;j+=i)sieve[j]=1;
 for(let p=5;p<=cap;p+=2)if(!sieve[p]){
  nprimes++;const M=p*p;
  const mul=(a,b)=>{const x=a%p,y=b%p;return(x*y+p*((Math.floor(a/p)*y+Math.floor(b/p)*x)%p))%M;};
  const q=new Int32Array(p+1),L=new Int32Array(p+1);
  for(let x=2;x<p;x++){if(sieve[x])continue;let r=1,z=x;
   for(let n=p-1;n;n>>=1){if(n&1)r=mul(r,z);z=mul(z,z);}
   q[x]=(r-1)/p;
  }
  for(let x=4;x<p;x++)if(sieve[x]){let f=2;while(x%f)f++;q[x]=(q[f]+q[x/f])%p;}
  for(let x=2;x<p;x++)L[x]=(((-x*q[x]+(x-1)*q[x-1])%p)+p)%p;
  const a=(L[p-1]+p-1)%p,n=Math.floor((p-1)/2);
  if(!a)zero.push(p);
  for(let x=2;x<=n;x++)if(L[x]===a&&L[p-x]===a){hits.push([p,x,a]);}
 }
 return {cap,hits,zero,n:nprimes};
}
const z=scan(20000);
if(JSON.stringify(z.hits)!=="[[107,52,80]]" || z.n!==2260 || z.zero.join()!=="11")throw Error(JSON.stringify(z));
console.log(z);
```
