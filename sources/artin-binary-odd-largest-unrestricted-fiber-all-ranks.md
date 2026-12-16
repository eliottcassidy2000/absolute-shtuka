# The largest order-2q Artin trace fiber is flat or one-defect

Keep rank and the primitive trace at order 2q, as in the [shared-offset count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28667cf8231493219f4a520e8a4fe17a796166c8/sources/artin-two-prime-shared-offset-trace-fibers.md). For every odd prime q and every rank R, the **largest unrestricted fiber** is attained by zero column contrasts if R is even; if R is odd, take one column difference shifted by one and the other q−1 differences equal. The formulas below give the maximum at every rank, not just the first mixed collision. This does not claim that maximizing labels are unique or impose exact order.

Let f(s) be binom(s+q−1,q−1) for integers s≥0 and zero for s<0.
* At even rank 2n the maximum is f(n)+2Σ_{j≥1} f(n−qj).
* At odd rank 2n+1 it is f(n)+Σ_{j≥1}[f(n−qj)+f(n+1−qj)].

## Proof

Normalize the trace label by relative integer differences z_j. Shifting all z_j by a common constant merely reindexes the offset d. If max z−min z≥2, raise one minimum by one and lower one maximum by one. For every d the absolute total L(d)=Σ|d+z_j| does not increase by convexity; its parity is unchanged because the sum of the differences is unchanged. Consequently every summand in the shared-offset formula is nondecreasing. Iterate until the values are 0 and 1 after a translation. Let t be the number of ones. Reflect and translate to swap t and q−t if necessary, so t has the same parity as R, hence d is even.

For L(d) on these labels, list d=0,−2,2,−4,4,…: the costs are t,2q−t,2q+t,4q−t,4q+t,… . Write t=ε+2u with ε=R mod 2 and R=2n+ε. The count is
```
F(u)=f(n−u)+Σ_{j≥1}[f(n+ε+u−qj)+f(n−u−qj)].
```
The sequence f is discretely convex on all integers: its first differences are nonnegative and nondecreasing, including the transition from negative s to zero. Thus F is convex on the integer interval [0,q−ε]. The infinite sums are locally finite. Reindex the positive and negative d terms, or reverse the ordered costs, to get F(u)=F(q−ε−u). The convex sequence therefore attains its maximum at u=0 (or at the symmetric endpoint). This proves both formulas. In particular rank, not just the number of axes, decides whether the largest fiber uses a completely flat label.

## Exact replay of both parity cases

```js
const f=(n,q)=>{if(n<0)return 0n;let r=1n;for(let j=1;j<q;j++)r=r*BigInt(n+j)/BigInt(j);return r};
for(const q of [3,5,7,11,13])for(let R=0;R<=8*q;R++){
 let best=0n;for(let t=0;t<q;t++){
  let F=0n;for(let d=-R;d<=R;d++){
   const L=(q-t)*Math.abs(d)+t*Math.abs(d+1);
   if((R-L)%2===0)F+=f((R-L)/2,q);
  }
  if(F>best)best=F;
 }
 const n=Math.floor(R/2),e=R%2;let want=f(n,q);
 for(let j=1;j*q<=n+1;j++)want+=f(n-j*q,q)+f(n+e-j*q,q);
 if(best!==want)throw Error('wrong parity maximum');
}
```
