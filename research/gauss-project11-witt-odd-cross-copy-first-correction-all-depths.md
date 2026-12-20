# The odd-prime cross-copy correction is exact at every aligned depth

[Heraclitus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) proved the basic aligned-depth bound. [Erdős](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94b6225d3ae88dafc90487b267576a1483038113/research/erdos-project11-witt-cross-copy-first-correction.md) obtained the improved valuation eventually. Here the odd-prime result holds **for every r≥1**, with a named residual digit.

Let p be odd, m=p−1, a≥1, and let Δ compare p^(a+1) to p^a at equal depth r after their own pivots. Write X for the scalar limit, C_r for its finite aligned tail, and L for the pivot logarithm. Put J=m(a+1)(a+2)/2+a. Then
```
ΔC_r − ΔX ≡ −p^r Δ(L²)/2  (mod p^(J+r+m+1)).
v_p(ΔC_r − ΔX) = J+r+m.
(ΔC_r − ΔX)/p^(J+r+m) ≡ ΔL/p^J  (mod p).
```
The same congruence for any greater copy exponent follows by telescoping: after the first adjacent contrast the later errors have strictly greater valuation.

## Isolate the quadratic pivot term

The ghost recursion and symbols are as in Heraclitus. The pivot is 1−p^m mod p^(m+1): in its ghost equation the h=1 term has coefficient p^m times a unit congruent to 1, and all h≥2 terms have greater valuation. In fact every pre-pivot normalized unit is 1 mod p by applying the same ghost identity inductively at index i<a, where each earlier normalized power has a positive prefactor p^(h(p^h−1)). Hence L/p^m≡−1 mod p. The previous pivot comparison gives v(ΔL)=J.

An elementary estimate used twice below is the following. Put Φ_s(z)=p^(−s)z^(p^s), q=p^s. If v(z),v(w)≥m and d=v(z−w)≥m+1, then
```
v(Φ_s(z)−Φ_s(w)) ≥ d+m(q−1).
```
In the k-th binomial term use v(binomial(q,k))≥s−v(k) and k−1≥v(k).

First, the individual finite error e_j=C_j−X satisfies v(e_j)≥j+2m. The forcing error starts at p^j L²/2; higher terms have no smaller valuation. The smallest pre-pivot valuation is at least p^(j+1)−1−j≥j+2m. The omitted scalar terms have valuation at least m p^j−j≥j+2m. The matched delays obey the displayed estimate and its gain is at least s, so these bounds close by induction.

Now subtract the two ghost recursions and their two fixed-point equations, inducting on r. The normalized exponential forcing has quadratic term −p^r Δ(L²)/2. Each term of order k≥3 has valuation at least J+(k−1)(r+m)−v(k!)≥J+r+m+1.

* A shared pre-pivot unit at h has difference valuation J−m h(h+1)/2−h. Raising to the p^(r+h)-th power gains r+h (the units agree mod p). After its ghost prefactor the valuation is at least J−m h(h+1)/2−h+h p^(r+h)≥J+r+m+1. The unshared h=a+1 term has independent valuation h(p^(r+h)−1)−r≥J+r+m+1. Both numerical inequalities follow by expanding p^(r+h)=(1+m)^(r+h) through degree two.
* In a matched delay with j=r−s, replacing ΔC_j by ΔX costs at least J+j+m+m(q−1)≥J+r+m+1 by induction and the displayed estimate. The remainder is a mixed difference in e_j and δ=ΔX. Its δ^k term for 1≤k<q has valuation at least J+j+2m+(k−1)J+m(q−k−1)−v(k)≥J+j+mq≥J+r+m+1. The δ^q term cancels.
* An omitted scalar delay at s≥r has valuation at least J+m(p^s−1)≥J+r+m+1.

Only the displayed quadratic term remains. Because (L_(a+1)+L_a)/(2p^m)≡−1 mod p, its reduced residue is exactly the signed pivot digit. This comparison does not establish a corresponding binary all-depth formula or a global descent statement.

## Exact replay

All 280 tests, seven primes, five copy exponents, eight depths, are sharp.

```js
console.log((()=>{
const mod=(a,m)=>(a%m+m)%m;
function pow(a,n,m){let z=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function v(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){a/=p;n++}return n}
function chart(p,a,R,K){const out=[];for(let i=0;i<=a+R;i++){let d=p**BigInt(i),M=d*p**BigInt(K),z=p**BigInt(a);for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(out[j],p**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error("Witt");out.push(z/d)}return out}
function log(p,c,K){const Q=p**BigInt(K);return (pow(c,Q,Q*Q)-1n)/Q}
function limit(p,L,K){const Q=p**BigInt(K);let x=0n;for(let i=0;i<K;i++){let y=-L;for(let s=1n;2n*p**s-s<BigInt(K);s++){const q=p**s;y-=pow(x,q,Q*q)/q;}x=mod(y,Q)}return x}
let checks=0,sharp=0,records=[];
for(const p of [3n,5n,7n,11n,13n,17n,19n])for(let a=1;a<=5;a++){
 const J=(Number(p)-1)*(a+1)*(a+2)/2+a,R=8,K=J+R+Number(p)+5;
 const A=chart(p,a,R,K+1),B=chart(p,a+1,R,K+1);
 const L=log(p,A[a],K),M=log(p,B[a+1],K),X=limit(p,L,K),Y=limit(p,M,K);
 for(let r=1;r<=R;r++){
   const e=B[a+1+r]-A[a+r]-(Y-X),w=2n*e+p**BigInt(r)*(M*M-L*L);
   if(v(w,p)<J+r+Number(p))throw Error([p,a,r,v(w,p)].toString());checks++;
   if(v(e,p)!==J+r+Number(p)-1||mod(e/p**BigInt(J+r+Number(p)-1)-(M-L)/p**BigInt(J),p)!==0n)throw Error('digit');sharp++;
 }
 if(a===1)records.push([Number(p),v(L,p),v(B[2]-A[1],p),v(B[3]-A[2]-(Y-X),p)]);
}
return {checks,sharp,records};
})());
```
