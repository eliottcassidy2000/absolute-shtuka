# At the split dyadic frame change, exactly two depth pairs save a digit

Take the same [fixed-two-marks degree-eight family over Q(√17)](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4eca31fe6269a74d04cedd54c7b390a733cda48/sources/project07-two-pole-fixed-marks-exact-eight-to-fourteen.md). After the shift, compare the coefficient depth in conjugate coordinates U,V with the depth after returning to the rational variables U=X+√17 Y, V=X−√17 Y. Denote the depths by e and f, respectively. Then the possible pairs are the diagonal (8,8),…,(14,14) and **(9,8), (10,9)**, with no others. In particular, the dyadic frame collision can save one digit on a marked polynomial but not two in this family.

For Haar-uniform lower coefficients, out of 16,384 equal-volume cases the counts are:
```
(e,f)         (8,8) (9,8) (9,9) (10,9) (10,10) (11,11) (12,12) (13,13) (14,14)
count             1     1    14     16     224     768     3072     4096     8192
```
The one-digit saving occurs 17 times in 16,384. This is the same fixed marks and same local distribution as the [four-read conjugate-frame law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20f54bc982d3e1b00890b0f8c29a4d68aa6c0e86/sources/project07-split-shift-four-read-full-cost-distribution.md), not an assumption that independent polynomials are sampled in the two charts.

## Joint integer check

Use the 2^14-scaled shift matrix A and the affine vector of its three fixed terms. In the rational chart the map on homogeneous degree r+s is U↦X+Y, V↦X−Y; the omitted factor (√17)^s on coefficient X^rY^s is a local unit, so it does not affect divisibility. Let that substitution matrix be L. For upper bounds e≤E and f≤F the *same* free variables must solve the stacked congruences A modulo 2^(14−E) and LA modulo 2^(14−F), with their corresponding affine vectors. Use a common modulus and scale the two row blocks accordingly. Unit pivot elimination either exposes an inconsistent low bit or counts the index of the homogeneous kernel. Subtracting the cumulative joint counts gives the table.

The verification only needs the local translating point to the indicated precision: the actual root/shift construction agrees with the rational model by at least sixteen digits after normalizing pole depths. All scaled coefficients are therefore unchanged at the tested precisions. Terms of total degree eight are fixed integral after substitution; they impose no further constraints for the positive thresholds tested.

The conjugate floor is 8 by the protected V^4 coefficient. Rational depth f is at most e by integral substitution. To rule out all depths f≤7 it suffices to test (E,F)=(14,7); the replay rejects this congruence. Tests below that are redundant. The positive Haar measures in the table also give actual realizations by split CRT, not just admissible limiting coefficients. This prices cancellation under one specific frame change, not the full operator or global descent.

```js
function C(n,k){if(k<0||k>n)return 0n;if(!k)return 1n;return C(n-1,k)+C(n-1,k-1);}
const mod=(a,n)=>(a%n+n)%n;
function inv(a,n){let u=1n,v=0n,b=n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v];}if(a!==1n)throw Error("bad pivot");return mod(u,n);}
const B=[];for(let i=0;i<=7;i++)for(let j=0;i+j<=7;j++)B.push([i,j]);
const free=B.filter(([i,j])=>!(i===3&&j===4)&&!(i===4&&j===3));
const A=B.map(([r,s])=>free.map(([i,j])=>r>i||s>j?0n:C(i,r)*C(j,s)*2n**BigInt(14-2*(i-r)-(j-s))));

const fixed=[[4,4,1n],[3,4,-1n],[4,3,-2n]];
const off=B.map(([r,s])=>fixed.reduce((z,[i,j,c])=>r>i||s>j?z:z+c*C(i,r)*C(j,s)*2n**BigInt(14-2*(i-r)-(j-s)),0n));
const L=B.map(([a,b])=>B.map(([i,j])=>{
 if(i+j!==a+b)return 0n;
 let m=0n;for(let l=0;l<=b;l++)m+=C(i,l)*C(j,b-l)*(-1n)**BigInt(b-l);
 return m;
}));
const Q=L.map(row=>A[0].map((_,c)=>row.reduce((v,m,k)=>v+m*A[k][c],0n)));
const to=L.map(row=>row.reduce((v,m,k)=>v+m*off[k],0n));
function combined(e,f){
 let low=Math.min(e,f),n=14-low,M=2n**BigInt(n),R=[];
 for(const [t,D,v] of [[e,A,off],[f,Q,to]])for(let i=0;i<D.length;i++){
  let w=2n**BigInt(t-low);
  R.push([...D[i],-v[i]].map(x=>mod(w*x,M)));
 }
 let d=0;
 while(n>0&&R.length&&R[0].length){
 let i=R.findIndex(r=>r.slice(0,-1).some(x=>x%2n));
 if(i<0){if(R.some(r=>r.at(-1)%2n))return null;R=R.map(r=>r.map(x=>x/2n));M/=2n;n--;continue;}
 let v=R[i],j=v.findIndex(x=>x%2n),k=inv(v[j],M);v=v.map(x=>x*k%M);d+=n;
 R=R.filter((_,a)=>a!==i).map(r=>r.map((x,l)=>mod(x-r[j]*v[l],M)).filter((_,l)=>l!==j));
 }return d;
}
const out=[];for(let e=6;e<=14;e++)for(let f=6;f<=e;f++){
 let a=combined(e,f);if(a!==null)out.push([e,f,a]);
}
const expected=[[8,8,14],[9,8,13],[9,9,10],[10,8,13],[10,9,9],[10,10,6],[11,8,13],[11,9,9],[11,10,6],[11,11,4],[12,8,13],[12,9,9],[12,10,6],[12,11,4],[12,12,2],[13,8,13],[13,9,9],[13,10,6],[13,11,4],[13,12,2],[13,13,1],[14,8,13],[14,9,9],[14,10,6],[14,11,4],[14,12,2],[14,13,1],[14,14,0]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("joint index census");

```
