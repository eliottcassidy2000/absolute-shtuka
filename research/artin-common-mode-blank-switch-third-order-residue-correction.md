# Third-order corrections at the first shared-noise blank switch

Use the [two-site critical window](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e36901f922217eb23829824aa01a6828fda0761/research/artin-sine-common-noise-critical-blank-threshold.md); the [independent three-residue calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cec54647cf7154c3d9feecb758d0ec7f233cb4b/sources/fermat-artin-common-mode-critical-window-three-residue-clock.md) also gives the exact residue-two switch. For large B on each residue class, the variance at which the optimal design first switches to a blank has expansion
```
λ = 3/B + h_r/B² + g_r/B³ + O(B⁻⁴)
r=0: h=7, g=1904/135
r=1: h=5, g=824/135
r=2: h=6, g=12.
```
Thus with λ exactly 3/B+h_r/B², **zero blanks wins in all three cases**. Residue two agrees with the exact 3/(B−2).

Let t=1/B and write the interior site as x=1/2+u t. At fixed h and at one of the adjacent discrete quota candi­dates, the strictly positive curvature (480 in the quadratic in u) gives the optimizing u=u₀+O(t), where u₀=−3(δ1+2δz)/20 and δ1=i−2r/3+h/18, δz=z−h/12. The coefficient of t³ in B times the variance can be computed at u₀ without changing it: the movement in u from u₀ affects the value only at order t⁴. Divide the three exact squared weights by their normalized quotas 2/3+(i−2r/3)t, 1/3+(−i+2r/3−z)t, and 1/(3+ht)+zt. The one-blank variance minus the zero-blank variance has order t³, with h-derivative in that coefficient equal to −108/5, −108/5 and −96/5. At the leading tie, the coefficients of t⁴ in the difference are 7616/25, 3296/25 and 1152/5. Solving for the root gives the displayed shift. Analyticity and the nonzero derivative give a unique local crossing. The other quota candidates have a strict gap in the preceding coefficient there.

This is a correction in the scalar shared-noise allocation, not in the arithmetic grid or a claim about its covariance. The replay uses exact fractions.

~~~js

const g=(a,b)=>b?g(b,a%b):a<0n?-a:a;
function R(p,q=1n){p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q;}if(!q)throw Error("zero");const d=g(p,q);return [p/d,q/d];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>R(-a[0],a[1]);
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const pow=(a,n)=>n===0?R(1):mul(a,pow(a,n-1));
function seriesRatio(p,q){const c=[];for(let n=0;n<=3;n++){let v=p[n];for(let j=1;j<=n;j++)v=sub(v,mul(q[j],c[n-j]));c.push(div(v,q[0]));}return c;}
function cost(r,h,i,z){
 const d1=add(sub(R(i),R(2*r,3)),R(h,18)),dz=sub(R(z),R(h,12));
 const u=mul(R(-3,20),add(d1,mul(R(2),dz)));
 const x1=sub(R(i),R(2*r,3)), x2=sub(neg(x1),R(z));
 const a=seriesRatio([R(16),R(0),mul(R(128),pow(u,2)),R(0)],[R(2,3),x1,R(0),R(0)]);
 const b=seriesRatio([R(4),mul(R(16),u),mul(R(48),pow(u,2)),mul(R(128),pow(u,3))],[R(1,3),x2,R(0),R(0)]);
 const c=seriesRatio([R(4),mul(R(-16),u),mul(R(48),pow(u,2)),mul(R(-128),pow(u,3))],[R(1,3),sub(R(z),R(h,9)),R(h*h,27),R(-h*h*h,81)]);
 return a.map((v,j)=>add(add(v,b[j]),c[j]));
}
const fmt=a=>a.join('/');
const out=[];for(const [r,h,i,j] of [[0,7,0,-1],[1,5,1,0],[2,6,1,1]]){
 const a=cost(r,h,i,0),b=cost(r,h,j,1);
 out.push([r,h,a.map(fmt),b.map(fmt),fmt(sub(b[3],a[3]))]);
}
if(JSON.stringify(out)!=="[[0,7,[\"48/1\",\"28/1\",\"-98/15\",\"343/75\"],[\"48/1\",\"28/1\",\"-98/15\",\"23191/75\"],\"7616/25\"],[1,5,[\"48/1\",\"20/1\",\"262/15\",\"273/25\"],[\"48/1\",\"20/1\",\"262/15\",\"3569/25\"],\"3296/25\"],[2,6,[\"48/1\",\"24/1\",\"36/5\",\"18/5\"],[\"48/1\",\"24/1\",\"36/5\",\"234/1\"],\"1152/5\"]]")throw Error("tie expansion");
~~~
