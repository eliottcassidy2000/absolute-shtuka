# The exact projective Jacobian budget for contracted divisors

**Sharp degree and multiplicity bound in the fixed characteristic-zero chart.** Let P be a primitive d-tuple of polynomials over Q of total degree at most L. Suppose the projective direction map [P] has generic rank at least r, where 2≤r<d. If a ground irreducible f is contracted to a rational projective point, let e_f be the largest depth to which P mod f^e has that constant direction (up to scalar). Then

```
sum_f (r e_f − 1) deg f  ≤  (r+1)(L−1).
```

This strengthens the [rank-two Jacobian divisor budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/55264f2d73c2bd135846d7dbb94e08c8ea814706/sources/project04-multivariable-signed-traces-jacobian-divisor-budget.md) in two ways: it uses the actual projective rank, and removes the highest homogeneous degree even when the source has more than r variables. Both improvements are sharp simultaneously whenever L is a positive multiple of r. At rank two the exact right side is 3L−3, attained at every even degree. This is a refinement of the divisor screen for selecting traces, not an assertion that every bad kernel of dimension greater than one comes from a point-contracted divisor.

## Proof of the higher-rank loss

At the generic point of f some coordinate of P is a unit because the tuple is primitive. Divide by that coordinate locally and write the resulting vector as a+f^e B with a constant rational vector and entries of B regular there. In the projective wedge Q ∧ D_1Q ∧ ... ∧ D_rQ, each derivative contributes f^(e−1)(e B D_i f+f D_i B). The first summands are all parallel to B. At most one can occur in a nonzero term, so each component is divisible by f^(r e−1). Scaling back to P changes the wedge by a local unit: terms differentiating the scalar wedge against P to zero. This applies to any chosen constant directions D_i and to all contracted f simultaneously.

Choose generic affine r-plane directions and a translate so that at least one restricted projective r-minor is nonzero and each contracted f retains its degree there. This is possible: a nonzero global projective differential minor first gives a rational point and r directions where the restricted rank is r. The relevant determinant condition is then a nonempty open condition on planes. The original rank-two screen already makes the set of f finite (or use any global nonzero r-minor and the same local argument). For each f, failure to preserve degree is a proper closed condition on the plane's directions, since the leading homogeneous polynomial of f does not vanish identically on a generic plane. Restrict the global product divisibility to the chosen plane, retaining total degree even if factors split or meet.

On the r-plane, only the leading homogeneous degree-L coordinate pieces can contribute to degree (r+1)L−r in the projective determinant. Euler's identity makes the leading first column a linear combination of the r derivative columns, so that degree vanishes. The remaining degree is at most (r+1)(L−1). This proves the bound. In particular, for contractions of depth at least h the number of distinct rational directions is at most floor((r+1)(L−1)/(r h−1)); several divisors may of course contract to the same direction.

## Simultaneous sharpness from a powered coordinate inversion

In r variables take the r+1 affine linear forms X_0=1−sum t_i and X_i=t_i for i≥1. Use

```
P_i = product_{j ≠ i} X_j^e.
```

This tuple is primitive, has degree L=r e, and has generic projective rank r because its coordinate ratios are powers of reversed ratios of the X_i. On each line or hyperplane X_i=0 only P_i survives generically, and the depth of contraction to the corresponding coordinate direction is e.

The affine projective determinant is (-1)^r e^r times product X_i^(r e−1). To check it, first treat all X_i as independent homogeneous coordinates. Their ordinary derivative matrix factors by the row monomials P_i, the column factors 1/X_j, and the matrix e times (all-ones minus identity). That matrix has determinant (-1)^r r e^(r+1). On the affine slice sum X_i=1, the Euler radial column divides by the homogeneous degree r e, giving the stated formula. Thus the r+1 named distinct contractions use the entire bound. For rank two and e=1 this is the quadratic Cremona map in an affine chart where all three exceptional lines remain visible.

This is local to the numerator chart of the [published Source 04 comparison](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html). Neither the coefficient-frame height nor global absolute gluing follows.

## Exact small replay

The following tests the explicit determinant identity at 960 finite instances of ranks, depths and points. The proof is the factorization above.

```js
const p=1009, md=x=>(x%p+p)%p;
function pow(x,n){let a=1;while(n){if(n&1)a=md(a*x);x=md(x*x);n>>=1;}return a;}
function det(A){A=A.map(r=>r.slice());let z=1;for(let j=0;j<A.length;j++){let k=j;while(k<A.length&&!A[k][j])k++;if(k===A.length)return 0;if(k!==j){[A[j],A[k]]=[A[k],A[j]];z=md(-z);}const v=A[j][j];z=md(z*v);for(let i=j+1;i<A.length;i++){const w=md(A[i][j]*pow(v,p-2));for(let h=j;h<A.length;h++)A[i][h]=md(A[i][h]-w*A[j][h]);}}return z;}
let cases=0;
for(let r=2;r<=7;r++)for(let e=1;e<=8;e++)for(let t=1;t<=20;t++){
const x=Array.from({length:r},(_,i)=>t+i+1),u=[md(1-x.reduce((a,b)=>a+b,0)),...x];
const A=u.map((_,i)=>{
 const P=u.reduce((a,z,j)=>j===i?a:md(a*pow(z,e)),1);
 const G=u.map((z,j)=>j===i?0:md(e*P*pow(z,p-2)));
 return [P,...x.map((_,j)=>md(G[j+1]-G[0]))];
});
const target=u.reduce((a,z)=>md(a*pow(z,r*e-1)),pow(e,r));
if(det(A)!==md((r%2?-1:1)*target))throw Error([r,e,t,det(A),target]);cases++;
}
console.log(cases);
```
