# Joint height geometry on the marked 7/349 Eisenstein lattice

The [marked rational two-shell rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4aa9e28428345b0f33bf736247b19905d629fe25/sources/bombieri-lang-eisenstein-marked-rational-height-exact-two-shells.md) and the [four-basis projective envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1940310d3ae3e2792f7e00749d53ed1d78c821/sources/three-point-eisenstein-projective-four-basis-angle-dictionary.md) use conjugate generators. Put them in **one lattice**. A shortest rational witness and a best common matrix basis can be attained together: the rational minimizer is one of the two columns. With H₁ the rational height and H₂ the matrix height, the ratio has sharp accumulation bounds 1 and 4 on each rail. The sector where H₂≥3H₁ is a 30° rotation of the sector where the rational norm-three shell wins. The two are disjoint.

## Identification includes the actual marked coordinates

Write the projective generator as Δ=(2−ω)^N(20+3ω)^M, conjugate to the rational ideal generator. If w=u+vω is in (Δ), then its conjugate equals (u−v)−vω. Writing this as b+(1−ω)a gives (a,b)=(v,u−2v), *exactly* the projective column chart, not merely an isomorphism of norm forms. For Q=7^N·349^M>1, a primitive shortest vector can be chosen with b>0 by sign; a nonprimitive vector cannot be strictly shorter than the minima given below, which also follow from the full lattice check. Thus H₁ is the first sup-norm minimum of the column lattice and H₂ its optimal basis height. The private affine coordinate remains pinned and is not recovered by this identification.

Rotate Δ by a unit to A+Dω, A>0 and 0≤D≤A; set t=D/A. For t≤1/2, conjugation puts the rational generator in the negative half-sector with coordinates (A−D,−D); for t≥1/2, multiply that conjugate by 1+ω to get (A,A−D) in the positive half-sector. Substituting into the rational sector test gives:

| t | H₁/A |
|---|---|
| [0,1/3] | 1−2t |
| [1/3,3/4] | t |
| [3/4,4/5] | 3−3t |
| [4/5,1] | 2t−1 |

There is also a direct simultaneous construction. The vector Δ has sup-norm max(D, |A−2D|) and attains H₁ up to t=3/4. For t≥3/4, (1−ω)Δ has sup-norm max(2D−A, 3A−3D) and attains H₁. The optimal matrix in the cited basis envelope uses Δ throughout; for t≥2/3 it uses exactly this norm-three vector as its second column, so it contains **both** the canonical generator and the rational optimum in the shell-win interval.

For completeness these are the full lattice minima, not just primitive rational minima: the constructed H₁ is ≤√Q. Any vector of height ≤H₁ obeys Norm(w)≤7H₁²≤7Q. Its parameter w/Δ therefore has norm 1,3,4 or 7. Norm 4 is twice a unit and cannot beat a unit. Norm 7 would require simultaneous equality, possible only at H₁=√Q and |a|=|b|=H₁ with matching signs. In the sector the former occurs only at t=0 or 1; both give Q=A², excluded on the actual rails by inequivalence of the conjugate prime factorizations. Even on those directions the equality vector cannot improve the height.

## Exact comparison and angular frequency

Union the breakpoints of the H₁ and H₂ formulas. On a joined interval the ratio is a quotient of two linear functions, so extrema occur at its ends unless it is constant. At the successive endpoints the ratios are:
```
t:  0   1/3   1/2   6/11  5/9  5/8  2/3  3/4  4/5  1
R:  1    4     3    13/6  11/5  7/5  3/2   1   4/3  1
```
Both extremes are accumulation values on either prime rail by the [irrational-angle argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d027fcd137bc2f1e6a64dcc43cb3dfb8d9a62b4/sources/bombieri-lang-eisenstein-marked-height-angle-frequency.md). Solving the linear inequalities gives
```
R ≥ 2: 1/5 ≤ t ≤ 4/7.
R ≥ 3: 2/7 ≤ t ≤ 1/2.
Strict norm-three rational win: 3/4 < t < 1.
```
The angle φ=atan(√3·t/(2−t)) ranges from 0 to π/3. A rotation by π/6 sends t to (1+t)/(2−t) on the R≥3 interval; its endpoints map to 3/4 and 1. In particular the asymptotic fraction of depths with R≥3 is exactly (3/π)atan(√3/7), about 23.16%, the same as the strict shell-win rate, but no depth of either kind is of the other kind. Within the win interval R≤4/3. For R≥2 the fraction is (3/π)atan(13√3/51), about 39.70%. As in the source angular argument, these limits hold on either rail and rectangular depth windows with a growing side, uniformly in the starting offsets. All ratio thresholds follow from the same linear interval procedure; no independence of angles is assumed.

**Branch audit at depth one.** A parallel [first-minimum calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed97eefa1adbe243a1a5ff084d20691bca3871e0/sources/three-point-eisenstein-basis-versus-first-minimum-angular-law.md) finds the genuine extremal direction (3,1), but that direction gives the conjugate 7-branch in the column chart used here. On the named rail the projective generator is 2−ω; multiplication by 1+ω sends it to 3+2ω, so at (N,M)=(1,0) the heights are **(2,3)**. Directly the rational branch requires a≡5b mod 7; (a,b)=(−2,1) achieves height 2 and no height-one candidate belongs. The direction (3,1) instead has shortest (a,b)=(1,1), on a≡b mod 7, and yields heights (1,4). The maximum ratio 4 occurs only at t=1/3, so it is approached but never attained on the named rails: integral coordinates there would be (3k,k), whose generator has an integer factor k. For k>1 that introduces both split prime factors at a rational divisor of k, or a prime outside 7/349, impossible for the marked ideal. The only remaining k=1 has the wrong branch. Likewise ratio 1 only occurs at t=0,3/4,1; the first and last make the ideal conjugation invariant, and the middle has norm divisible by 13. The open range (1,4) is therefore sharp for actual named depths.

Example over 7 alone: depth 2 has (A,D)=(8,3) and (H₁,H₂)=(3,11). Depth 7 has (1006,757) and (747,757), so the familiar rational norm-three saving can live inside the optimal basis while costing only 10 to complete it.

The distinction is analogous to keeping the [marked coordinate in a shared-height comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/1850b18f18c5f22a023d99d59512fd38980b10b1/concepts/shared-height/seven-clock-integral-rational-and-literal-source-height-scales.md): minimizing over one visible direction and keeping a full basis are different, even when the best scalar can be carried into the best matrix. This remains the split Eisenstein model, not a proof of source-sized affine descent or an absolute shtuka.

## Replay

```js

function checks(limit){
const norm=(a,b)=>a*a-a*b+b*b;
const W=[];
for(let a=0;a<=6;a++)for(let b=-6;b<=6;b++)if((a>0||a===0&&b>0)&&norm(a,b)<=21)W.push([a,b]);
const val=([a,b],A,D)=>Math.max(Math.abs(b*A+(a-b)*D),Math.abs((a-2*b)*A+(b-2*a)*D));
const det=(z,w)=>z[0]*w[1]-z[1]*w[0];
const pairs=W.flatMap((z,i)=>W.slice(i+1).filter(w=>Math.abs(det(z,w))===1).map(w=>[z,w]));
const h1=(A,D)=>D*3<=A?A-2*D:4*D<=3*A?D:5*D<=4*A?3*(A-D):2*D-A;
const h2=(A,D)=>D*2<=A?A+D:11*D<=6*A?5*A-7*D:9*D<=5*A?-A+4*D:8*D<=5*A?4*A-5*D:3*D<=2*A?-A+3*D:4*D<=3*A?3*(A-D):D;
const partner=(A,D)=>2*D<=A?[1,1]:9*D<=5*A?[3,-1]:3*D<=2*A?[2,-1]:[1,-1];
let cases=0,multi=[];
for(let A=1;A<=limit;A++)for(let D=0;D<=A;D++){
const x=h1(A,D),y=h2(A,D);
const table=W.map(z=>val(z,A,D));if(Math.min(...table)!==x)throw Error('h1');
if(Math.min(...pairs.map(([z,w])=>Math.max(val(z,A,D),val(w,A,D))))!==y)throw Error('h2');
const g=[1,0],p=partner(A,D);
if(Math.min(val(g,A,D),val(p,A,D))!==x||Math.max(val(g,A,D),val(p,A,D))!==y)throw Error('common');
for(let i=0;i<W.length;i++)if(table[i]===x&&!pairs.some(([z,w])=>(z===W[i]||w===W[i])&&Math.max(val(z,A,D),val(w,A,D))===y))throw Error('any closest');
if(table.filter(h=>h===x).length>1&&A<=10)multi.push([A,D,W.filter((_,i)=>table[i]===x)]);
if((y>=3*x)!==(7*D>=2*A&&2*D<=A))throw Error('three');
if((y>=2*x)!==(5*D>=A&&7*D<=4*A))throw Error('two');
cases++;
}
return {cases,multi};
}

console.log(checks(120).cases); // 7380 exact directions
```
