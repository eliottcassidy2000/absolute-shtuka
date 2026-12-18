# Two inequivalent 2,560-word lifts with identical named pair data

Use the [21-center/19-mark doubled template](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ecc2b9486f14c7cf70471311bd73d309ee329da/sources/littlewood-split-witt-doubled-code-distance-spectrum-boolean-cut.md). Replace each base center a other than 255 and 127 by all (u,u+a) with u even of length eight. At the two marked endpoints keep exactly one per u. Deleting bit seven gives z=(x,y,b) in F₂³ × F₂³ × F₂, and we keep 127 when Q_g(z)=x·y+g(y) is one and 255 otherwise. Take g(0)=0. These are 128 boards, all with 2,560 words and minimum distance three, since they delete one endpoint per doubled contact of the known template. Each has t=56 switches.

## All named pair offsets coincide

Put f_g=(-1)^Q_g. Summing over x gives 16 for the total of f_g (only y=0 survives). For offset (a,c,d), the product f_g(z)f_g(z+(a,c,d)) has x phase x·c. If c is nonzero it sums to zero; if c=0 it sums to zero unless a=0, when the total is 128. This is independent of g, and the mean and autocorrelation determine every ordered joint endpoint count at that offset. Pairs between switch words therefore have the same XOR-difference counts, because their XOR depends only on the address difference and the two endpoint choices. Pairs involving the fixed fibers depend only on t by translation of all even addresses. Thus the *full 65,536-bin named XOR histogram*, not just radial distance, is identical for all 128 boards. In particular each has 29,984 unordered pairs at distance three.

## Two boards cannot be related by any cube isometry

For coordinates (z,h,a) with h the parity of u and a the XOR of the two eight-bit halves, write the indicator of the full board over F₂ as
`(1+h)[B(a)+Q_g(z) D(a)]`.
Here B is the indicator of the 19 fixed endpoints together with 255; D indicates {127,255}, a seven-fixed-coordinate subcube. Thus deg D=7 and deg B≤8. For deg Q_g≥2, the highest-degree monomials from h Q_g D cannot cancel: the three variable sets are disjoint and the fixed term has degree at most nine. Consequently the indicator degree is exactly 8+deg Q_g. The choices g=0 and g=y₁y₂y₃ give degrees 10 and 11, so not even an affine bijection of the ambient binary vector space maps one board to the other. All cube isometries are such bijections.

## A third-order reading exposes the missing data

Named comparisons at addresses z,z+(0,r,0),z+(0,s,0) have sign-product sum
`16 (-1)^(g(r+s)+g(r)+g(s))`.
Indeed the coefficient of x now forces y=r+s. For r=(1,0,0) and s=(0,1,1), this reads +16 versus -16 for the two examples. The full third-order bank recovers g modulo linear functions: zero coboundary is exactly additivity. Four named triple probes suffice and are necessary in this family modulo linear terms: use (e₁,e₂),(e₁,e₃),(e₂,e₃),(e₁,e₂+e₃), which after subtracting the three basis values recover the four remaining function values. This is the triangle coboundary from marked tournament comparisons, but now applied to an explicit phase function invisible to every *two-point* count. The analogous requirement for an arithmetic comparison is to preserve named joint transport, not merely its pair statistics. No arithmetic gluing theorem follows.

Independent finite replay (JavaScript):
```js
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const A=[0,15,51,60,85,106,150,169,195,216,228,255];
const B=[25,38,76,82,97,127,133,138,176];
const q=(z,g)=>(pc((z&7)&((z>>3)&7))&1)^(g&&((z>>3)&7)===7?1:0);
function board(g){
  return Array.from({length:128},(_,z)=>{
    const u=z+128*(pc(z)&1);
    return [...A,...B].filter(x=>x!==255&&x!==127)
      .concat(q(z,g)?127:255).map(x=>u|((u^x)<<8));
  }).flat();
}
function histogram(L){
  const a=new Uint32Array(65536);
  for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)a[L[i]^L[j]]++;
  return a;
}
function degree(L){
  const a=new Uint8Array(65536);
  for(const i of L)a[i]=1;
  for(let j=1;j<65536;j*=2)for(let i=0;i<65536;i++)if(i&j)a[i]^=a[i^j];
  return a.reduce((m,v,i)=>v?Math.max(m,pc(i)):m,0);
}
const C=[board(0),board(1)], H=C.map(histogram);
if(!H[0].every((v,i)=>v===H[1][i]))throw Error("histogram");
if(H[0].some((v,i)=>v&&pc(i)<3))throw Error("minimum distance");
if(C.map(degree).join()!=="10,11")throw Error("inequivalence");
```
