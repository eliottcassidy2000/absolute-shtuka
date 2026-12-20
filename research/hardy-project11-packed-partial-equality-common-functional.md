# Equality at the packed point cutoff forces one common field coordinate

This is a rigidity refinement of the [partial packed point staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b694db193b148f31f70c85ce572f14b04207cfb/research/hardy-project11-packed-point-partial-cutoff-and-hyperplane-barrier.md), motivated by [the exact wild-factor transfer for partial probes](https://github.com/eliottcassidy2000/abstract-structures/blob/2e92b4b26a253c96f144a23aaa127d8d3a66939d/abstract-concepts/witt-wild-transfer-for-partial-reads.md). All coordinates here are depth one and have unit weights.

Use a retraction F_Q^m→F_q^m, Q=q^e. Let 2≤a≤min(e,m). Suppose pullback of every target polynomial of degree ≤a(q−1) has reduced source degree ≤L=Q−Q/q^a. Then **the whole retraction factors through one F_Q-linear functional**, even if the retraction itself is nonlinear. In particular equality is impossible for m>e, not only at a=e. Under a Frobenius clock with fixed field F_K containing F_q, the functional can be normalized to have coefficients in F_K. So equality is impossible for m>[F_K:F_q], including full relative Frobenius whenever m≥2.

## Why all partial reads force the same scalar

Project to any named a output coordinates. Each of the q^a fiber indicators costs a(q−1) on the target. The polynomial zero bound shows each nonempty fiber has at least (Q−L)Q^(m−1)=Q^m/q^a points; surjectivity and their total force equality for every fiber. By the [minimum-weight support theorem, Leducq's Theorem 1](https://arxiv.org/pdf/1001.2554#page=2), each is a union of Q/q^a parallel affine hyperplanes (in that theorem take polynomial degree L with t=0 unless L=Q−1, in which case t=1,s=0 gives a single hyperplane). Hyperplanes from different fibers cannot have independent normals because they would intersect. Thus each a-projection depends on one linear functional. Two a-projections sharing an output coordinate must have proportional functionals: otherwise the two values vary independently, and their shared output would be constant. The graph of a-subsets joined by one replacement is connected with nonempty intersections on edges, since a≥2. All projections therefore share a direction, and together they recover all outputs.

If the map is invariant under coordinatewise Frobenius σ, each fiber is invariant. Its direction is unique: a nonempty proper union of hyperplanes cannot be a union in two independent directions, again by independence of the two values. Therefore σ fixes the common projective normal. Normalize one coefficient to 1; every ratio is now fixed by σ and lies in F_K. On F_q^m the functional takes values only in F_K, and it must separate the q^m marked target points. This gives the stated obstruction. In the tame case, if m≤[F_K:F_q], this geometric condition is also sufficient to attain the earlier one-pack bound at these partial degrees: normalized trace from F_Q to F_K is invariant, fixes F_K and scales the reduced polynomial degree by Q/K. Compose with the sharp one-pack retraction over F_K, which has degree K−K/q^a. This sufficiency does not apply when the clock order is divisible by the characteristic.

## An exact one-variable test on the individual fibers

For the full register inside one pack (a=m), the retraction is now a partition of one field coordinate into q^m equal fibers of size h=Q/q^m, pinned by the marked target. A fiber S of size h has an indicator of reduced degree ≤Q−h **if and only if**

    P_S'(z) is a nonzero constant,  where P_S(X)=∏_(u in S)(X−u).

Indeed the indicator, if it has that degree, is a constant multiple of the complement polynomial P_comp=(X^Q−X)/P_S, since its Q−h roots outside S are distinct. On S, differentiate P_S P_comp=X^Q−X to get P_S'(z)P_comp(z)=−1. Consequently the complement polynomial is constant and nonzero on S exactly when P_S' is. Its derivative has degree <h, so constant on S is equivalent to polynomially constant. This gives a necessary and sufficient test on pinned scalar partitions for full-register equality. For a partial a-projection the same test is necessary on each of its scalar fibers; it does not by itself certify all mixed monomials for q>2.

Nonlinear minimizers really occur. For a fixed binary two-lane pack in F8, h=2, so every pair qualifies. Pinning the four marked target values leaves 4! assignments of the four unmarked points, one to each target label. Exactly four of the 24 assignments are additive (the image of the third basis direction is free among four choices). In contrast, in the one-lane F9→F3 example, h=3 and the derivative test forces each fiber to be an affine F3-line. A partition into three lines is parallel and the pinning leaves three choices, all additive.

## Finite replay

Check the criterion against actual interpolation coefficients for every pinned scalar map in the cited examples, plus the F16→F2 control.

```js
function enumerate(p,e,q,m,red){
 const Q=p**e,Y=q**m,k=Q/Y,L=Q-k;
 const digits=n=>Array.from({length:e},(_,j)=>Math.floor(n/p**j)%p),num=a=>a.reduce((s,v,j)=>s+v*p**j,0),mod=x=>(x%p+p)%p;
 const add=(a,b)=>num(digits(a).map((x,i)=>mod(x+digits(b)[i]))),neg=a=>num(digits(a).map(x=>mod(-x)));
 const mul=(a,b)=>{const u=digits(a),v=digits(b),w=Array(e*2-1).fill(0);for(let i=0;i<e;i++)for(let j=0;j<e;j++)w[i+j]+=u[i]*v[j];for(let i=2*e-2;i>=e;i--)for(let j=0;j<e;j++)w[i-e+j]+=w[i]*red[j];return num(w.slice(0,e).map(mod));};
 const power=(a,k)=>{let v=1;while(k--)v=mul(v,a);return v;};
 const coef=Array.from({length:Q},(_,x)=>Array.from({length:Q},(_,i)=>i?power(x,Q-1-i):+(x===0)));
 let maps=0,ok=0,linear=0;
 for(let w=0;w<Y**(Q-Y);w++){
  let t=w;const f=Array.from({length:Q},(_,i)=>{if(i<Y)return i;const y=t%Y;t=Math.floor(t/Y);return y;});
  let low=true, criterion=true;
  for(let y=0;y<Y;y++){
   const S=Array.from({length:Q},(_,i)=>i).filter(i=>f[i]===y);
   for(let j=L+1;j<Q;j++)if(S.reduce((v,a)=>add(v,coef[a][j]),0))low=false;
   if(S.length!==k){criterion=false;continue;}
   const vals=S.map(a=>S.reduce((v,b)=>b===a?v:mul(v,add(a,neg(b))),1));
   if(vals.some(v=>v!==vals[0]))criterion=false;
  }
  if(criterion!==low)throw Error("derivative equivalence");
  maps++;if(!low)continue;ok++;
  const ya=(a,b)=>{let s=0;for(let j=0;j<m;j++)s+=mod(Math.floor(a/p**j)%p+Math.floor(b/p**j)%p)*p**j;return s;};
  if(f.every((x,i)=>f.every((y,j)=>f[add(i,j)]===ya(x,y))))linear++;
 }
 return [maps,ok,linear];
}
for(const [args,want] of [
 [[2,3,2,2,[1,1,0]],[256,24,4]],
 [[3,2,3,1,[2,0]],[729,3,3]],
 [[2,4,2,1,[1,1,0,0]],[16384,8,8]]
])if(enumerate(...args).join()!=want.join())throw Error("classification");
```

This is rigidity of the finite equality case, not an integral comparison or a formula for the first attainable degree once equality fails.
