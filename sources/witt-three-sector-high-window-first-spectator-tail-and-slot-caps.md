# Three-sector Witt high window through the first spectator tail, with slot caps

The [second high-window theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70a6e4eef75e9e184a456c744d477aed3a0702f1/sources/witt-three-sector-second-high-window-exact-dimension.md) splits the head and one collapsing-tail direction at deficit below 2p. We extend to deficit strictly below \((e_x+1)p\) in the original X sector. In particular this crosses the first **spectator**-tail boundary at deficit \(e_xp\). It gives an exact dimension with both original slot caps.

Use depth three, odd p and \(2\le e_i<p\) in all three named sectors. Let D be the integral homogeneous weight, h_i the nonnegative raw cuts under the [original valuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md), \(L,R\) the inclusive original X and Y slot caps, and assume
\[
 0\le e_xD-h_x < (e_x+1)p.
\]
The Y-high case follows by swapping the names. When the caps are absent, the same formula with a change of labels works if the high sector is the shear; we do not rotate binding caps.

## Extracting the exact register

Write \(J=X_1,K=Y_1,x=X_0,y=Y_0,u=x+y\). In sector X the [depth-three basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) assigns deficit p to J and \(e_x p\) to K. The second-tail coordinates and the cancellation generator cost at least p², so they are excluded because \((e_x+1)p\le p^2\). A mixed \(JK\) already costs \((e_x+1)p\), and \(K^2\) costs at least that. Every candidate therefore has the exact shape
\[
 F(x,y)+A(x,y)J+B(x,y)K+\sum_{j=2}^{e_x}P_j(x,y)J^j .
\]
There is no formal bound on D beyond the marked deficit. This form is in original coordinates in the X-high case, so there is no change to the slot bounds.

In either other sector, J becomes a nonzero scalar times its spectator tail plus a multiple of its collapsing tail plus a head carry. For the greatest \(j\ge2\) present, the coefficient of the j-th spectator-tail power is exactly a nonzero scalar times \(P_j\); no lower-degree term can reach it. Exact monomiality on the first two digits requires this coefficient to be divisible by that sector's head line to exponent \(a_i=\lceil h_i/e_i\rceil\). Once that holds \(P_jJ^j\) individually passes that sector since J has nonnegative order. Remove it and descend in j. Thus every \(P_j\) (j≥2) independently passes both other line tests; there is genuine coupling only in the linear-tail part.

## Dimension formula including the spectator

Put \(s_i=\max(0,\lceil(h_i-(e_i-1)p)/e_i\rceil)\) and \(d=D-p\). For the linear-tail part use the intervals
\[
\begin{aligned}
 I_F&=[\max(a_x,D-R),\min(D-a_y,L)],\\
 I_A&=[\max(s_x,d-R),\min(d-a_y,L-p)],\\
 I_B&=[\max(a_x,D-R),\min(d-s_y,L)] .
\end{aligned}
\]
Let \(I'_A,I'_B\) shorten the upper endpoints by \(s_u\), and let \(M=|I_F|\). Then its dimension is
\[
 (M-a_u)_+ + |I'_A|+|I'_B|
      -\min(a_u-s_u, |I'_A\cup I'_B|).
\]
For \(j=2,\ldots,e_x\) with \(jp\le D\), set \(d_j=D-jp\) and \(b_j=\max(0,\lceil(h_x-j(e_x-1)p)/e_x\rceil)\). Add
\[
 \bigl[\min(d_j-a_y,L-jp)-\max(b_j,d_j-R)+1-a_u\bigr]_+
\]
for each j. Empty intervals contribute zero.

**Why the linear formula still works at large D.** The [first-tail interval proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/476089576a590a1fc86c8df2bd5d9ff91940ee4c/sources/witt-first-tail-three-sector-unequal-thresholds-and-slot-caps.md) used \(d<p\) to prevent coincident tail exponents modulo p and to keep \(I_A+p\) away from \(I_B\). Here the high mark replaces that hypothesis: \(s_x>D-2p=d-p\). Consequently both tail intervals lie in \([s_x,d]\), with width <p, while \(I_A+p\) lies strictly above d. These two facts make the same residue Vandermonde and interval-lift arguments apply verbatim. In detail, the third chart requires \(u^{s_u}\mid A\), \(u^{a_u}\mid B-A\), \(u^{a_u}\mid F+A C_p\). The jets of \(A'-B'\) have rank \(\min(a_u-s_u,|I'_A\cup I'_B|)\) because the retained exponents are distinct modulo p and \(a_u-s_u\le p\). The head interval contains the disjoint sets \(I_A+p\) and \(I_B\). If \(M<a_u\), any nonzero tail requires \(s_u\) extra positions in its original interval, making the tail jet injective on the union and forcing A=B. Then \(F=-A C_p\) lies in the permitted head interval. If \(M\ge a_u\), the head jet is onto. This handles the actual carry even with unequal binding caps.

## Example and replay

For p=5, D=12, all exponents 2 and h_y=h_u=2, the high cut h_x=14 is exactly the first spectator boundary. The dimensions at h_x=14,15,16 are \(6,4,3\) without caps and \(2,1,1\) with caps (9,9). The cut 14 includes the spectator term as well as the newly allowed square of the first collapsing tail; the successive cuts discard those layers. The program checks 4,000 exact residual ranks including caps, unequal thresholds, and D≥p² where the high cut alone eliminates the higher coordinates. This is not the global certificate or the order-75 common-cut problem.

~~~js
const C=(n,k)=>{if(k<0||k>n)return 0n;let s=1n;for(let i=1;i<=k;i++)s=s*BigInt(n+1-i)/BigInt(i);return s;};
function check(p,D,e,h,L,R){
 const md=x=>(x%p+p)%p, a=e.map((v,i)=>Math.ceil(h[i]/v)), s=e.map((v,i)=>Math.max(0,Math.ceil((h[i]-p*(v-1))/v)));
 const I=(l,r)=>l>r?[]:Array.from({length:r-l+1},(_,i)=>l+i);
 const F=I(Math.max(a[0],D-R),Math.min(D-a[1],L)),d=D-p;
 const A=I(Math.max(s[0],d-R),Math.min(d-a[1],L-p));
 const B=I(Math.max(a[0],D-R),Math.min(d-s[1],L));
 const aa=A.slice(0,Math.max(0,A.length-s[2])),bb=B.slice(0,Math.max(0,B.length-s[2]));
 let want=Math.max(0,F.length-a[2])+aa.length+bb.length-Math.min(a[2]-s[2],new Set(aa.concat(bb)).size);
 for(let j=2;j<=e[0]&&j*p<=D;j++){
  const d=D-j*p,x=Math.max(0,Math.ceil((h[0]-j*(e[0]-1)*p)/e[0]));
  want+=Math.max(0,Math.min(d-a[1],L-j*p)-Math.max(x,d-R)+1-a[2]);
 }
 const modb=(n,k)=>Number(C(n,k)%BigInt(p)), shift=D+1;
 const enc=(i,j,k)=>i+shift*(j+shift*k);
 const add=(A,i,x)=>{x=md((A.get(i)||0)+x);if(x)A.set(i,x);else A.delete(i);};
 const mul=(A,B)=>{const V=new Map();for(const [i,x] of A)for(const [j,y] of B)add(V,i+j,x*y);return V;};
 const X=new Map([[0,-1],[1,1]]),Y1=new Map([[enc(0,0,1),1]]);
 const X1=new Map([[enc(0,1,0),1],[enc(0,0,1),-1]]);
 for(let j=1;j<p;j++)for(let i=0;i<=j;i++)add(X1,i,Number((C(p,j)/BigInt(p))%BigInt(p))*modb(j,i)*((j-i)&1?-1:1));
 const powers=(A,n)=>{let S=[new Map([[0,1]])];while(S.length<=n)S.push(mul(S.at(-1),A));return S;};
 const xs=powers(X,D),js=powers(X1,Math.floor(D/p)), bank=new Map();
 let cols=0;
 for(let j=0;j*p<=D;j++)for(let k=0;(j+k)*p<=D;k++)for(let x=0;x<=D-p*(j+k);x++){
  const y=D-p*(j+k)-x;
  if(x+j*p>L||y+k*p>R||e[0]*x+p*(e[0]-1)*j<h[0]||e[1]*y+p*(e[1]-1)*k<h[1])continue;
  cols++;const row=mul(mul(xs[x],js[j]),k?Y1:new Map([[0,1]]));
  for(const key of row.keys())if(e[2]*(key%shift)+p*(e[2]-1)*(Math.floor(key/shift)%shift)>=h[2])row.delete(key);
  while(row.size){
   const q=Math.min(...row.keys()), v=row.get(q);
   if(!bank.has(q)){bank.set(q,row);break;}
   const old=bank.get(q);let l=0;while(md(v+l*old.get(q)))l++;
   for(const [t,h] of old)add(row,t,l*h);
  }
 }
 if(want!==cols-bank.size)throw Error([p,D,e,h,L,R,want,cols-bank.size]);
 return want;
}
let seed=9;const next=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n;};
let checked=0;for(const p of [3,5,7,11,13])for(let i=0;i<400;i++){
 const D=1+next(6*p), e=Array.from({length:3},()=>2+next(p-2)), h=[Math.max(0,e[0]*D-next((1+e[0])*p)),next(D+1),next(D+1)];
 checked++;check(p,D,e,h,next(D+1),next(D+1));checked++;check(p,D,e,h,D,D);
}
console.log({checked,example:[14,15,16].map(h=>[h,check(5,12,[2,2,2],[h,2,2],12,12),check(5,12,[2,2,2],[h,2,2],9,9)])});~~~
