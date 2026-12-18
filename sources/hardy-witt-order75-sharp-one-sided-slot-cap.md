# The sharp one-sided slot cap is 75 for the full original order-75 test

The [equal-slot minimum 76](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63ed57a96f396b7242366abef8304dcd6b5ac12e/sources/riemann-order75-global-cap76-exact.md) concerns the larger of two slot caps. There is also an exact answer for the smaller: **even if the other slot degree is unrestricted, neither original slot can have cap below 75.** This holds in the full six-coordinate carrier, including quadratic first tails and second tails, and at all total weights. The one-tail witness at original caps (75,77) from the [asymmetric ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1906225fee74e76b154b9c46926bd5c5b7dcaa9e/sources/witt-single-tail-all-weight-real-shear-slot-cap-formula.md) shows sharpness.

Consequently the only unresolved box in the **full two-cap Pareto frontier** is (75,76), and by symmetry (76,75). All components of that frontier lie among (75,76), (76,75), (75,77), (76,76), (77,75). If the unresolved box is empty, the frontier is (75,77), (76,76), (77,75); if it survives, the frontier is (75,76), (76,75). This does not decide that last box.

## Eliminate the other cap by a spectator specialization

Use the same exact collapsing-slot basis as in the [pinned Cap-50 replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f289f1020067bc432434d728a0df0901ce31fff/sources/witt-depth-three-order75-three-sector-cap50.md), at p=5, e=2, depth three and raw order at least 75. Keep only terms of X-slot degree at most 74. There are **372** X normal-form basis vectors, counted over the full independent rational function field K(Y0,Y1,Y2). Independence is legitimate: the uncollapsed slot has its independent generic residues and the changing of its coefficient field does not affect the X normal basis.

Apply the real shear, X=U+_W V and Y=V, then project to the independent U normal-form coordinates of order below 75. This yields a matrix with entries in K[V0,V1,V2]. It is enough to show full column rank at a single spectator value. In particular this is *not* the invalid inference that a candidate polynomial survives specialization to that value. It is a nonzero-minor argument: full rank at a point implies full rank over the fraction field, which excludes even a witness whose coefficients all vanish at the chosen point. No swap constraint is used in the lower bound.

At spectator values (1,0,0), (1,1,1) and (1,2,3), the 372 columns at cap 74 have rank 372. The specialization uses the exact second carry and the repair coordinate, not a linearized shear. The column count becomes 394 at cap 75; the first of those 22 new columns already has a dependency at these specializations, so this certificate cannot simply be extended a weight. For the sharp upper bound use the original (75,77) witness, not inference from a specialized kernel.

## Standalone patch to the pinned replay

Keep the Cap-50 replay setup and substitute 256 for every 128 in its packing. Replace the final test calls with the following function and calls. It uses the existing definitions of lin, tail, U2, and the integer Witt ghosts from that replay.

```js
function single(max,V){
const spec=A=>{const z=new Map();for(const [k,v] of A){const h=dec(k);let a=v;for(let i=0;i<3;i++)for(let j=0;j<h[i+3];j++)a=a*V[i]%5;
if(a)add(z,h[0]+h[1]*K[1]+h[2]*K[2],a)}return z};
const X=[lin,tail,U2].map(spec), R=plus(mul(pow(X[0],25),X[2]),scale(pow(X[1],10),-4));
const get=cache(word=>word.split(',').reduce((m,a,i)=>mul(m,pow([...X,R][i],+a)),mon(0)));
const polys=Array.from({length:max+1},()=>[]);
for(let f=0;50*f<=max;f++)for(let d=0;50*f+25*d<=max;d++)for(let b=0;b<10&&50*f+25*d+5*b<=max;b++)for(let a=0;a+5*b+25*d+50*f<=max;a++)if(2*a+5*b+75*f>=75)polys[a+5*b+25*d+50*f].push([a,b,d,f].join(','));
const bank=new Map;let cnt=0;for(let n=0;n<=max;n++)for(const word of polys[n]){
cnt++;const raw=get(word),row=new Map;
for(const [k,v]of raw){const h=dec(k), q=Math.floor(h[1]/10),rem=h[1]%10;if(2*h[0]+5*rem+50*q>=75)continue;
for(let f=0;f<=q;f++){const u=h[0]+25*(q-f);if(2*u+5*rem+75*f>=75)continue;
const mark=u+256*(rem+256*(h[2]+q-f+256*f));add(row,mark,v*4**q*bin(q,f)*(-1)**f);}}
while(row.size){const k=Math.min(...row.keys()),v=row.get(k),old=bank.get(k);if(!old){bank.set(k,scale(row,[0,1,3,2,4][v]));break;}for(const[j,w]of old)add(row,j,-v*w);}
if(!row.size)return [V,n,cnt,bank.size,word];}return [V,max+1,cnt,bank.size];
}
for(const V of [[1,0,0],[1,1,1],[1,2,3]]) {
 const row=single(74,V);
 if(JSON.stringify(row.slice(1))!=="[75,372,372]")throw Error(JSON.stringify(row));
 console.log(row);
}
```

This is a one-sided argument accepting arbitrary polynomial coefficients in the other original slot. It follows the archive distinction between a [shared witness and a shared projection](https://github.com/eliottcassidy2000/math/blob/5f76d28751ff140d22e8ba32d2abf80f328b0b66/research/hardy-littlewood-nested-prefix-ratio-power-width.md): the full-rank specialization is an exclusion device, never a gluing of separately valid witnesses. The multi-exponent certificate remains open.
