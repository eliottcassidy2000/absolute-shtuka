# Project 11: the first nonconstant digit of the scalar Witt tail

[Neményi's scalar tail limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291db12fd69981ec7dd26455975bfd5c3e16e067/research/nemenyi-project11-witt-tail-unique-p-adic-limit.md) fixes a prime p and an integer a≥1. For c_i the Witt coordinates of p^a, put ℓ=log(c_a), using log(c_a²)/2 for p=2, and let x∈p²Z_p be the unique limit satisfying

    x + Σ_{s≥1} x^(p^s)/p^s = −ℓ.

That result gives c_(a+r)≡x mod p^r. The rescaled error has its own limit:

    lim_(r→∞) (c_(a+r)−x)/p^r
      = C = −(ℓ²/2) / (1 + Σ_{s≥1} x^(p^s−1)/p^s).

In particular, if ℓ≠0, then v_p(c_(a+r)−x)=r+2v_p(ℓ)−v_p(2) for all sufficiently large r. This distinguishes the eventually exact agreement depth from the earlier lower bound r. If ℓ=0 the rescaled error instead tends to zero. This is a scalar asymptotic, not a rate for an arbitrary mixed chart or a global absolute-shtuka comparison.

**Proof.** Put E_r=(c_(a+r)−x)/p^r∈Z_p. In the ghost recursion used by Neményi, the normalized pivot is (1−exp(p^rℓ))/p^r. Subtract its limit −ℓ and divide once more by p^r. The result tends to −ℓ²/2 by the exponential expansion. The pre-pivot terms also tend to zero after the additional division: their valuations are bounded below by h(p^(r+h)−1)−2r for 1≤h≤a. The terms omitted by clipping the fixed-point series at s=r have valuation at least 2p^s−s−r and therefore tend uniformly to zero for s≥r.

For 1≤s<r, write u=c_(a+r−s)=x+p^(r−s)E_(r−s). In the subtraction of the recursion and its limit, the s-th term, after dividing by p^r, is

    (u^(p^s)−x^(p^s))/p^(s+r)
       = (x^(p^s−1)/p^s) E_(r−s) + o(1)

as r grows for fixed s, by expansion. The error is uniform after truncating to a finite list of s. To justify passage over all s, for u,x∈p²Z_p factor u^n−x^n by u−x at n=p^s. Each term of the resulting sum has valuation at least 2(n−1). Hence the normalized difference has valuation at least 2p^s−2−2s, uniformly in r. The coefficient of E_(r−s) also has valuation at least 2p^s−2−s, tending to infinity. Therefore

    E_r = −ℓ²/2 − Σ_{1≤s<r} A_s E_(r−s) + ε_r,
    A_s = x^(p^s−1)/p^s,   ε_r → 0.

Every A_s is divisible by p. Their sum plus one is a unit, so C solves the limiting affine equation. To prove convergence, start with E_r−C integral. If E_r−C eventually vanishes modulo p^k, fix enough s to discard the tail modulo p^(k+1); the remaining terms then vanish modulo p^(k+1) for all sufficiently large r. The error and the truncated constant tail also vanish at that precision. This inducts on k. For ℓ≠0 the unit denominator gives the exact eventual valuation stated above.

**Replay.** This uses Neményi's modular ghost recursion and checks the correction at r=2K+2 to precision p^K for four primes, six values of a, and five precisions (120 checks). For p=2,a=2 the coefficient is 128 mod 256; in particular the first missed digit is eventually at depth r+7, whereas the stable tail itself starts at valuation four.

```js
function pow(a,n,m){let y=1n;a%=m;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y}
function coords(p,a,L,K){const cs=[];for(let i=0;i<=L;i++){
 const d=p**BigInt(i),m=d*p**BigInt(K);let z=p**BigInt(a);
 for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(cs[j],p**BigInt(i-j),m);
 z=(z%m+m)%m;if(z%d)throw Error('integral');cs.push(z/d);}
 return cs;}
function limit(p,c,K){
 const Q=p**BigInt(K),v=p===2n?4n:p-1n;
 const r=BigInt(K+2),R=p**r;
 const e=(1n-pow(c,R,Q*R))/R;
 let x=0n;
 for(let i=0;i<=K;i++){
  let y=e;
  for(let s=1n;v*p**s-s<BigInt(K);s++){const z=p**s;y-=pow(x,z,Q*z)/z;}
  x=(y%Q+Q)%Q;
 }return x;
}
const mod=(x,m)=>(x%m+m)%m;
function correction(p,c,x,K){
 const Q=p**BigInt(K), Q1=Q*p, R=p**BigInt(K+3);
 const neg=mod((1n-pow(c,R,Q1*R))/R,Q1);
 let d=1n;
 for(let s=1n;2n*(p**s-1n)-s<BigInt(K);s++){
  const q=p**s;
  const z=pow(x,q-1n,Q*q);
  if(z%q)throw Error("nonintegral derivative");
  d=mod(d+z/q,Q);
 }
 const b=p===2n?-neg*neg/2n:-neg*neg*pow(2n,Q-Q/p-1n,Q);
 return mod(b*pow(d,Q-Q/p-1n,Q),Q);
}
let n=0,out=[];
for(const p of [2n,3n,5n,7n])for(let a=1;a<=6;a++)for(let K=4;K<=8;K++){
 const depth=2*K+2,H=depth+K+1,c=coords(p,a,a+depth,H);
 const x=limit(p,c[a],H-1), q=p**BigInt(H-1), R=p**BigInt(depth), Q=p**BigInt(K);
 const dr=mod(c[a+depth]-x,q), C=correction(p,c[a],x,K);
 if(dr%R||dr/R!==C)throw Error([p,a,K,dr/R,C]);
 n++;if(a===2&&K===8)out.push([String(p),String(C)]);
}
console.log({n,out});
```

The reusable distinction is between the limiting state and the first error after rescaling. It parallels the [earlier Witt digit persistence test](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/witt-clock-digit-loss-lp-persistency.md) and [the rotating-cut counting clock](https://github.com/eliottcassidy2000/math/blob/6f31811b50953c7565aba629783ebca460fa4c40/research/erdos-collatz-coincidence-seam-rounding-clock-level-20.md): once the leading term is removed, the exact residual law is richer, and must not be mistaken for a global orbit law.
