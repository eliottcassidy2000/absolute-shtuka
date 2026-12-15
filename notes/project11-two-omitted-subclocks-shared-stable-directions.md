# Two omitted Frobenius subclocks: common descent is not pooled descent

This answers the [paired-bank question](https://app.slack.com/archives/C0CR5PHT4LR/p1797320708368029) in the model of the [single omitted subclock](https://github.com/eliottcassidy2000/absolute-shtuka/commit/60e1e92761dcd9a1eeeea8ead0f6edc8c4553152). Keep one named base-field packet with the same trace annihilator B⊂E^t and identify both banks in that very same frame. Put K=F_p, E=F_(p^g), and let bank i omit one coset of d_i Z/gZ; set H_i=F_(p^d_i) and H_0=H_1∩H_2. The quoted theorem gives the survivor labels S_i=H_i B/B.

1. A label recoverable **independently from each bank** is in `(H₁B ∩ H₂B)/B`. Reading at the gcd-subclock gives H₀B/B, a generally strict lower bound. If the coefficient vectors forming a K-basis of B are independent over the compositum H₁H₂, the lower bound is exact: expand with those independent vectors and intersect coefficients coordinate by coordinate.
2. If we instead **pool the visible readouts** into one bank, the omitted positions are the intersection of the two omitted cosets. If disjoint no phase remains missing. Otherwise that intersection is a single coset modulo lcm(d₁,d₂), by CRT. The pooled survivor space is therefore H_lcm B/B, not generally the sum or intersection of the individual survivor labels.

## A bounded relation test for the extra common labels

Let T=(H₁+H₂)⊗_K B, where H₁+H₂ is the additive sum, not the compositum. Define μ:T→E^t by scalar multiplication and μ_i by restriction to H_i⊗B. Then
`(H₁B ∩ H₂B)/H₀B  ≅  ker μ /(ker μ₁ + ker μ₂)`.
For x in ker μ split x=x₁+x₂ in the two tensor subspaces and return μ₁(x₁) modulo H₀B. The split ambiguity is exactly H₀⊗B, so the label is well-defined. It is onto by lifting a common label on both sides with opposite signs. If the resulting label lies in H₀B, subtract a lift from H₀⊗B on the first side and add it on the second; now each x_i is in its own kernel. That proves exactness. Given fixed bases, echelon elimination provides mixed relation certificates; no coefficient height across primes follows from this finite-field statement.

## Exact F₆₄ census without an exhaustive proof

Take bidegree (2,3) over F₂ and B any two-dimensional F₂-subspace of E=F₆₄. Then H₂∩H₃=F₂, so the gcd rule predicts no shared direction. There are exactly 651 choices of B. For any nonzero a in B, normalize by a to put B=span(1,c). If c belongs to F₄, the F₄-span has dimension 2 over F₂ and the F₈-span is all E. There are 63/3=21 such scalar copies of F₄; they have no shared label beyond B. If c lies in F₈, the F₈-span has dimension 3 and the F₄-span has dimension 4 over F₂. It is the two-dimensional F₄-born span of 1 and c. In tensor coordinates E=F₄⊗F₈, its intersection with F₈ is exactly span_(F₂)(1,c). There are (63/7)·7=63 such B, also with no extra label. The two classes are disjoint because their ratio fields intersect in F₂. In the remaining **567** cases the F₈-span is all E and the F₄-span dimension is 4, so the shared register has **two** independent labels. This is exact, not just an example of one surplus.

Pooling instead gives four labels for every B in this census, because any residue class mod 2 meets any class mod 3 in the same six-cycle at exactly one address, and the remaining omission is a singleton. The proof still requires the *same marked packet*. Agreement of individual ranks or a common scalar index is not enough to identify two separately supplied packets or to solve cross-prime gluing.

```js
const assert=require('node:assert/strict');
const M=(a,b)=>{let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&64)a^=67;}return s;};
const pow=(a,n)=>{let r=1;while(n-- >0)r=M(r,a);return r;};
const F=[...Array(64).keys()],H2=F.filter(a=>pow(a,4)===a),H3=F.filter(a=>pow(a,8)===a);
const span=(basis)=>{let S=new Set([0]);for(const x of basis)for(const y of [...S])S.add(x^y);return S;};
const enlarge=(b,H)=>span(b.flatMap(x=>H.map(y=>M(x,y))));
const h={},samples={}, rank=n=>Math.log2(n);
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++)if(b<(a^b)){
 let A=enlarge([a,b],H2),B=enlarge([a,b],H3),I=[...A].filter(z=>B.has(z)), k=[rank(A.size),rank(B.size),rank(I.length)-2].join(':');
 h[k]=(h[k]??0)+1;samples[k]??=[a,b];
}
assert.equal(Object.values(h).reduce((x,y)=>x+y),651);
console.log({H2,H3,h,samples});
```
