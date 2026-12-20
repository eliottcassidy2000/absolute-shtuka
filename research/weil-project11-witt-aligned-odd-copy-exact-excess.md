# The aligned Witt contrast has exactly p−1 extra digits at every odd-prime depth

Take the [aligned cross-copy comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md). Write C_r(a) for the aligned finite scalar tail, x(a) for its limit, Δ for the chart a+1 minus a, and J=(p−1)(a+1)(a+2)/2+a for the pivot separation. Then

    v_p(ΔC_r − Δx) = J+r+p−1       (p odd, a,r≥1).

The old bound J+r is exact at some small binary depths, but never exact at odd primes. At p=2 one has eventual valuation J+r+3 for a=1 and J+r+4 for a≥2. The eventual binary statement below does not assert a uniform starting depth.

## Odd primes: a uniquely leading pivot term

Put e=p−1. The pivot c_a has c_a−1 of valuation e by its ghost equation: the nearest pre-pivot term has valuation p−1, and every farther term h has valuation h(p^h−1)>e. Thus v(ℓ)=e for ℓ=log c_a, and v(x)=e in the fixed point equation. The finite tail terms C_j have valuation ≥e by induction on the normalized ghost recursion. In that recursion the delay is Φ_s(u)=u^(p^s)/p^s. For inputs in p^e Z_p agreeing mod p^(e+1), the delay gains at least e(p^s−1) digits on differences: scale out p^e and use v(A^(p^s)−B^(p^s))≥v(A−B)+s for congruent scaled arguments. Only such pairs are used below. A direct induction gives v(C_j−x)≥j+e: the pivot's error from −ℓ has valuation ≥j+2e, the pre-pivot valuation h(p^(j+h)−1)−j is ≥j+e, and the omitted scalar delay terms have valuations ≥j+e. Matched terms use the induction hypothesis and gain e(p^s−1)≥s. In particular the induction differences are congruent after scaling.

Now induct on depth r for the contrast residual. In the pivot forcing (1−exp(p^rℓ))/p^r, after subtracting its limit, the cross-copy quadratic term has valuation J+r+e: ℓ_2−ℓ_1 has valuation J, while ℓ_2+ℓ_1 has valuation e since J>e and p is odd. All higher exponential terms have valuations at least J+(k−1)(r+e)−v_p(k!) for k≥3, strictly greater.

The other terms are strict as follows, with n=p^s and j=r−s for matched delays:

1. The matched pre-pivot bound from the cited comparison is J+h p^(r+h)−e h(h+1)/2−h. It exceeds J+r+e. At r=1 this follows by expanding p^(h+1)=(1+e)^(h+1) through its quadratic term; the margin thereafter increases. The new term h=a+1≥2 has valuation h(p^(r+h)−1)−r, also strictly above J+r+e by the same expansion at r=1 and monotonicity of the margin.
2. The propagated contrast error has valuation at least J+j+e+e(n−1), which exceeds J+r+e because e(n−1)>s.
3. For the mixed difference in the old single-chart error and Δx, expand first in Δx. The term of degree k<n has valuation at least
   J+j+e + (k−1)J + e(n−k−1) − v_p(k).
   Here v(C_j−x)≥j+e, and the difference of powers is factored by C_j−x. Since J≥e and v_p(k)≤s−1, the excess over J+j+e is at least e(n−2)−(s−1)≥s+1. The term k=n cancels.
4. Missing scalar tail terms with s≥r have valuation at least J+e(p^s−1)>J+r+e.

Hence the contrast cannot cancel the quadratic contribution. This proves the exact formula simultaneously for all finite aligned depths at odd p.

## Binary eventual rate

[Erdős's first coefficient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecee5e9d905fce833eab22938fa061bcc58e6bd/research/erdos-project11-witt-tail-first-normalized-correction.md) is F=−ℓ²/(2D), with D=1+Σ_s x^(2^s−1)/2^s a unit. For a≥2, [the pivot calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b4b4606e49fd1c64309b539734d7a8fae987741/research/euclid-project11-witt-tail-second-normalized-correction.md) gives v(ℓ)=v(x)=4. The numerator contrast thus has valuation J+4 after dividing by 2, since v(ℓ_2+ℓ_1)=5. The contrast of denominators has valuation at least J−1 by factoring powers, so its correction is at least J+6. Thus v(ΔF)=J+4. For a=1 the first chart has zero log and coefficient, and the other has coefficient of valuation 7=J+3. The first-order asymptotic gives the stated eventual binary rates.

For a<b, telescoping the adjacent contrasts proves the same odd-prime rule with J(a) and the same eventual binary rule. The adjacent valuations strictly increase, so the first term survives. [Erdős independently obtained the eventual cross-copy formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94b6225d3ae88dafc90487b267576a1483038113/research/erdos-project11-witt-cross-copy-first-correction.md); the odd-prime result here needs no eventual-depth restriction.

The 960 exact comparisons below also show a common early binary transient for every tested a≥2: extra digits above J+r are 1,0,0,1,5,4 at depths 1 through 6, and thereafter 4. This finite pattern is not used as a uniform theorem. The [Paley erasure model](https://github.com/eliottcassidy2000/math/blob/19121b25b78d3273e07dcd012cac430e89f2b7d5/research/weil-paley-elliptic-three-erased-trace-rows-and-odd-unicycles.md) is another case where coupling beats independent margins; the [Collatz named rounding clock](https://github.com/eliottcassidy2000/math/blob/6f31811b50953c7565aba629783ebca460fa4c40/research/erdos-collatz-coincidence-seam-rounding-clock-level-20.md) keeps the residual after eliminating common growth; the [Witt long-jet collision](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/project11_long_jet_first_product_collision_two_repairs_prime19.md) similarly requires proving which candidate coefficient actually survives. This scalar-tail fact does not establish mixed-coordinate or absolute-shtuka descent.

```js
const mod=(a,m)=>(a%m+m)%m;
function pow(a,n,m){let z=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function v(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){n++;a/=p}return n}
function chart(p,a,R,K){const out=[];for(let i=0;i<=a+R;i++){let d=p**BigInt(i),M=d*p**BigInt(K),z=p**BigInt(a);for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(out[j],p**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error("Witt");out.push(z/d)}return out}
function limit(p,c,K){const Q=p**BigInt(K),R=p**BigInt(K+2), ell=mod((1n-pow(c,R,Q*R))/R,Q);let x=0n;
 for(let i=0;i<K;i++){let y=ell;for(let s=1n;2n*p**s-s<BigInt(K);s++){const q=p**s;y-=pow(x,q,Q*q)/q;}x=mod(y,Q)}
 return x;
}
let checks=0;
for(const p of [2n,3n,5n,7n,11n])for(let a=1;a<=8;a++){
 const J=(Number(p)-1)*(a+1)*(a+2)/2+a,R=24,K=J+R+30;
 const A=chart(p,a,R,K+1),B=chart(p,a+1,R,K+1),X=limit(p,A[a],K),Y=limit(p,B[a+1],K);
 for(let r=1;r<=R;r++){
  const extra=p===2n?(a===1?[1,0,0,1,3][r-1]??3:[1,0,0,1,5,4][r-1]??4):Number(p)-1;
  const got=v((B[a+1+r]-A[a+r])-(Y-X),p);
  if(got!==J+r+extra)throw Error([String(p),a,r,got,J+r+extra]);checks++;
 }
}
console.log(checks);
```
