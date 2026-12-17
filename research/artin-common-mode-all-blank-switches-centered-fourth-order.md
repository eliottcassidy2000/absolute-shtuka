# All blank switches have a two-type fourth-order law

Combine the [quadratic staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48cf118c1cec636cf712e1cc2c52aca91365913a/research/ramanujan-artin-common-mode-critical-blank-transition.md) and the [first-blank fourth-order calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ffb17829837e2f0a5cc5f024d0354329b0ffa5c7/research/artin-common-mode-first-blank-quartic-tie-break.md). Use the same two-site scalar shared-offset model. In the leading staircase, take any fixed nonnegative period index d, and any of the three leading switches in that period. The critical-window coordinate is K=K_base+36d, with base rows (7,18,29), (5,19,30), (6,17,31) for B mod 3=0,1,2.

There are only two types of local switch for sufficiently large B in the given residue class:
* If the interior quota stays fixed (base switch 18,30,6), the crossing is **exactly** lambda=3/(B−K/3).
* If the interior quota drops by one (the six others), the crossing is
```
lambda = 3/(B−K/3) − 301/(135 B³) + O_K(B^−4).
```
So all switch coefficients at order B^−3 in the *uncentered* variable are positive, and their difference from the centered reciprocal law is either zero or the same negative constant. This is for each fixed switch as B→∞, not a uniform claim when d grows with B.

## Exact branch by reflection

Write u=k1−2B/3, z for the lower blank count, q=B/3−u−z for the endpoint count and t=z+1/lambda for the effective blank. When u is unchanged and z increases by one, the endpoint and blank quotas change (q,t) to (q−1,t+1). At t=q−1, these quotas swap. Replacing x by 1−x swaps their objective terms exactly and leaves the interior term unchanged. The leading two candidates are strictly separated from other quotas by the cited lattice comparison, and their loss difference has a simple zero, so this is the actual local crossing. The equation is 1/lambda=B/3−u−2z−1; the tied quadratic gives K=9(u+2z+1).

## Moving-quota branch by a finite coefficient calculation

Set h=1/B, x=1/2+yh, B lambda=3+K h. Form the rational function V/h and expand it through h³ at y=−3(u+2z−K/9)/20, exactly as in the first-blank calculation. This suffices after optimizing x because the h² coefficient in V/h is stationary. At a fixed base switch the periodic translation is (K,u,z)↦(K+36d,u−2d,z+3d); it leaves y unchanged within each of the competing branches. Each h³ coefficient is a polynomial in d of degree at most 3 by the reciprocal recursion. Its d³ term depends only on the slopes of K,u,z, not the starting values or y, so it cancels in the branch difference. The difference of the slopes of the cubic loss is nonzero and unchanged by the translation.

Consequently three exact samples per switch type suffice. Negating the quartic loss difference and dividing by the cubic slope difference gives the B^−3 shift. Exact rational arithmetic at d=0,1,2 gives K²/3 for the three reflection switches and K²/3−301/135 for the other six. The companion replay also checks d=3,4. The simple-root argument gives an O_K(B^−4) remainder in lambda. Expanding 3/(B−K/3) gives the centered statement above.

## Three archive transfers

- [Petersen norm-one stitches](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/research/petersen_norm_one_fermat_totient_stitches_20261213.md): separate the quotient return from what it does to the lifted coordinates. The staircase returns after 36 in K, while individual effective quotas translate.
- [Knight-tour ring-transition census](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/04-computation/experiments/chessboard_weave_20261006_knight_cpsat8_vectors.py): count constrained transitions before optimizing. The fixed total counts rule out treating the added blank and the lost endpoint as independent edits.
- [Gilbreath/Sierpiński implication atlas](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/research/gilbreath_conjecture_implication_atlas_sierpinski_breadth_first_20261214.md): preserve the exact scope of an implication. Here the polynomial branch comparison settles a scalar tie; it does not transfer to the discrete resonance grid or the arithmetic Artin estimate.

## Exact replay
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
const K=[[7,18,29],[5,19,30],[6,17,31]], U=[[0,-1,-1,-2],[1,0,-1,-1],[0,0,-1,-2]];
for(let r=0;r<3;r++)for(let j=0;j<3;j++){
 const v=[];for(let d=0;d<5;d++){
 const k=K[r][j]+36*d, u=i=>Q(3*(U[r][i]-2*d)+3*Math.floor(2*r/3)-2*r,3);
 const a=calc(k,u(j),j+3*d),b=calc(k,u(j+1),j+1+3*d);
 v.push(neg(div(sub(b.v[3],a.v[3]), sub(b.slope,a.slope))));
 }
 const abc=[v[0],sub(sub(v[1],v[0]),div(add(sub(v[2],mul(Q(2),v[1])),v[0]),Q(2))),div(add(sub(v[2],mul(Q(2),v[1])),v[0]),Q(2))];
 console.log(r,j+1,abc.map(t=>t.join("/")),v.map(t=>t.join("/")));
}
```
