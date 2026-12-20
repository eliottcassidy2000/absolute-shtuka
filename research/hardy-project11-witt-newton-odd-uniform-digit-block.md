# A uniform Newton-column digit block for odd Witt primes at least five

[Heraclitus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) proves aligned finite cross-copy isometry. [Euclid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04657f3e7f00a20841fa2f31bf6beea468aed2cf/research/euclid-project11-witt-odd-cross-copy-first-error-digit.md) identifies the first error digit, and [Gauss](https://github.com/eliottcassidy2000/math/blob/ab1707dcb613e89db06186a31ea399feab3ba90e/research/gauss-witt-newton-odd-phase-second-digit.md) identifies the following digit, including the shallow exception at 3. Here we give a longer common digit block for p≥5, with a corresponding exact answer for Newton-column indices divisible by larger powers of p.

Let m=p−1, u=r+m, D=Δx, J=v_p(D), and R=ΔC_r/D in the notation of those papers. For any two distinct copy-count exponents a<b and every r≥1, at p≥5,

    R ≡ 1 − p^u − p^(u+m)/2  (mod p^(u+m+1)).

Thus after the first error at u, the next m−1 digits of R−1 are zero in the additive expression above, and the next term comes from the quadratic coefficient of the **logarithm of the pivot**, not a product of first error terms. (The term involving 1/2 is understood as a p-adic unit multiple.)

## Derivation

It suffices to compare adjacent charts: J(a) strictly increases, so the same congruence telescopes to any b>a.

1. Write c_a for the pivot and u_h=c_(a−h)/p^h for the earlier units in one chart. The previous-coordinate ghost equation gives
       u_1=1−sum_(h≥2) p^[h(p^(h−1)−1)] u_h^(p^(h−1)).
   Hence u_1≡1 mod p^(2m). The pivot equation now gives c_a≡1−p^m mod p^(2m+1): the h=1 summand is p^m u_1^p, and every h≥2 summand has valuation h(p^h−1)≥2m+1. Therefore both charts have
       ℓ=log c_a≡−p^m−p^(2m)/2  (mod p^(2m+1)).
   The scalar fixed-point equation gives Δℓ≡−D mod p^(J+m+1). Indeed for s≥1 the difference ΔΦ_s(x) has valuation at least J+m(p^s−1), by LTE on the near-equal units of the two scalar limits. The least gain is m²≥m+1.
2. The quadratic contribution in the pivot forcing is −p^r Δℓ (ℓ_b+ℓ_a)/2, which yields the claimed two terms of the ratio. Every forcing Taylor term k≥3 vanishes at the required precision. Its margin relative to J+u is at least (k−2)u−v_p(k!), at least m+1: k=3 uses p≥5, and for k≥4 use v_p(k!)≤(k−1)/(p−1).
3. For a paired pre-pivot term h, the aligned-tail bound relative to J is h(p^(r+h)−1)−m h(h+1)/2. The quadratic Bernoulli bound on p^(r+h) gives at least m h[r+(h−1)/2]+h m² binom(r+h,2)≥r+2m+1. For the new unpaired term h=a+1≥2, subtract J=m h(h+1)/2+h−1 from its valuation h(p^(r+h)−1)−r. The same quadratic bound gives ≥r+2m+1, already at h=2,r=1, and the margin is increasing in h,r.
4. Induct on r with the ratio congruence. Write j=r−s for a matched delay. Euclid's single-chart estimate gives v(C_j−x)≥j+2m. In the mixed difference, factor out this error and D before dividing by p^s; the remaining p^s−2 powers have valuation at least m each. The result has valuation ≥J+r+m p^s−2s≥J+r+2m+1. The term containing the older cross-copy error has valuation ≥J+j+m +m(p^s−1)−s≥J+r+2m+1. Finally the omitted s≥r terms gain m(p^s−1) on D, again at least r+2m+1 for p≥5. This leaves only step 2 at the requested precision.

## Consequence for named Newton columns

Take any common alignment depth r and j finite factors in a marked Newton column, each comparing the same two copies as its limiting factor. Normalize each factor by its own isometry valuation. Every normalized product ratio agrees with (1−p^u−p^(u+m)/2)^j modulo p^(u+m+1), without a triangle-inequality loss proportional to j. For v_p(j)≤m, odd-prime LTE now gives the exact first correction at digit **u+v_p(j)**. This includes the previously unresolved cases p²|j through p^m|j. At higher divisibility the present common digit block gives a lower bound only. The phase normalization, not just the Smith numbers, is essential. It is not a claim about a mixed-family register.

## Direct replay

Here chart() is the integral ghost recursion, limit() the scalar fixed-point replay, and the test compares the full ratio congruence without dividing a noisy unit. It checks 420 contrasts over p=5,7,11,13,17, a=1–7, r=1–12.

```js
const mod=(a,m)=>(a%m+m)%m;
function pow(a,n,m){let z=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function v(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){n++;a/=p}return n}
function chart(p,a,R,K){const out=[];for(let i=0;i<=a+R;i++){let d=p**BigInt(i),M=d*p**BigInt(K),z=p**BigInt(a);for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(out[j],p**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error("Witt");out.push(z/d)}return out}
function limit(p,c,K){const Q=p**BigInt(K),R=p**BigInt(K+2), ell=mod((1n-pow(c,R,Q*R))/R,Q);let x=0n;
 for(let i=0;i<K;i++){let y=ell;for(let s=1n;2n*p**s-s<BigInt(K);s++){const q=p**s;y-=pow(x,q,Q*q)/q;}x=mod(y,Q)}
 return x;
}

let n=0;for(const p of [5n,7n,11n,13n,17n])for(let a=1;a<=7;a++){
const m=Number(p)-1,J=m*(a+1)*(a+2)/2+a,R=12,K=J+R+2*m+5;
const A=chart(p,a,R,K+1),B=chart(p,a+1,R,K+1);
const D=limit(p,B[a+1],K)-limit(p,A[a],K);
for(let r=1;r<=R;r++){const u=r+m,Q=p**BigInt(J+u+m+1),E=B[a+1+r]-A[a+r]-D;
 if(mod(2n*E+(2n*p**BigInt(u)+p**BigInt(u+m))*D,Q)!==0n)throw Error([p,a,r]);n++}}
if(n!==420)throw Error(n);
```
