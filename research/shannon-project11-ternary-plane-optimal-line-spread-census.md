# Exact census of ternary plane line-spread retractions

For the [scalar line-spread dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/212e7b666e18d5677a7f48309c33d8c650eb30ab/research/euclid-project11-optimal-scalar-fibers-line-spreads.md), take a marked two-dimensional F₃-plane in the scalar source F₂₇. Use any fixed nonzero transverse vector so each line through a marked point has a unique normalized transverse component. There are exactly 2241 named optimal line-spread retractions, of which only 9 are additive. A full directional census is:

| Direction field g | Different directions | Retractions |
|---|---:|---:|
| affine | 1 | 9 |
| nonlinear | 2 | 216 |
| affine | 3 | 72 |
| nonlinear | 6 | 1296 |
| affine | 9 | 162 |
| nonlinear | 9 | 486 |

Here affine describes the direction function g on the plane, not the retraction itself. A retraction fixing the plane is additive precisely when its fibers are parallel (the 9 constant g). No nonlinear field or clock structure is being asserted: the target is a marked F₃-linear plane, not a subfield of the scalar source.

## Independent affine count and finite replay

The two requirements are that π(x)=x+g(x) and 2x−π(x)=x−g(x) both permute the nine plane points. For affine g(x)=Ax+c they say A has neither 1 nor −1 as an eigenvalue. In dimension two there are 9 nilpotent matrices (one zero of rank zero and eight nonzero of rank one) and 18 matrices of irreducible characteristic polynomial (three monic irreducible quadratics, each with conjugacy class of size 48/8). Each has nine shifts c, giving 243 even before enumeration.

The following traverses permutations of the first read while simultaneously rejecting reuse in the second, so each admissible named g is counted exactly once. Image cardinality equals the number of normalized transverse directions present.

```javascript
const add=(x,y)=>(x%3+y%3)%3+3*((Math.floor(x/3)+Math.floor(y/3))%3);
const neg=x=>(3-x%3)%3+3*((3-Math.floor(x/3))%3);
const sub=(x,y)=>add(x,neg(y));
const A=Array(9).fill(0), hist={};
function walk(i,H,J) {
 if(i===9) {
  const g=A.map((x,i)=>sub(x,i));
  const c=A[0],a=sub(A[1],c),b=sub(A[3],c);
  const affine=A.every((v,i)=>v===add(c,add([0,a,add(a,a)][i%3],
                                             [0,b,add(b,b)][Math.floor(i/3)])));
  const key=(affine?"affine":"nonlinear")+" "+new Set(g).size;
  hist[key]=(hist[key]||0)+1; return;
 }
 for(let v=0;v<9;v++) if(!(H>>v&1)) {
  const w=sub(add(i,i),v);
  if(!(J>>w&1)) { A[i]=v; walk(i+1,H|(1<<v),J|(1<<w)); }
 }
}
walk(0,0,0);
```

The 486 nonlinear all-direction examples show that nonlinear optimality is not confined to shears on parallel rows. This census is a finite scalar point result, not a higher-depth or integral-descent statement.
