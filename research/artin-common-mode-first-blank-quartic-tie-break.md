# The quartic term resolves all three first-blank ties

Extend the [cubic critical-quota calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b8946a7400f6414504e0c3f20f7cf857da3b8e42/research/artin-common-mode-first-blank-critical-quota.md), with the same two-site sine experiment. At each nominal tie, the optimal bank takes **no blank** for sufficiently large B. The exact local transition in common-mode variance is
```
lambda = 3/B + kappa0/B² + tau/B³ + O(B^−4),

B mod 3         0          1          2
kappa0          7          5          6
tau         1904/135    824/135       12
```
Below that local transition take no blank; above it take one. This is scalar calibration, not a change to the Artin arithmetic grid.

## Derivation and exact checks

Put h=1/B, B lambda=3+kappa h, x=1/2+yh, and k1=2B/3+u. Dividing V by h gives the rational expression
```
  [x(1−x)]^−2 / (2/3+u h)
+ (1−x)^−2 / (1/3−(u+z)h)
+ x^−2 / ((3+kappa h)^−1+z h).
```
In each bounded quota candidate the h² coefficient is a strictly convex quadratic in y, minimized at y0=−3(u+2z−kappa/9)/20. The h³ coefficient after minimizing is exactly the coefficient at y0: the change of optimal y by O(h) contributes only at h⁴ since the h² derivative vanishes. More formally the derivative divided by h² extends analytically and has nonzero y derivative at h=0, so the optimizing branch is analytic. Compact localization and the strict gap to other quotas follow from the cited cubic comparison; the two tied pairs are the only local competitors.

Expand each reciprocal using b0=1/a0 and b_i=−sum_(j=1)^i a_j b_(i−j)/a0. The h³ coefficient in V/h gives the following quartic gap in V (one blank minus zero), at the nominal tie:

| B mod 3 | y0 with zero blanks | y0 with one blank | Quartic gap D | Derivative of cubic gap m |
|---:|---:|---:|---:|---:|
| 0 | 7/60 | −1/30 | 7616/25 | −108/5 |
| 1 | 1/30 | −7/60 | 3296/25 | −108/5 |
| 2 | 3/20 | −3/20 | 1152/5 | −96/5 |

The signed loss difference divided by h³ is analytic and has derivative m in kappa at the tie. Its local zero is kappa0−(D/m)h+O(h²) by the implicit function theorem. Every D is positive, so the original cubic equality still favors no blank. This finds the exact shift of the local switch, not an assertion about arbitrary small B.

## Archive tests
* [Collatz first-coefficient crossing](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/research/collatz-first-coefficient-crossing-sharp-carry-envelope.md) separates a leading crossing from an actual one; the quartic term plays the role of the signed correction here, without importing Collatz dynamics.
* [Wrapped Pollock rank](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/pollock_vertical_wrapped_rank_20261210.md) keeps residues on a circle separate from the continuous field step; here testing only one B mod 3 gives the wrong first-blank shift in the other two classes.
* [Pentagon orbit replay](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/04-computation/experiments/collatz_pentagon_gadget_20260930.out) distinguishes outer orbit counts from actual marked configurations. Here the two quota pairs survive the same cubic value, but need separate fourth-order evaluations.

## Exact rational replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
const add=([a,b],[c,d])=>Q(a*d+c*b,b*d), neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>Q(a*c,b*d),inv=([a,b])=>Q(b,a),div=(a,b)=>mul(a,inv(b));
const z=Q(0),p=(...a)=>[...a,...Array(4).fill(z)].slice(0,4);
const ma=(a,b)=>a.map((_,i)=>a.slice(0,i+1).reduce((s,v,j)=>add(s,mul(v,b[i-j])),z));
function ip(a){let b=p(inv(a[0]));for(let i=1;i<4;i++)b[i]=neg(div(a.slice(1,i+1).reduce((s,v,j)=>add(s,mul(v,b[i-1-j])),z),a[0]));return b;}
const pa=(a,b)=>a.map((v,i)=>add(v,b[i]));
function calc(k,u,z0){
 const kap=Q(k),Z=Q(z0), y=mul(Q(-3,20),sub(add(u,mul(Q(2),Z)),div(kap,Q(9))));
 const x=p(Q(1,2),y),xb=p(Q(1,2),neg(y));
 const A=ip(ma(x,xb)), B=ip(xb),S=ip(x);
 const U=p(Q(2,3),u),D=p(Q(1,3),neg(add(u,Z))),E=pa(ip(p(Q(3),kap)),p(z,Z));
 const v=pa(pa(ma(ma(A,A),ip(U)),ma(ma(B,B),ip(D))),ma(ma(S,S),ip(E)));
 const slope=sub(mul(Q(12),add(u,div(kap,Q(18)))),mul(Q(48,5),sub(add(u,mul(Q(2),Z)),div(kap,Q(9)))));
 return {y,v,slope};
}
for(const [k,u0,u1] of [[7,Q(0),Q(-1)],[5,Q(1,3),Q(-2,3)],[6,Q(-1,3),Q(-1,3)]]){
 const a=calc(k,u0,0),b=calc(k,u1,1);
 const d=sub(b.v[3],a.v[3]), m=sub(b.slope,a.slope);
 console.log(k,[a.y,b.y,d,m,neg(div(d,m))].map(t=>t.join("/")));
}
```
