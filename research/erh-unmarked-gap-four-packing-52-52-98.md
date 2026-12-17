# The 52-by-52-by-98 packing gap survives without marking

For the three coordinate half-widths (52,52,98), the exact **unmarked** minimum largest integer weight is **10,993**. Every optimizer places its largest weight on the coordinate of half-width 98. Up to swapping the equal short coordinates and changing signs of any weights, the only optimizers are (10888,10989,10993) and (10888,10985,10993). Thus the gap of four over the marked hexagonal floor 10,989 is not an artifact of forcing the weight assignment in this box.

The [marked gap-four classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89e5985d7681b07b1ea5865666e99d4bf06d02c5/research/erh-marked-hexagonal-packing-exact-gap-four-family.md) already gives the two weights on the appropriate coordinate. The task here is an exhaustive and short obstruction to putting the largest weight on a short coordinate, not a claim about all boxes just below the [unmarked rectangular boundary](https://github.com/eliottcassidy2000/math/blob/4a53827b763304107580f8305f5e00ca14c60e5d/research/erh-anisotropic-three-ledger-unmarked-rectangular-sharp-threshold.md).

## Projection screens all except 3,541 wrong assignments

Write the positive weights as W,U,T with W on one short coordinate and T on the long one; equal weights are impossible. Put Q=105, F=197. The kernel projected onto the coordinates of U,T is an integer lattice of determinant at most W, and its open section is

    |y|<Q, |z|<F, |(U/W)y+(T/W)z|<Q.

A nonzero integer point in the section is an actual collision. By Minkowski the section can have area at most 4W. The area is nonincreasing in U and in T separately, as follows by the interval-intersection argument in the cited rectangular proof. At U=T=W the area divided by four is Q²−(2Q−F)²/4=10982.75. Therefore only W=10983,...,10993 need checking.

Change variables to the rectangle of half-widths Q and QU/W, with strip bound TF/W. Outside the two-triangle regime the strip removes no corners or covers a complete centered strip across the narrower side; both cases are handled explicitly below. The exact area filter first decreases T with U relaxed to W, then decreases U at each remaining T. Since the comparisons are monotone, the first failure in either scan stops it. At W=10993 the long weight must be within 11 of W and just 950 wrong triples survive. Summed over the eleven W values there are 3,541.

## Exact collision check

For each surviving candidate, scan y=0,...,104. Solve Tz≡−Uy mod W by gcd and one modular inverse, then enumerate its progression inside |z|≤196. Test the remaining coordinate x=−(Uy+Tz)/W against |x|≤104. Sign symmetry of the difference box makes y≥0 sufficient. The replay returns a nonzero collision for each of the 3,541 candidates. All geometric tests use exact integer cross-products.

```js
const rows=(()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a;
const eg=(a,b)=>b?(()=>{const [g,x,y]=eg(b,a%b);return [g,y,x-Math.floor(a/b)*y];})():[a,1,0];
const mod=(a,m)=>(a%m+m)%m;
function collision(W,U,T,H,Z){
 const g=gcd(W,T), M=W/g, inv=mod(eg(T/g,M)[1],M);
 for(let y=0;y<=H;y++){
  if((U*y)%g)continue;
  const z0=mod(-(U*y/g)*inv,M);
  for(let z=z0+Math.ceil((-Z-z0)/M)*M;z<=Z;z+=M){
   if((y||z)&&Math.abs((U*y+T*z)/W)<=H)return [-(U*y+T*z)/W,y,z];
  }
 }
 return null;
}
function excluded(Q,d,W,U,T){
 const [q,f,w,u,t]=[Q,2*Q-2*d-1,W,U,T].map(BigInt);
 if(t*f>=q*(w+u))return q*q>t;
 if(t*f<=q*(w-u))return q*f>w;
 return 4n*q*q*u*w-(q*(w+u)-t*f)**2n>4n*t*u*w;
}
const Q=105,d=6,lo=10983,hi=10993,H=Q-1,Z=2*(Q-1-d);
let stats=[];
for(let W=lo;W<=hi;W++){
 let vDone=0,survive=0;
 for(let v=1;v<W;v++){
  const T=W-v; if(excluded(Q,d,W,W,T))break;
  vDone=v;
  for(let u=1;u<W;u++){
   const U=W-u;if(excluded(Q,d,W,U,T))break;
   if(u===v)continue;
   survive++;
   if(!collision(W,U,T,H,Z))throw Error([W,U,T]);
  }
 }
 stats.push([W,vDone,survive]);
}
return stats;
})();
if(rows.reduce((n,r)=>n+r[2],0)!==3541||rows.at(-1).join()!=="10993,11,950")throw Error("census");
```

This removes the marking from one exact gap-four example. The [unbounded square-gap construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/638405931942d0524e2604786bb4d20b8feac030/research/erh-marked-hexagonal-packing-all-square-arithmetic-gaps.md) still assumes marking.
