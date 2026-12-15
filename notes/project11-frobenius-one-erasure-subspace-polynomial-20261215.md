# The exact single-erasure test for a Project 11 Frobenius read bank

The released [M63074:99–120](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120) descends the coefficients of a chosen witness by a base-field linear functional. This note prices a proposed readout, in the same fixed-Q, base F_p sector as the [consecutive Frobenius threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1f8bcd43f2b8338f2c8763b05dfe74c691f416/notes/project11-consecutive-frobenius-descent-threshold-20261215.md). Erasures are a new observer model, not a step in the released proof.

Let V be the rank-r F_p-space spanned by the coefficients of h in F_(p^e). Write its monic subspace polynomial as
```
P_V(T) = product_(v in V) (T-v) = sum_(j=0)^r a_j T^(p^j).
```
For background, see [Ben-Sasson–Etzion–Gabizon–Raviv](https://arxiv.org/abs/1404.7739). Linearization also follows by adding one basis vector at a time: P_(V+F_p b)=P_V^p−P_V(b)^(p−1)P_V.

**Exact puncture test.** From h,σh,…,σ^r h, deletion of copy j retains the full F_p descent space iff a_j ≠ 0. The bank survives any one erased copy iff all a_j are nonzero. In fact these r+1 rows have rank r by the first r Moore rows; applying P_V to every named scalar gives their unique relation, up to scale. It involves exactly the nonzero a_j. Removing a row with nonzero coefficient leaves a basis; removing any other row leaves a relation and rank r−1. Full descent then follows by coefficient-functionals as in the source audit. Starting at another consecutive Frobenius position just applies an automorphism to this test.

**Uniform fallbacks.** Partition m consecutive reads into floor(m/r) disjoint r-blocks. Any erasure pattern of size less than floor(m/r) leaves an intact full block. If r divides e, this worst-case bound is attained: choose V=F_(p^r) in F_(p^e) and erase the least frequent index class modulo r. Its r distinct Moore rows form a basis, and each erased class is absent. This is a statement about bank rank, allowing counted repeat reads when m>e; take m≤e if distinct reads are required. At the other extreme, for r=e−1 the r+1 bank always survives one erasure: V is the kernel of a nonzero trace functional Tr(αT), whose top normalization has every coefficient nonzero.

**Cubic mark test.** For r=2, the middle copy is indispensable exactly when V=bF_(p²) for some b≠0. Indeed a_1=0 makes the normalized subspace polynomial T^(p²)−T after scaling to contain 1; the linear coefficient is then forced by the root 1. Conversely this subfield line gives a_1=0. In particular rank two in degree three is always safe. Compare the [odd-board cubic census](https://github.com/eliottcassidy2000/math/blob/93ff39db4e36d96013bf64e31d39d55dcb452f8d/research/odd-board-cubic-transposition-exact-odd-address-count.md): a transposition packet with rational root scaled to 1 and conjugates t,t^p spans F_(p²) because t+t^p=−1. Its middle Frobenius copy is indispensable whether its odd-address count is two or six. For an irreducible sum-zero cubic, if the scalar rank is two, degree three guarantees erasure tolerance. These are model packets; neither case claims to describe the coefficient space of every released pivot. The distinct tests are [named axis normalization](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/field-descent-normalization-of-a-marked-pivot.md), [terminal Hermite puncturing](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/heraclitus_split_budget_to_hermite_puncture_20261215.md), and [normal-basis trace-filtered points](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/normal-basis-trace-filtered-points.md). Here the coefficient-space relation, not the number of eligible orbit addresses, controls loss.

The replay checks all ordered independent packets of ranks 1, 2, 3 in F_16: respectively 15, 210, 2520, of which 15, 180, 2520 withstand any one erasure. In rank two, the 30 failing ordered packets arise from the five distinct F₄-lines, with six ordered bases each. No common pivot across primes is constructed.

```js
const mul=(a,b)=>{let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&16)a^=19;}return s;};
let power=(x,n)=>{let a=1;while(n-- >0)a=mul(a,x);return a;};
function rank(rows){
 rows=rows.map(x=>x.slice());let j=0;
 for(let i=0;i<rows[0].length;i++){
  const k=rows.findIndex((x,a)=>a>=j&&x[i]);if(k<0)continue;
  [rows[j],rows[k]]=[rows[k],rows[j]];
  const iv=power(rows[j][i],14);
  for(let k=0;k<rows.length;k++)if(k!==j&&rows[k][i]){
   const f=mul(rows[k][i],iv);
   for(let s=i;s<rows[k].length;s++)rows[k][s]^=mul(f,rows[j][s]);
  }
  j++;
 }
 return j;
}
const cases=[0,0,0,0],robust=[0,0,0,0];
function test(b,U){
 if(!b.length||b.length>3)return;
 let P=[1];for(const u of U){const Q=new Array(P.length+1).fill(0);for(let i=0;i<P.length;i++){Q[i]^=mul(u,P[i]);Q[i+1]^=P[i];}P=Q;}
 const r=b.length,M=Array.from({length:r+1},(_,i)=>b.map(x=>power(x,2**i)));
 const mask=M.map((_,d)=>rank(M.filter((_,i)=>i!==d))===r);
 for(let i=0;i<P.length;i++)if(P[i]!==0&&!(i>0&&(i&(i-1))===0))throw Error('not linearized');
 if(mask.some((x,i)=>x!==(P[2**i]!==0)))throw Error('wrong puncture');
 cases[r]++;if(mask.every(Boolean))robust[r]++;
 if(r<3)for(let h=1;h<16;h++)if(!U.includes(h))test([...b,h],[...U,...U.map(x=>x^h)]);
}
for(let h=1;h<16;h++)test([h],[0,h]);
console.log({cases,robust});
```
