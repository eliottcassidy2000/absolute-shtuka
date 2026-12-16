# Why degree eleven fails: a Frobenius tangent and its dual

Over F₃, a primitive polynomial triple needs degree **12** to have a finite closed preimage of every direction in PG(2,3). This is the denominator-one threshold at which every two-row bank may give a false common divisor. [Heraclitus's degree-12 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0154324373aed36f4519ef0d3f2fbcf45dffb4af/sources/heraclitus_project04_ternary_three_trace_degree12_witness.md) supplies the upper bound. The proof below is independent of [Emmy's CRT sector exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed5622f11939757b91cedf956e61d38bfb7be097/sources/project04-ternary-three-trace-excludes-degree-11.md). It compresses the lower bound to a search over 1,210 subspaces, with no assignments of irreducibles to directions. This is a coefficient-chart theorem, not a global descent claim.

## 1. The Frobenius determinant must vanish identically

Write V=(F₀,F₁,F₂), and V^[3] for entrywise cubing. Since the tuple is primitive, it does not vanish at any finite geometric parameter. Distinct target directions need distinct preimage factors. The smallest total degree of thirteen distinct monic irreducibles over F₃ is 3·1+3·2+7·3=30. Write S for the product of one chosen factor per direction; deg S≥30.

Consider D=det(V,V^[3],V'), the first Frobenius determinant (cf. [Stöhr–Voloch](https://doi.org/10.1112/plms/s3-52.1.1)). At a geometric root of S, choose nonvanishing target coordinate, divide it out, and change target basis over F₃ to put the direction at (1:0:0). In the local parameter x=T−α the remaining coordinates u,v have zero constant term. The determinant up to a unit is (u³−u)v'−(v³−v)u'. The linear term vanishes because u v' and v u' have the same linear term, so the order is at least two. Each factor is separable and S² divides D. But if deg V≤11, then deg D≤5·11−1=54<60, unless D is zero.

## 2. The dual is a polynomial triple of degree at most four

Set U=V×V^[3]. It is nonzero: otherwise the projective direction is constant over F₃. Since D=0, U annihilates V'. Differentiation of U·V=U·V^[3]=0 now shows that U' annihilates V and V^[3], so U' is proportional to U. Each projective ratio of U therefore has zero derivative and lies in F₃(T³). Strip the gcd from U. Its primitive representative is the cube of a primitive polynomial triple W, up to a unit: choose a primitive polynomial representative of the cube roots of the projective ratios, and use uniqueness of the primitive representative. Each factor of S divides every entry of U, hence
[
3deg Wle 4deg V-deg Sle 44-30=14.
]
In particular deg W≤4. The equations U·V=U·V^[3]=0 become W^[3]·V=W·V=0. The vectors W and W^[3] are independent over F₃(T): otherwise W has constant projective direction over F₃ and V lies in one fixed F₃-line. Thus V is the primitive representative of W×W^[3]. Moreover, the three polynomials in W are linearly independent over F₃. A constant dependence would annihilate both W and W^[3], forcing V to be constant.

This reduction works verbatim over F_p for prime p: in degree L, a selected preimage polynomial S with 2 deg S>(p+2)L−1 forces the dual description with deg W≤floor(((p+1)L−deg S)/p). For nonprime q, ordinary differentiation only forces pth powers, so the same qth-root step is not licensed.

## 3. Exact, basis-free replay

An invertible change of basis of W over F₃ changes its cross product by an invertible constant transformation. Thus the count of named directions and the degree are constant on each 3-dimensional subspace of F₃[T]≤4. Enumerate its unique reduced row echelon basis. For a direction v normalized by v_j=1, a finite closed preimage exists exactly when gcd(F_k−v_kF_j : k≠j) has positive degree; no factorization required. Nonvanishing of the residue follows from primitivity. The maxima for dual degrees 2,3,4 are respectively 6,10,12 named directions. The resulting 1,210 subspaces (1+39+1,170) rule out degree eleven.

```js
const mod=x=>(x%3+3)%3;
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
function rem(a,b,quot=false){
 const R=a.slice(),Q=Array(Math.max(0,a.length-b.length+1)).fill(0);
 for(let j=a.length-b.length;j>=0;j--){
  const c=mod(R[j+b.length-1]*b.at(-1));Q[j]=c;
  if(c)for(let k=0;k<b.length;k++)R[j+k]=mod(R[j+k]-c*b[k]);
 }
 return trim(quot?Q:R);
}
function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a;}
const gcd3=A=>gcd(gcd(A[0],A[1]),A[2]);
function cross(a,b){
 const D=Array(Math.max(a.length+3*b.length,b.length+3*a.length,4)-3).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){D[i+3*j]+=a[i]*b[j];D[j+3*i]-=b[j]*a[i];}
 return trim(D.map(mod));
}
const frob=A=>[cross(A[1],A[2]),cross(A[2],A[0]),cross(A[0],A[1])];
const dirs=Array.from({length:26},(_,i)=>i+1).map(n=>[n%3,Math.floor(n/3)%3,Math.floor(n/9)]).filter(a=>a.find(Boolean)===1);
const sub=(a,b,c)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]??0)-c*(b[i]??0))));
const stats={};
for(let e=2;e<=4;e++){
 let n=0,low=0,best=0,bestG=0,hit13=0,census={};
 for(let i=0;i<=e;i++)for(let j=i+1;j<=e;j++)for(let k=j+1;k<=e;k++){
  const A=Array.from({length:3},()=>Array(e+1).fill(0)),pivots=[i,j,k],free=[];
  for(let r=0;r<3;r++){A[r][pivots[r]]=1;for(let c=pivots[r]+1;c<=e;c++)if(!pivots.includes(c))free.push([r,c]);}
  function visit(z){
   if(z<free.length){const [r,c]=free[z];for(let u=0;u<3;u++){A[r][c]=u;visit(z+1);}return;}
   if(A.every(row=>!row[e]))return;
   n++;
   const C=frob(A),g=gcd3(C),D=C.map(a=>rem(a,g,true)), d=Math.max(...D.map(a=>a.length))-1;
   if(d>11)return;
   low++; census[d]=(census[d]??0)+1;
   const G=gcd3(frob(D)); bestG=Math.max(bestG,G.length-1);
   let hits=0;
   for(const v of dirs){
    const j=v.indexOf(1),ks=[0,1,2].filter(k=>j!==k);
    if(gcd(...ks.map(k=>sub(D[k],D[j],v[k]))).length>1)hits++;
   }
   best=Math.max(best,hits);if(hits===13)hit13++;
  }
  visit(0);
 }
 stats[e]={n,low,best,bestG,hit13,census};
}
console.log(JSON.stringify(stats));
```

The same archive distinction as the [Smith-profile ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md) is important: order along a named place is stronger than aggregate degree. Here the extra order comes from comparing the point, its transported Frobenius image, and its tangent *together*. Their determinant forces the small dual rather than treating the thirteen locations as independent choices.
