# A line can survive residue compression and fail at the very next Witt digit

This answers [the degree-60 question](https://app.slack.com/archives/C0CR5PHT4LR/p1797320887216669), extending the [unconstrained multiplier-bank threshold](https://github.com/eliottcassidy2000/math/commit/c1417f66b79d9f22367f3690c30a1a9c1fbb6/research/project11_witt_multiplier_bank_sharp_projective_threshold.md). Separate affine restrictions on the coefficients of a combination from the requirement that the *original named line* lift integrally.

## 1. Affine restrictions cost one projective point

Suppose combination rows must lie in a nonempty affine chart A=a+U over F_p, not through zero, and there are h active valuation tests of the form “the row is not in K_i,” with K_i linear. If A⊆K_i for any i, no number of rows inside A can recover that test. Otherwise **b rows always suffice if h < p+p²+⋯+p^b**. This threshold is sharp when dim U≥b. In particular one row is guaranteed for h<p; the unconstrained answer allows h=p as well.

Proof. Work in V=U+F_pa. A row bank spans some W⊂V not contained in U. Conversely a W not contained in U is spanned by its slice W∩A: choose a point of the slice and add each vector of a basis of W∩U. Thus apply the projective avoidance argument to the h proper spaces K_i∩V, *and add U as one more forbidden space*. For completeness, choose a hyperplane containing each forbidden proper space and use their normal points in V*. In any p-vector space of dimension at least two the mean fraction of points retained by a hyperplane is strictly less than 1/p. Successively choose hyperplanes within the previous one, keeping fewer points than that mean bound. For h+1 < 1+p+⋯+p^b this produces a codimension-at-most-b subspace of the dual missing all the normal points; if b reaches the ambient dimension use the zero space. Its annihilator is the desired W. To attain the threshold, take the hyperplanes whose normals are every projective point of a fixed (b+1)-space in V* except the normal for U. Any b-dimensional W intersects that space in its annihilator. If W is not contained in U the missing normal is not in its annihilator, so some actual test is missed. A chart through zero instead uses the unconstrained bound.

For actual multiplier marks, the [leading tests of the subfield chain](https://github.com/eliottcassidy2000/math/commit/c1417f66b79d9f22367f3690c30a1a9c1fbb6) number at most Ω(f), with multiplicities counted in f. The lower-bound chart is realized there exactly as in the free theorem: assign the projective test normals successively to digits whose generating subfield degrees grow by one prime factor at a time. In characteristic three, the normalized line (1,c) already has a single-row failure in degree **8**, with sequential leading forms c, c−1, c+1 at degrees 2, 4, 8. This is smaller than the free threshold degree 16. For f=60 and p=5 there are at most four tests, so any affine normalization not itself killing a test admits one row. This guarantee does not claim that preserving an actual named line can be written as such an affine normalization.

## 2. The named degree-60 mixed line has no private-axis lift mod 25

In the [mixed degree-4/5 grid](https://github.com/eliottcassidy2000/math/commit/c645f508109452a9b2566d49885693ab4eed436c) extended by the fixed degree-3 coordinate, take residue points (1,x+z,y+z) at phases 0,21,27, where x^4=2, y^5−y=1. The difference vectors are (0,x,1) and twice that in characteristic five. In the residue model one can compress to x+y+2z: it preserves the visible three-point line and has exact period 60. Indeed degree-4, degree-5, and degree-3 nonfixed contributions survive the three tests σ^30, σ^12, σ^20 respectively. The first two chord increments after projection are x+1 and 2(x+1).

Now lift X,Y,Z to their respective unramified degree-4, 5, and 3 Witt subrings, arbitrarily. Suppose the same three *marked vector points* remain affinely collinear mod 25, in their fixed frame. Since Z is fixed by both phase shifts, the proportionality constant ρ is the ratio of the two X-differences (hence in the degree-4 subring), and also of the two Y-differences (hence in the degree-5 subring). The first differences are units by their residues. The two subrings intersect in W₂(F₅), by the coordinatewise fixed-field criterion on Witt digits, so ρ is a base scalar congruent to 2.

On the degree-five subring the phases are 1 and 2. Set D=σY−Y. Collinearity forces σD=(ρ−1)D. Now D is a unit and its trace telescopes to zero. But if λ=ρ−1≡1 mod 5 then
`Tr(D)=D(1+λ+λ²+λ³+λ⁴) ≡ 5D mod 25`,
nonzero. The congruence follows by writing λ=1+5u and summing the linear terms. This contradiction does not require a chosen Teichmüller lift, a particular primitive polynomial lift, or an assumed ratio upstairs. It uses the private fixed fields and the one shared affine ratio. The same trace argument works for an odd p-axis with consecutive phases and a second coprime-degree coordinate imposing the same base-field ratio. For this named model the maximum common line precision is **exactly one Witt digit**.

A scalar projection erasing the private ports does not refute the obstruction: a scalar image can record a three-point picture without tracking its common proportions back in the two prescribed coordinates. The coherent marked line is a stronger requirement than preserving Frobenius stabilizers or choosing one valuation-preserving multiplier. This is an unramified local reconstruction test, not a claim about the pivot selected in Lean or gluing across primes.

## Replay

The executable replay checks 4,160 families of affine bad loci in the binary and ternary planes. Independently, in the unramified quotient (Z/25)[t]/(t⁵−t−1) it Hensel-lifts the Frobenius image t+1 and checks all 3,125 lifts of the degree-five residue generator against all 25 candidate base scalars (78,125 tests).

```js
{
const assert=require('node:assert/strict');
function verify(p){
 const P=Array.from({length:p*p},(_,i)=>[i%p,(i/p)|0]);
 const normals=[...Array.from({length:p},(_,j)=>[1,j]),[0,1]];
 const hyper=normals.flatMap(([a,b])=>Array.from({length:p},(_,c)=>P.reduce((s,[x,y],i)=>(a*x+b*y)%p===c?s|(1<<i):s,0)));
 let counts=0;
 for(let mask=0;mask<1<<hyper.length;mask++){
  const H=hyper.filter((_,i)=>mask>>i&1);let best=0;
  if(H.length){
   best=P.some((_,i)=>H.every(h=>!(h>>i&1)))?1:2;
   if(best===2&&!P.some((_,i)=>P.some((_,j)=>j>i&&H.every(h=>!((h>>i&1)&&(h>>j&1))))))best=3;
  }
  if(H.length<p)assert(best<=1);
  if(H.length<p+p*p)assert(best<=2);
  if(H.length===p+p*p)assert.equal(best,3);
  counts++;
 }
 return counts;
}
for(const p of [2,3]){
 const normals=Array.from({length:p},(_,j)=>[j,1]);
 assert(Array.from({length:p},(_,c)=>c).every(c=>normals.some(([u,v])=>(u+v*c)%p===0)));
}
console.log({families:verify(2)+verify(3)});
}
{
// Node.js replay in W_2(F_{5^5}) = (Z/25)[t]/(t^5-t-1).
const assert=require('node:assert/strict');
const md=(a,n)=>((a%n)+n)%n;
const Z=[0,0,0,0,0],one=[1,0,0,0,0],t=[0,1,0,0,0];
const add=(a,b)=>a.map((x,i)=>md(x+b[i],25)),sc=(a,k)=>a.map(x=>md(x*k,25));
function mul(a,b){
 const c=Array(9).fill(0);
 a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));
 for(let i=8;i>=5;i--){c[i-5]+=c[i];c[i-4]+=c[i];}
 return c.slice(0,5).map(x=>md(x,25));
}
const ev=(a,x)=>a.reduceRight((z,k)=>add(mul(z,x),sc(one,k)),Z);
const h=[-1,-1,0,0,0,1],r0=add(t,one),root=add(r0,ev(h,r0));
const sig=a=>ev(a,root), eq=(a,b)=>a.every((x,i)=>x===b[i]);
assert(eq(ev(h,root),Z));
let tested=0;
for(let u=0;u<5**5;u++){
 const y=add(t,Array.from({length:5},(_,i)=>5*(Math.floor(u/5**i)%5)));
 const d=add(sig(y),sc(y,-1)),d2=add(sig(sig(y)),sc(y,-1));
 assert(eq(d.map(x=>x%5),one));
 let tr=Z,a=d;for(let j=0;j<5;j++){tr=add(tr,a);a=sig(a);}
 assert(eq(tr,Z));
 for(let c=0;c<25;c++){assert(!eq(d2,sc(d,c)));tested++;}
}
console.log({tested});
}
```
