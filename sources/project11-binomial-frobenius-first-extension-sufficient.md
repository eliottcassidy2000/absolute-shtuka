# The first extension with a root determines the whole binomial Frobenius menu

The [minimal binomial Witt packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4afacfcf886902b8df4f6c4ea5b7b60434d91616/sources/project11-minimal-binomial-packet-local-frobenius-menu.md) gives the wing Frobenius as x↦px+b on Z/t, p∤t. **For fixed p,t, the length of the shortest cycle alone recovers the affine conjugacy class and hence the complete factor-degree profile of the wing.** In particular, there are exactly τ(gcd(t,p−1)) different profiles, with no additional identifications at the level of cycle type. This is not a statement about an arbitrary non-binomial wing.

## Recovering the offset invariant

Put a=p and g=gcd(t,a−1). An affine change of coordinates x↦ux+c, with u a unit, changes b to ub+(1−a)c. Translations change b by exactly the multiples of g, and multiplication by global units is transitive on residues modulo g with each fixed gcd with g (lift unit choices prime by prime). Thus the affine classes are indexed by gcd(b,g).

At a prime q dividing t, let n=v_q(t), r=min(n,v_q(a−1)), and s=min(r,v_q(b)), with v_q(0)=∞. If s=r the local action has a fixed point, by solving (a−1)x=−b mod q^n. Otherwise s<r, so every (a−1)x+b has valuation s. At iterate k the displacement is this quantity times 1+a+…+a^(k−1).

- For q odd, or q=2 with a≡1 mod 4, that sum has q-adic valuation v_q(k), by lifting the exponent. Every local cycle therefore has length q^(n−s).
- For q=2 and a≡3 mod 4 with s<r, one necessarily has s=0. The sum is odd for odd k, and for even k has valuation v₂(a+1)+v₂(k)−1. Every local cycle has length 2^max(1,n−v₂(a+1)+1). This is >1 and distinguishes this sole non-fixed binary class.

A local component with r=0 always has a fixed point; its other cycle lengths may have prime factors from other components, but they do not contribute to the **minimum**. Because CRT makes the local coordinates independent, choose a fixed point in every fixed-point component. The shortest global length is exactly the product of the displayed prime-power lengths at the obstructed components. Every global length is a multiple of that product. Factoring the shortest length recovers which components are obstructed, and in each one recovers s (including the exceptional binary case). Thus it recovers gcd(b,g).

For t=9 and p=19, b=1 and b=3 both have no base-field wing roots. The former has one length-nine cycle, the latter three length-three cycles. The shortest extension degrees, nine and three, separate them. In the Witt product, disregard the already rational central root for this test. The result recovers neither labeled root choices, higher coefficient precision, nor the terminal auxiliary witness.

## Independent finite replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(let t=1;t<=80;t++)for(let a=2;a<=80;a++)if(gcd(a,t)===1){
 const g=gcd(t,a-1), byInv=new Map(), byMin=new Map();
 for(let b=0;b<t;b++){
  const seen=new Uint8Array(t),lens=[];
  for(let x=0;x<t;x++)if(!seen[x]){
   let y=x,k=0;do{seen[y]=1;y=(a*y+b)%t;k++;}while(y!==x);
   lens.push(k);
  }
  lens.sort((x,y)=>x-y);
  const inv=gcd(b,g), m=lens[0], profile=lens.join();
  if(byInv.has(inv)&&byInv.get(inv)!==profile)throw Error("profile");
  if(byMin.has(m)&&byMin.get(m)!==inv)throw Error("minimum");
  byInv.set(inv,profile);byMin.set(m,inv);
 }
}
```
