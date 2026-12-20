# Two Witt jets: the exact precision cost comes from Pascal carries

The [aligned valuation law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) and [one-anchor jet spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31a8cbd8c19d51bcb94b3047cda01025894d273b/research/erdos-project11-witt-anchored-hermite-smith-precision.md) suggest an allocation question: with two marked sites, how many consecutive Hasse orders should each supply?

Take two scalar nodes x,y in Z_p with J=v_p(y−x)>0. Read orders 0 through k−1 at x and 0 through l−1 at y, where k,l≥1, for an unknown integral polynomial of degree <n=k+l. The least common output precision needed to recover all coefficients mod p^h, h≥1, is **p^(h+E)**, where

    Q(k,l) = max over 0≤t<l of [(k+t)J − v_p(binomial(k+t−1,t))],
    E = max(Q(k,l), Q(l,k)).

This is the largest Smith exponent, not a formula for all intermediate exponents. It applies at any single aligned scalar depth or in the limiting pair, with J taken from the earlier copy exponent. No analytic geometry or hidden derivative observer is assumed.

**Proof.** Translate x to zero by an integral unimodular change of coefficient basis; put d=y−x. The inverse column for a unit order-j read at d, with every other report zero, is the polynomial

    X^k sum_{t=0}^{l−1−j} [(-1)^t binomial(k+t−1,t) / d^(k+t)] (X−d)^(t+j).

It gives zero through order k−1 at zero. At d the truncated reciprocal of (d+u)^k gives exactly u^j mod u^l. In the sublattice X^k Z_p[X] of the specified degrees, powers of X−d and powers of X are related by a unimodular integral triangular matrix. Thus the denominator cost of the column is exactly the largest exponent among its displayed coefficients. The largest across the d-jet is obtained at j=0. Swapping sites gives the other half. If reports differ by multiples of p^(h+E), the inverse polynomial differs by multiples of p^h. Conversely choose an inverse column realizing E and multiply it by p^(h+E−1). This produces an integral polynomial with all reports zero at that lesser precision but with a coefficient of valuation h−1.

**Carry rule.** If J>floor(log_p(n−2)) for n≥3, the final t term wins in both maxima: by the factorial valuation formula the valuation of each relevant binomial is the number of base-p carries and is at most floor(log_p(n−2)). Earlier t lose at least J in the first term. Both final binomials equal binomial(n−2,k−1), hence

    E = (n−1)J − v_p(binomial(n−2,k−1)).

Among two-site menus at this separation and fixed n, one should maximize the base-p carries of (k−1)+(l−1), not make the jet lengths as equal as possible.

**Example.** On the binary 4-copy and 8-copy scalar charts J=8. Ten reads for degree at most nine cost 72 digits for one recovered coefficient digit with the balanced split 5+5 (binomial(8,4)=70), but 70 digits with 2+8 (binomial(8,1)=8). All even splits 2+8, 4+6, 6+4, 8+2 attain the optimum. This does not equate jets with closely spaced point reports. The missing source-side question is which marked mixed orders are actually supplied.

The cross-topic mechanism is the same reason the folded Gilbreath staircase cannot be read from one Pascal *parity* row: signed local coefficients determine the first band there; the integer valuations of binomial coefficients then price inverse transport here. The two results share a failure test, not an implication between the conjectures.

## Independent replay

Construct the scaled columns in the ordinary monomial basis. Check every requested Hasse reading and check that at least one ordinary coefficient realizes the exact denominator cost. Translation does not alter these tests. Also compare the simplified carry rule whenever its stated hypothesis holds.

```js
function choose(n,k){if(k<0||k>n)return 0n;let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;}
function val(z,p){if(!z)return Infinity;let t=0;while(z%p===0n){t++;z/=p;}return t;}
function q(k,l,J,p){return Math.max(...Array.from({length:l},(_,t)=>(k+t)*J-val(choose(k+t-1,t),p)));}
function jet(f,x,j){return f.reduce((s,c,i)=>i<j?s:s+c*choose(i,j)*x**BigInt(i-j),0n);}
let matrices=0,cols=0;
for(const p of [2n,3n,5n,7n])for(const J of [1,2,4,8])for(let k=1;k<=5;k++)for(let l=1;l<=5;l++){
 const d=p**BigInt(J),n=k+l,E=Math.max(q(k,l,J,p),q(l,k,J,p)),scale=p**BigInt(E);
 let min=Infinity;
 for(const [K,L,D] of [[k,l,d],[l,k,-d]])for(let j=0;j<L;j++){
  const f=Array(n).fill(0n);
  for(let t=0;t<L-j;t++){
   const num=scale*choose(K+t-1,t)*(t%2?-1n:1n),den=D**BigInt(K+t);
   if(num%den)throw Error("insufficient scale");const c=num/den;
   for(let u=0;u<=t+j;u++)f[K+u]+=c*choose(t+j,u)*(-D)**BigInt(t+j-u);
  }
  for(let h=0;h<K;h++)if(jet(f,0n,h))throw Error("opposite site");
  for(let h=0;h<L;h++)if(jet(f,D,h)!==(h===j?scale:0n))throw Error("marked site");
  min=Math.min(min,...f.map(c=>val(c,p)));cols++;
 }
 if(min!==0)throw Error("scale not sharp");
 if(n>=3&&p**BigInt(J)>BigInt(n-2)&&E!==(n-1)*J-val(choose(n-2,k-1),p))throw Error("carry");
 matrices++;
}
if(matrices!==400||cols!==2400||q(5,5,8,2n)!==71||Math.max(q(2,8,8,2n),q(8,2,8,2n))!==69)throw Error("counts");
```
