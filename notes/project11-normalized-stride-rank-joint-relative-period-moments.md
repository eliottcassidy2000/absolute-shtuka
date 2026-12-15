# Conditioning the normalized stride distribution on exact relative period

This refines the [normalized Gaussian rank census](project11-stride-ranks-sharp-range-and-normalized-distribution-20261215.md). Here the t named coordinates in E^t, E=F_(p^g), are fixed, and a k-plane K lies in (E/F_p)^t. The relative period h is the least divisor h of g for which every normalized coefficient class lies in (F_(p^h)/F_p)^t. This is the pointwise coefficient return in the **named normalized basis**, not merely the setwise Frobenius stabilizer of K and not the return of an arbitrary unnormalized packet in the ambient extension. Adding prime-field representatives does not change it. The distribution below is for uniform K conditioned on exact relative period, never a sampling claim for the Lean auxiliary.

Let d be the dimension of the combined scalar row span from the normalized model; t−d is the prime-field descent dimension. Denote the Gaussian binomial by G(n,k) over p. Put
`A_h(d)=G(t,d) Σ_(j≤d) (−1)^(d−j) p^binom(d−j,2) G(d,j) G((h−1)j,k)`.
The exact joint count for relative period h and row span d is
`N_h(d)=Σ_(a|h) μ(h/a) A_a(d)`.
Indeed belonging to a specified subfield restricts the scalar dimension from g−1 to h−1, with no effect on support size in the t coordinates. The allowable subfields intersect by gcd, so ordinary divisor Möbius inversion selects the minimal one. The uniform law given exact relative period h, when nonempty, uses denominator
`Z_h=Σ_(a|h) μ(h/a) G((a−1)t,k)`.

## The moments need only one subfield inversion

For S=t−d, the exact Gaussian factorial moments satisfy
`E[G(S,ℓ) | h] = G(t,ℓ) · [Σ_(a|h) μ(h/a) G((a−1)(t−ℓ),k)]/Z_h`.
Fix one ℓ-dimensional prime-field functional subspace. For all its marks to survive, K must lie within the tensor product with its common kernel of dimension t−ℓ. Count by subfield, then use the divisor inversion above. This counts moments without first tabulating the descent law.

The rank census cannot be read off from the return period. For p=2, g=6, t=k=2, the exact-period-6 stratum has **462** packets with one surviving prime-field direction and **173,753** with none. Period 3 leaves **3** and **32**, respectively; period 2 leaves **0** and **1**. These were obtained independently by enumerating all 174,251 normalized planes. The [order-183 carry example](../sources/odd-return-first-nontriangular-witt-carry-p13-order183.md) likewise separates a cyclic return address from the missing coefficient mark, though it uses absolute lift heights, not this probability model. In particular these counts don't identify which Frobenius rows belong to a genuine source pivot.

```js
const g=6,L=1<<g;function mul(a,b){let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&L)a^=67;}return z;}
const F=[1,2,3,6].map(h=>Array.from({length:L},(_,x)=>{let v=x;for(let j=0;j<h;j++)v=mul(v,v);return v===x;}));
const xy=v=>[(v&31)*2,(v>>5)*2];const line=v=>{const [a,b]=xy(v);return !a?1:!b?2:a===b?3:0;};
const out={1:[0,0,0],2:[0,0,0],3:[0,0,0],6:[0,0,0]};
for(let a=1;a<1024;a++)for(let b=a+1;b<1024;b++){const c=a^b;if(c<=b)continue;const rows=xy(a).concat(xy(b));const h=[1,2,3,6][F.findIndex(row=>rows.every(x=>row[x]))];out[h][line(a)&&line(a)===line(b)?1:2]++;}
console.log(out);
```
