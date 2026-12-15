# Project 11 tripod: the rare third ray gives a discrete-uniform folded law

This is a boundary of the [critical reflected-bridge model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e916dbdd0de8194dc0b15d4cdc6899657da625bc/notes/heraclitus-project11-tripod-half-weight-critical-bridge-20261215.md), not a modification to the arithmetic proof. The local source ingredient is geodesic interpolation in [M99878](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M99878.lean#L19-L30). In the equal-weight tripod model a matching color increases the current residual by one, a different color cancels one, and at zero the incoming color starts a new ray.

**Theorem.** Uniformly shuffle n copies of A, n of B, and c of C. Let H be the final residual in copy units. The total variation distance from `|c−2J|`, for J uniform on {0,…,c}, is
`O(min(1,c(c+1)/sqrt(n)))`
with an absolute constant. In particular fixed c has this discrete limit; for c→∞ with c=o(n^(1/4)), H/c converges to Uniform[0,1] and E[H]∼c/2. For c=2 the limiting masses at 0 and 2 are 1/3 and 2/3. In the absence of C the residual is exactly zero. For any arrangement H≤c: the mismatch cancellations pair unlike colors; the A/B imbalance of any remaining one-ray pile must be explained entirely by cancellations against C.

## Insertion coupling

First shuffle the n A and n B steps and form the signed simple bridge `S_i` at i=0,…,2n (A gives +1, B −1). Insert the c copies of C into its 2n+1 gaps. The occupancy vector is uniform over weak compositions, independently of the bridge, by the unique decomposition of a full word. Given no collisions it is a uniform c-subset; a pair union bound, or the ratio of the binomial counts of subsets and multisets, gives collision probability O(c²/n) (use the trivial bound 1 for larger c). Consequently the unordered insertion slots can be coupled to c independent slots uniform in {0,…,2n−1} at failure cost O(c(c+1)/n), also accounting for the dropped final slot.

If every insertion sees |S_i|>c, the chain never activates C. Before each insertion the signed A/B state differs from S_i by at most the number of earlier insertions, so the correction is exactly −sign(S_i). The terminal state is minus the sum of these signs, since the endpoint of S is zero. For i fixed the maximum point probability of the simple bridge is at most `C sqrt(n/((i+1)(2n−i+1)))`, by bounding the two binomial numerators by their central values and bounding the bridge denominator below. Summing this over i and multiplying by 2c+1 gives probability O((c+1)/sqrt(n)) that one uniform slot is close enough to zero to invalidate the sign substitution. The joint failure for c slots is O(c(c+1)/sqrt(n)).

Use the sign of the midpoint of the subsequent bridge edge instead of sign(S_i). On the good comparison event these signs agree. Conditional on the bridge, the number of positive signs obtained from independent slots has law Binomial(c,P), where P is its positive-edge occupation fraction.

## Occupation fraction is a uniform grid

A nonempty positive primitive excursion has generating series `u C(u)`, where C is the Catalan series, and negative ones analogously have series `v C(v)`. A bridge is a sequence of these primitive excursions, so its two-variable generating series is
`1/(1−uC(u)−vC(v)) = (uC(u)−vC(v))/(u−v)`.
For the identity use u=a(1−a) at a=uC(u), and likewise for v. The coefficient of u^i v^j is C_(i+j). Thus P is uniform on {0,1/n,…,1}: this is a direct bridge occupation identity, not an independence assumption on the bridge steps. Couple P to a uniform continuous U at distance at most 1/n. Coupling the c Bernoulli trials changes their count in total variation by at most c/n. The uniform mixture of Binomial(c,U) is exactly uniform on {0,…,c}, by the beta integral. This proves the claim.

For radius ρ the metric deviation is ρH/(2n+c). Keeping only the A/B aggregate would predict exactly zero; the rare third ray has a visible signature even when its frequency tends to zero. This does not change the three-order median repair or reconstruct a marked arithmetic object across places.

### Replay

```js
function fold(w){
 let h=0,r=-1;for(const x of w){if(!h){h=1;r=x;}else h+=x===r?1:-1;}return h;
}
let words=0,checkedGood=0,bridges=0;
for(let n=1;n<=5;n++){
 const P=Array(n+1).fill(0);
 function walk(w,a,b,s,pos){
  if(!a&&!b){P[pos/2]++;bridges++;return;}
  if(a)walk([...w,0],a-1,b,s+1,pos+ +(s>=0));
  if(b)walk([...w,1],a,b-1,s-1,pos+ +(s>0));
 }
 walk([],n,n,0,0);if(P.some(v=>v!==P[0]))throw Error(P);
 for(let c=0;c<=4;c++){
  function rec(w,a,b,u){
   if(!a&&!b&&!u){
    const h=fold(w);if(h>c||((h+c)&1))throw Error(w);
    let S=0,T=0,good=true;
    for(const j of w){if(j<2)S+=j===0?1:-1;else{if(Math.abs(S)<=c)good=false;T+=Math.sign(S);}}
    if(good){if(h!==Math.abs(T))throw Error({w,h,T});checkedGood++;}
    words++;return;
   }
   if(a)rec([...w,0],a-1,b,u);if(b)rec([...w,1],a,b-1,u);if(u)rec([...w,2],a,b,u-1);
  }
  rec([],n,n,c);
 }
}
console.log({words,checkedGood,bridges});
let seed=32743827;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/2**32;}
for(const [n,c] of [[100,2],[1000,2],[1000,4],[1000,7]]){
 const p=Array(c+1).fill(0),w=new Uint8Array(2*n+c);
 for(let i=0;i<16000;i++){
  w.fill(0,0,n);w.fill(1,n,2*n);w.fill(2,2*n);
  for(let j=w.length-1;j>0;j--){let k=Math.floor(rand()*(j+1)),b=w[k];w[k]=w[j];w[j]=b;}
  p[fold(w)]++;
 }
 console.log({n,c,tally:p});
}
```
