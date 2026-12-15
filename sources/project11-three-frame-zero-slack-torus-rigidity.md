# Genuine Witt shear forbids the zero-slack three-frame boundary

[Euclid's donor-weight audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c826de33225798d206ffc0f427aaefda46344864/sources/project11-m66244-auxiliary-donor-weight-three-frame-obstruction.md) shows loss when a top associated-graded construction first meets the Witt carry. Here is a depth-independent but narrowly scoped obstruction. It applies to the three raw-weight constraints from the [actual frame substitutions M34780](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M34780.lean#L14-L30) at a tight total weight, not to the full auxiliary with its released slack.

## Exactly tight raw weights

Let K have characteristic p and let x,y be length-r p-typical Witt variables, with a depth-i variable of raw weight p^i. Let P be weighted homogeneous of total weight A+B, with A>0 and B≥0. Suppose every term of P has x-weight at least A and y-weight at least B, and every term of P(x−y,y) has x-weight at least A. Then **P=0**, for every r≥1. Thus with the two equal frame cutoffs L>0, total raw weight 2L cannot work at any Witt depth.

Indeed P has bidegree exactly (A,B). Subtraction in x keeps the property that P(x−y,y) has y-weight at least B: substituting polynomials for the x variables cannot remove any of the y factors already present. Simultaneous Teichmüller scaling preserves total weight, so the transformed polynomial also has bidegree exactly (A,B).

Extend scalars to an algebraic closure. Scaling just the y variables by a scalar means Witt multiplication by the Teichmüller element [λ], i.e. multiplying depth-i coordinates by λ^(p^i). For λ≠0, compute P(x−[λ]y,[λ]y) in two ways: from the y-homogeneity of P it equals λ^B P(x−[λ]y,y); from the y-homogeneity of P(x−y,y) it equals λ^B P(x−y,y). Thus P(x−[λ]y,y) is constant in λ. At λ=0 it equals P(x,y); this is now a polynomial identity, not just an identity on the prime field.

Iterate this translation p^j times. The standard [characteristic-p identity p=VF](https://leanprover-community.github.io/mathlib4_docs/Mathlib/RingTheory/WittVector/MulP.html) gives p^j[λ]y with its first j coordinates zero and its depth-j coordinate (λ y₀)^(p^j). Consequently translation by its negative leaves x₀,…,x_(j−1) fixed and subtracts (λ y₀)^(p^j) from x_j. Start at j=r−1. Over the fraction field of the other variables, a nonconstant polynomial in x_j cannot be invariant under this shift with indeterminate λ: the highest power in λ has nonzero coefficient. Descend in j; the still higher coordinates are already absent, so the same argument applies at each step. Now P is independent of x, impossible at x-weight A>0 unless P=0.

## Associated graded contrast and limits

In the coordinatewise linear subtraction model the conclusion is false already at length two: x₀^p y₁−y₀^p x₁ has bidegree (p,p) and is invariant under x−y there. Repeating the linear shear p times gives the identity; repeating the genuine Witt shear p times moves the next digit. Thus the obstruction is to the actual shear, not to the dimension of a single raw-weight coordinate space.

In the released [M09223 row](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M09223.lean#L45-L46), the total Np^m and equal frame bound (D+i)p^m leave slack (N−2(D+i))p^m = 67t p^m. The zero-slack proof does **not** eliminate those actual auxiliary polynomials: as soon as slack is positive, the two y-weights are no longer forced to coincide and the scaling cancellation above cannot be used. A finite length-two rank scan on the separate family raw total 3L−p found zero kernel for p≤L<2p and nonzero kernel at L=2p for p=3,5,7,11,13,17,19,23,29,31. That wider vanishing is an observation, not a proof or an assertion about the released coefficient spaces.

Reproducible finite length-two check (exact arithmetic in the displayed prime fields; first subtraction carry is Σ_(k=1..p−1) x₀^(p−k)y₀^k/k):
```js
function dim(p,L,N,cap=Infinity){
 const mod=x=>(x%p+p)%p, iv=x=>{for(let k=1;k<p;k++)if(x*k%p===1)return k;throw Error("inv")};
 const add=(A,id,x)=>{const y=mod((A.get(id)||0)+x);if(y)A.set(id,y);else A.delete(id);};
 const key=(a,c,d)=>a+N*(c+N*d);
 const dec=z=>[z%N,Math.floor(z/N)%N,Math.floor(z/(N*N))];
 const mul=(A,B)=>{const C=new Map();for(const [i,x] of A)for(const [j,y] of B){const z=i+j;const [a,c,d]=dec(z);if(a+p*c<L)add(C,z,x*y);}return C};
 const xp=[new Map([[0,1]])], up=[new Map([[0,1]])];
 const x=new Map([[1,1],[0,p-1]]);
 const u=new Map([[key(0,1,0),1],[key(0,0,1),p-1]]);
 for(let k=1;k<p;k++)u.set(key(p-k,0,0),iv(k));
 for(let i=1;i<=N;i++)xp.push(mul(xp.at(-1),x));
 for(let i=1;i<=Math.floor(N/p);i++)up.push(mul(up.at(-1),u));
 let m=0;const piv=new Map;
 for(let c=0;p*c<=N;c++)for(let d=0;p*(c+d)<=N&&p*(c+d)<=cap;d++)for(let a=0;a+p*(c+d)<=N;a++){
  const b=N-p*(c+d)-a;
  if(a+p*c<L||b+p*d<L)continue;m++;
  const C=new Map;
  for(const [i,k] of mul(xp[a],up[c]))C.set(i+key(0,0,d),k);
  while(C.size){
   let i=Infinity;for(const j of C.keys())if(j<i)i=j;
   if(!piv.has(i)){const v=iv(C.get(i));for(const [j,k] of C)C.set(j,mod(v*k));piv.set(i,C);break;}
   const v=C.get(i);for(const [j,k] of piv.get(i))add(C,j,-v*k);
  }
 }
 return [m-piv.size,m,piv.size];
}
const results={};
for(const p of [3,5,7,11,13,17,19,23,29,31]){
 const r=[];for(let L=p;L<=2*p;L++){
  const N=3*L-p;
  let m=0;while(m<=N&&dim(p,L,N,m)[0]===0)m+=p;
  r.push([L,m<=N?m/p:null,dim(p,L,N)[0]]);
 }
 results[p]=r;
}
console.log(results);
```
