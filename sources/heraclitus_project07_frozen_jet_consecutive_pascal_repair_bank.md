# Project 07: a consecutive Pascal block is the exact frozen-jet repair bank

**What changes.** [Maximum loss for the whole translation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e92cedf4fa37b71321894c4214ca68a0cbc3c4f5/sources/project07-translation-full-smith-spectrum.md) and [the generic marked Smith test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4828a3385e3a5e6109b5af4c80f0a155a36a17dd/sources/project07-marked-denominator-dual-obstruction.md) require a lattice image, not just a minimum coefficient. For the actual **frozen leading homogeneous layers** of the conjugate shift in [original Project 07, M46702 lines 65–95](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95), we can give that image explicitly. Each passive degree keeps exactly as many consecutive Pascal columns as there are frozen reads; the omitted columns are genuinely redundant integrally, even in small residue characteristic. No Smith solve or search through lower polynomials is needed. This is for the translation in a prescribed integral conjugate chart, not for the slope-change operator or absolute descent.

## The compressed bank

Work over a DVR O with uniformizer pi and fraction field K. Fix b,b' in K. If both shifts are integral, there is no cost. Otherwise interchange the coordinates if needed so that d=-v(b)>=1 is the larger pole depth, put u=pi^d b (a unit) and lambda=b'/b in O, and use the integral shear U=X, V=Y+lambda X. Translation becomes (X,Y) -> (X+b,Y). The shear preserves both the coefficient lattice and the total-degree filtration.

Fix total degree at most N and prescribe its highest r homogeneous layers; the lower coefficients are free and integral. For each passive degree j in Y, let m=N-j and s=min(r,m+1). Write h_l for the prescribed coefficient of X^(m-l)Y^j in the sheared frame, 0<=l<s. Given a denominator cap E>=0 define, for t=0,...,m,
\[
\delta_t=\max(0,d(m-2t)-E),\qquad
w_t=dt+\delta_t=\max(dt,d(m-t)-E).
\]
Pick s consecutive indices t_0,...,t_0+s-1 with the s smallest weights, breaking tied choices so that the set is consecutive (the weights form a discrete convex valley). The test is just the integer unimodular system
\[
\sum_{i=0}^{s-1}\binom{t_0+i}{\ell}z_i
   =(-u)^{-\ell}\pi^{d\ell}h_\ell,\quad 0\le\ell<s;
\qquad
v(z_i)\ge w_{t_0+i}\quad\text{for every }i.
\]
The cap is attained iff this test passes at every passive degree. When it passes, the solution explicitly constructs a completion: in that slice use z_i/pi^(d t_i) as the coefficient of X^(m-t_i)(pi^d X-u)^t_i, and zero the omitted coefficients. The selected columns are minimal for generating the full-rank marked image: fewer than s cannot span it over K.

**Proof.** Homogenize the slice in X,Z at degree m. The basis X^(m-t)(pi^d X-u Z)^t is integral unimodular since the degree-one determinant is a unit. Under translation its t-th element has factor pi^{d(2t-m)} times (pi^d X+u Z)^(m-t)X^t. These latter homogeneous elements are again an integral unimodular basis. Thus the simultaneous input-integral and output-cap lattice has the first basis weighted by pi^delta_t. Reading the leading s coefficients multiplies Pascal column t by pi^{w_t} and row l by (-u)^l pi^{-dl}. After row factors have been removed, the valuation of any s-minor is at least the sum of its s column weights. The s smallest weights may be chosen consecutively because sublevel sets of the convex valley are intervals; select a contiguous portion of the boundary tie. For t consecutive, the determinant of binom(t,l) is 1, by ordinary finite differences or the Vandermonde determinant with the factorials exactly canceled. Hence the chosen block reaches the minimum valuation among all s-minors and generates the same image lattice (the top determinantal ideal controls the finite index of a full-rank sublattice). In particular there are no extra residue-characteristic exceptions. This also gives the image index exponent in O^s:
\[
\sum_{i=0}^{s-1}w_{t_0+i}-d\,s(s-1)/2.
\]

If only *some* coefficients of the highest r layers are fixed in the original frame, apply the inverse shear to the full compressed image and project to just those marks. The compressed bank still generates the projection; use the general dual certificate there, as the projected columns need not be a basis. This formally distinguishes fixing all degree-seven coefficients from fixing only the two that determine the shift.

## Replay and the marked example

For the [Hardy example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba1060c3dd6dec93e6673817f21cb15cb1226366/sources/project07-split-shift-sharp-nine-digit-floor.md) choose the local representative b=1/4, b'=1/2 and freeze degree 8 and 7 of U^4 V^4 - U^3 V^4 - 2 U^4 V^3. In the sheared frame the two slices Y^0 and Y^2 fail at proposed cap 8; every slice passes at cap 9. This recovers the floor from a constructive fixed-jet test rather than identifying a protected coefficient in advance. Later [only-two-marks variant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4eca31fe6269a74d04cedd54c7b390a733cda48/sources/project07-two-pole-fixed-marks-exact-eight-to-fourteen.md) is a different projection and has floor 8.

For finite residue size q and full frozen layers, once cap E is feasible the allowed lower coefficients form one coset in the free lower lattice (total degree <=N-r). For uniform local coefficients the fraction is q^{-S}, with S=sum_{m=0}^{N-r} sum_{t=0}^m max(0,d(m-2t)-E), since differences are exactly the weighted lower lattice. If the cap is infeasible, the fraction is zero. At the degree-eight example the exponents at caps 9,10,11,12 are 4,2,1,0, recovering the previously computed two-read frequencies without assuming marked coefficients are independent. This is a local coset volume, not a probability hypothesis for arithmetic data.

The replay crosschecks all possible s-minors against the consecutive selection in 2,178 banks (p=2,3,5; m<=7, d<=3, every cap E, and s<=4), then checks the minimum cap 9 by Cramer's rule.
```js
const v=(x,p)=>{if(!x)return Infinity;let r=0;while(x%p===0n){r++;x/=p;}return r;};
function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function subsets(n,r,s=0){if(!r)return [[]];let z=[];for(let i=s;i<=n-r;i++)for(const b of subsets(n,r-1,i+1))z.push([i,...b]);return z;}
const det=M=>M.length===1?M[0][0]:M[0].reduce((a,c,i)=>a+(i%2?-1n:1n)*c*det(M.slice(1).map(row=>row.filter((_,j)=>i!==j))),0n);
function bank(m,d,E,s,p){
 const a=Array.from({length:m+1},(_,t)=>Math.max(d*t,d*(m-t)-E));
 let start=0,min=Infinity;
 for(let j=0;j+s<=a.length;j++){const w=a.slice(j,j+s).reduce((x,y)=>x+y,0);if(w<min){min=w;start=j;}}
 const col=Array.from({length:m+1},(_,t)=>Array.from({length:s},(_,l)=>l>t?0n:C(t,l)*(-1n)**BigInt(l)*p**BigInt(a[t]-d*l)));
 const read=ix=>Array.from({length:s},(_,l)=>ix.map(i=>col[i][l]));
 return {min,read,pick:read(Array.from({length:s},(_,i)=>start+i))};
}
let checks=0;
for(const p of [2n,3n,5n])for(let m=0;m<=7;m++)for(let d=1;d<=3;d++)
 for(let E=0;E<=m*d;E++)for(let s=1;s<=Math.min(4,m+1);s++){
  const {min,read,pick}=bank(m,d,E,s,p);
  const got=Math.min(...subsets(m+1,s).map(ix=>v(det(read(ix)),p)));
  if(got!==min-d*s*(s-1)/2||got!==v(det(pick),p))throw Error("minor");
  checks++;
 }
if(checks!==2178)throw Error("test count");
const f=[[4,4,1],[3,4,-1],[4,3,-2]];
for(const E of [8,9]){
 let fails=[];
 for(let j=0;j<=8;j++){
  const m=8-j,s=Math.min(2,m+1),{pick}=bank(m,2,E,s,2n);
  const b=Array.from({length:s},(_,l)=>f.reduce((a,[u,w,z])=>u+w===8-l&&w>=j?a+BigInt(z)*C(w,j)*2n**BigInt(w-j):a,0n));
  if(pick[0].some((_,i)=>v(det(pick.map((row,l)=>row.map((x,j)=>j===i?b[l]:x))),2n)<v(det(pick),2n)))fails.push(j);
 }
 if(String(fails)!==(E===8?"0,2":""))throw Error("marked floor");
}
```
