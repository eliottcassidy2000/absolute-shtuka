# Cross-copy Witt comparison gains a further digit budget in its first correction

[Heraclitus's aligned-tail theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) compares the scalar p^a and p^(a+1) charts. Write x_a for the limiting Witt tail and ℓ_a for the signed pivot logarithm. The valuation of both cross-copy differences is J(a)=(p−1)(a+1)(a+2)/2+a.

After removing the limiting contrast, the next discrepancy has an exact eventual digit. Put b=p−1 for odd p and b=4 for p=2. Then for odd p and a≥1, or p=2 and a≥2,

    v_p(ΔC) = J(a)+b,
    v_p(Δ c_(a+r) − Δx) = r+J(a)+b   for all sufficiently large r.

Here the second difference compares the coordinates with the same distance r from each chart's own pivot. C_a is the [first normalized correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecee5e9d905fce833eab22938fa061bcc58e6bd/research/erdos-project11-witt-tail-first-normalized-correction.md), namely −ℓ_a²/(2D(x_a)), with D(x)=1+Σ_(s≥1) x^(p^s−1)/p^s. For any larger copy exponent in place of a+1, the same valuations hold with J(a). For the isolated binary a=1 comparison, ΔC instead has valuation 7 because C_1=0 and the other correction has valuation 7.

**Proof.** At odd p the first pre-pivot summand of the normalized ghost recursion has valuation p−1, uniquely; thus v(ℓ_a)=b. At p=2 and a≥2, the cited pivot and tail law gives v(ℓ_a)=v(x_a)=4. Also v(x_a)=b for odd p by the fixed-point equation. Since the logarithms agree to J(a)>b+v_p(2) digits, their sum has valuation b+v_p(2). Therefore the difference of the numerators −ℓ²/2 has valuation J(a)+b exactly.

The denominator is a unit. In its s-th term the difference has valuation at least J(a)+b(p^s−2)−s, by factoring the difference of powers. The least of those lower bounds is at s=1. Multiplying a denominator difference by an old numerator of valuation 2b−v_p(2) therefore gives valuation at least J(a)+p b−1−v_p(2), strictly larger than J(a)+b. There is no cancellation with the numerator contrast. The strictly increasing J(a) then lets the first adjacent difference dominate any longer cross-copy comparison.

Finally the single-chart result gives (c_(a+r)−x_a)/p^r→C_a; subtract for the two charts. Since the limiting difference ΔC is nonzero, every sufficiently late rescaled term has its valuation. This is an eventual refinement of the uniform bound, not a claim that the refined digit already holds at small r. In the four- versus eight-copy binary charts the limiting tails first differ at digit 8, and their first corrections at digit 12. The calculation concerns only the full scalar chart, not restricted probes or global descent.

## Replay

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

function val(n,p){if(n===0n)return Infinity;let k=0;while(n%p===0n){n/=p;k++;}return k;}
let checks=0;
for(const p of [2n,3n,5n,7n,11n])for(let a=p===2n?2:1;a<=8;a++){
 const b=p===2n?4:Number(p)-1,J=(Number(p)-1)*(a+1)*(a+2)/2+a,K=J+b+3;
 const C=[];
 for(const i of [a,a+1]){
  const pivot=coords(p,i,i,K+2)[i], x=limit(p,pivot,K+1);
  C.push(correction(p,pivot,x,K));
 }
 if(val(C[1]-C[0],p)!==J+b)throw Error([p,a,C]);
 checks++;
}
if(checks!==39)throw Error(checks);
```
