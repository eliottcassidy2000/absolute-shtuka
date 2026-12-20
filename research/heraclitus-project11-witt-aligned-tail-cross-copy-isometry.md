# Aligned Witt tails preserve the exact cross-copy precision at every depth

The [cross-copy pivot calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d590ee7dc664265bc798c02d97794da3423b3bdd/research/heraclitus-project11-witt-copy-count-pivot-and-unit-mode-quadratic-precision.md) gives valuation J(a)=(p−1)(a+1)(a+2)/2+a for the difference of pivots in the p^a and p^(a+1) charts, and the same valuation for their limiting scalar tails. That comparison in fact holds at *every finite aligned depth*, with an extra uniform digit bound for the discrepancy from the limiting contrast.

Write C_r(a)=(p^a)_(a+r), x(a) for its [limiting tail](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291db12fd69981ec7dd26455975bfd5c3e16e067/research/nemenyi-project11-witt-tail-unique-p-adic-limit.md), and Δ for chart a+1 minus chart a. For all p, a≥1, r≥1,
```
v_p(Δ C_r) = J(a),
v_p(Δ C_r − Δ x) ≥ J(a)+r.
```
The latter is sometimes sharp: at p=2 and r=2 or 3 in all eight tested copy counts. Since J(a) is strictly increasing, both conclusions also hold comparing a to any larger b (with J(a) in the formula). In particular, two distinct copy counts cannot acquire an extra apparent digit of agreement just by reading a deeper aligned scalar coefficient.

## Proof

Use the normalized ghost recurrence from the scalar-limit paper: the pivot forcing is ψ_r(ℓ)=(1−exp(p^rℓ))/p^r, the delayed terms are Φ_s(z)=p^(−s)z^(p^s), and the pre-pivot terms at index a−h have form p^(h(p^(r+h)−1)−r) u_h(a)^(p^(r+h)), with u_h the normalized pre-pivot units. We use v(ℓ)≥2 and v(C_r),v(x)≥2, including the binary exceptional limit zero. The earlier single-chart proof also gives v(C_r−x)≥r+1: the forcing error is at least r+3; the pre-pivot valuation h(p^(r+h)−1)−r is at least r+1; the omitted scalar tail powers have valuation at least r+1; and v(Φ_s(b)−Φ_s(c))≥v(b−c)+s for b,c of valuation ≥2.

Let δ=Δx, so v(δ)=J(a). Subtract the recurrences for the two charts and for their two limits. Induct on r to show the resulting error η_r=ΔC_r−δ has valuation at least J+r.

1. **Pivot.** The difference of log pivots has valuation J. In ψ_r(ℓ)+ℓ the k-th term k≥2 contributes, after taking its cross-copy difference, valuation at least J+(k−1)r+2(k−1)−v_p(k!)≥J+r.
2. **Pre-pivot.** For any h shared by the charts, the known exact difference v(Δu_h)=J−(p−1)h(h+1)/2−h gains r+h from powering the near-identical units. After its prefactor the resulting valuation is at least J−(p−1)h(h+1)/2−h+h p^(r+h)≥J+r. The only new term, h=a+1, has valuation h(p^(r+h)−1)−r≥J+r; check at r=1 using p^(h+1)−1≥(p−1)(h+1), and its margin increases with r.
3. **Matched delays.** Let j=r−s≥1, q=p^s, and write the old chart value as x+e, v(e)≥j+1. The new one is x+e+δ+η_j. Dropping η_j costs at least J+j+s by Lipschitz gain s and the induction. The remaining difference is the mixed second difference of Φ_s in e and δ. In the δ^k term (1≤k<q), the binomial valuation is at least s−v_p(k); the difference of the remaining powers has valuation at least v(e)+2(q−k−1). The bound relative to J+j is therefore at least
```
1 + (k−1)J + 2(q−k−1) − v_p(k) ≥ s.
```
Indeed J≥4, v_p(k)≤s−1, and 2(q−2)≥2(s−1). The term k=q cancels exactly.
4. **Unmatched scalar delays.** Each missing s≥r term is a difference on the two limits, so it has valuation at least J+s.

Every error therefore has valuation ≥J+r. The limit discrepancy has valuation exactly J, proving the first assertion too. This proof uses correlated differences; bounding the two tails separately would only retain r+1 digits of their contrast.

## Source discipline

The public [Project 11 source](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L271) gives w150186 (additive translation composition), w111345 (truncation) and w047974 (evaluation). The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged in this pass. The comparison above is independently established in the full scalar model; it does not show how a restricted operator bank reads the contrast or construct the unpublished geometric object.

The direct modular ghost and fixed-point replay verifies 560 aligned contrasts, with 16 instances attaining the second inequality exactly in the tested range.

```js
(()=>{
const mod=(a,m)=>(a%m+m)%m;
function pow(a,n,m){let z=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function v(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){n++;a/=p}return n}
function chart(p,a,R,K){const out=[];for(let i=0;i<=a+R;i++){let d=p**BigInt(i),M=d*p**BigInt(K),z=p**BigInt(a);for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(out[j],p**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error("Witt");out.push(z/d)}return out}
function limit(p,c,K){const Q=p**BigInt(K),R=p**BigInt(K+2), ell=mod((1n-pow(c,R,Q*R))/R,Q);let x=0n;
 for(let i=0;i<K;i++){let y=ell;for(let s=1n;2n*p**s-s<BigInt(K);s++){const q=p**s;y-=pow(x,q,Q*q)/q;}x=mod(y,Q)}
 return x;
}
let checks=0,tight=[];
for(const p of [2n,3n,5n,7n,11n])for(let a=1;a<=8;a++){
 const J=(Number(p)-1)*(a+1)*(a+2)/2+a,R=14,K=J+R+5;
 const A=chart(p,a,R,K+1),B=chart(p,a+1,R,K+1);
 const X=limit(p,A[a],K),Y=limit(p,B[a+1],K);
 if(v(Y-X,p)!==J)throw Error("limit discrepancy");
 for(let r=1;r<=R;r++){
   const d=B[a+1+r]-A[a+r], e=d-(Y-X);
   if(v(d,p)!==J||v(e,p)<J+r)throw Error([p,a,r,v(d,p),v(e,p)]);
   if(v(e,p)===J+r)tight.push([String(p),a,r]);checks++;
 }
}
if(checks!==560)throw Error(checks);
return {checks,tight:tight.slice(0,20),nt:tight.length};
})();
```
