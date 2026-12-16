# Full Hasse jets: one exact prefix fiber law for all three unramified charts

This extends the [scalar marked prefix clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/306814af3b2d5ed7630a984f5edc3b2681604986/sources/mordell-prefix-integral-transport-exact-prime-power-fibers.md) and the [collapsed-unit sparse jets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9280e400f6009270b0e7718f800ba1495df8493a/sources/mordell-prefix-sparse-hasse-jets-and-denominator-contact-ledger.md). Read the full jet of P_j(T)=c+T+...+T^j at q through degree D, mod p^k, in a fixed coordinate T=q+X. The following is exact over Z_p, for k>=1. The same proof works over an unramified p-adic integer ring for the cases q=0 mod p or q=1 mod p; for q in other residue classes replace s by its residue-field order.

* **Nonunit** q: the only collisions are in one tail. Its first index i=T_0 is the least i>=0 such that
```
v_p(binomial(i+1,j)) + (i+1-j) v_p(q) >= k
   for 0 <= j <= min(D,i+1).
```
Use the usual zero-power convention if q=0. The tail begins by D+ceil(k/v_p(q))-1 (or D for q=0).
* **Unit, q not congruent to 1:** write s for the order mod p and A=v_p(q^s-1). With D>=1 the exact period is
```
s * p^max(0, k-A, k+floor(log_p D)).
```
Thus the jet term actually dominates, even if q is exactly torsion. With D=0 omit the last term.
* **Unit, q congruent to 1:** the period for odd p at all D, and for p=2 at D>=1, is
```
p^(k+floor(log_p(D+1))).
```
For p=2 and D=0 the scalar exception remains: exact period 2^max(1,k-v_2(q+1)+1).

Across several places keep the largest tail T_0 and lcm B of unit periods. The initial injective bank has exactly T_0+B indices. The shared example q=3, depth 8, modulo 32*27*13 now has independently calculated local data (period 256, tail 8, period 39), giving exactly 9,992 initial indices.

## Proof

Write t=q+X and work in the truncated ring R=Z_p[X]/(X^(D+1)). For i<j write d=j-i. The difference is t^(i+1)S_d(t), where S_d=(t^d-1)/(t-1) as an integral polynomial. If q is a nonunit, S_d(t) is a unit because its residue constant is 1. Thus the vanishing test is exactly on t^(i+1). Expand by the binomial theorem. Once that power vanishes mod p^k all succeeding powers vanish; this also proves the claimed tail rather than just a list of collisions.

For unit q not congruent to 1, both t and t-1 are units. In t^d-1 the constant term requires q^d=1 mod p^k. The nonconstant terms require p^k dividing binomial(d,j) for every 1<=j<=D. For a=v_p(d), the identity j binomial(d,j)=d binomial(d-1,j-1) gives v_p(binomial(d,j))>=a-v_p(j); equality holds at powers j=p^u<=p^a by Lucas's theorem. If D>=p^a, take j=p^a to rule out a collision; otherwise take the largest power j<=D, giving exactly a>=k+floor(log_p D). Combine with the scalar period by lcm.

In the remaining unit chart set a=floor(log_p(D+1)). In characteristic p the multiplicity of t=1 in S_d(t) is p^v_p(d)-1. This proves the exact mod-p threshold. Write d=p^v w with w prime to p; S_w(t^(p^v)) is a unit and can be dropped. In the shifted Taylor expansion of S_(p^(a+1)) at q, the coefficient of X^(p^a-1) is p times a unit: its first contribution is binomial(p^(a+1),p^a), with valuation one. Every later contribution is divisible by p^2 because q-1 is p-divisible and its binomial coefficient is p-divisible, except the top binomial coefficient 1, which is multiplied by at least (q-1)^2. The sole excluded case is p=2,a=0,D=0. Every coefficient is already p-divisible by the mod-p threshold, so the full jet has content exactly one p. For further steps factor S_(pd)=S_d S_p(t^d). Since t^d=1 mod p in the truncated ring, S_p(t^d) is p-divisible. Its quotient by p is a unit: at odd p its residue constant is 1 by binomial expansion, and at p=2 the constant (1+q^d)/2 is odd because d is even. Hence every subsequent step adds exactly one to the content. This proves the threshold, including the previously unseen units merely congruent to 1.

This is an all-depth marked *scalar* jet comparison, not signed multi-prefix Smith normal form, ramified precision or the final Mordell height transfer.

## Exact replay

```js

function bin(n,j){if(j<0||j>n)return 0n;let z=1n;for(let i=1;i<=j;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
const mod=(x,M)=>(x%M+M)%M;
function val(x,p){let a=0;if(!x)return Infinity;while(x%BigInt(p)===0n){a++;x/=BigInt(p)}return a}
function lg(n,p){let a=0;while(n>=p){a++;n=Math.floor(n/p)}return a}
function rule(q,p,k,D){let B=1,T=0;
 if(q%p===0){while(Array.from({length:Math.min(D,T+1)+1},(_,j)=>bin(T+1,j)*BigInt(q)**BigInt(T+1-j)).some(x=>val(x,p)<k))T++;return [T,B]}
 if((q-1)%p===0){if(p===2&&!D)return [0,2**Math.max(1,k-val(BigInt(q+1),2)+1)];return [0,p**(k+lg(D+1,p))]}
 let s=1,b=mod(q,p);while(b!==1){b=mod(b*q,p);s++}
 B=s*p**Math.max(0,k-val(BigInt(q)**BigInt(s)-1n,p),D?k+lg(D,p):0);return [T,B];
}
let trials=0;
for(const p of [2,3,5,7,13])for(let k=1;k<=3;k++)for(let q=-8;q<=8;q++)for(let D=0;D<=10;D++){
 const [T,B]=rule(q,p,k,D), M=BigInt(p)**BigInt(k), x=Array(D+1).fill(0n), pow=x.slice();pow[0]=1n;
 const a=[x.join()];
 for(let i=1;i<=80;i++){for(let j=D;j>=0;j--){pow[j]=mod(BigInt(q)*pow[j]+(j?pow[j-1]:0n),M);x[j]=mod(x[j]+pow[j],M)}a.push(x.join());}
 for(let i=0;i<80;i++)for(let j=i+1;j<=80;j++){if((a[i]===a[j])!==(i>=T&&(j-i)%B===0))throw Error([q,p,k,D,i,j,T,B]);trials++;}
}
console.log({trials,example:[[2,5],[3,3],[13,1]].map(([p,k])=>rule(3,p,k,8))});

```
