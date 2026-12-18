# The 34 prime-field forms of optimal graded 5-to-25 corner quotients

At the first Witt step in characteristic five, an optimal graded quotient retaining x^20 y^20 has dimension 432. Of the [120 geometric graded types](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f2d449735be8a3c0fb7a8d65d8dd465d578dc50/sources/witt-optimal-graded-corner-projective-subline-census.md), exactly **20** have any F₅ form, and they have **34** distinct F₅ forms in total. Twelve geometric types have one form, five have two, and one each has three, four, and five. The factor degrees of the marked binary octic are:

| Degrees | Number of F₅ classes |
|---|---:|
| 8 | 2 |
| 2+6 | 1 |
| 4+4 | 7 |
| 2+2+2+2 | 4 |
| 1+1+2+2+2 | 14 |
| 1+1+1+1+2+2 | 6 |

In particular two optimal prime-field quotients have an irreducible octic: the projective F₂₅-subline used for classification does not imply the original roots are defined over F₂₅.

## Why enumeration over F₂₅ contains all rational forms

Write F for fifth-power Frobenius. For each geometric class choose a normalized eight-point subset S in P¹(F₂₅). Let A range over projective transformations sending F(S) to S. These are all defined over F₂₅ because three points determine the map. If there are none, the geometric class cannot descend to F₅.

Each A determines the permutation σ=A F on S. By [Lang's theorem for the connected group PGL₂](https://wstein.org/papers/bib/Lang-Algebraic_Groups_Over_Finite_Fields.pdf), choose T over the algebraic closure with T⁻¹ F(T)=A, using entrywise Frobenius on matrices. Then T(S) is Frobenius-stable and defines a projective binary form over F₅. It still has nonzero marked coefficient, and its quotient is sharp by base change. Conversely every rational form of the geometric class arises this way: move S to its root set and pull back Frobenius.

Two A's give projectively isomorphic F₅ root sets exactly when their σ's are conjugate by Aut(S). For T_i attached to A_i and B∈Aut(S), the map T₂ B T₁⁻¹ is defined over F₅ precisely when A₂ F(B)=B A₁. This is precisely σ₂ B=B σ₁ on S, since equality on three points implies equality of the transformations. Graded quotient isomorphism is equivalent to these root-set isomorphisms by uniqueness of the homogeneous dual. Cycle lengths of σ are the irreducible factor degrees, including the rational point at infinity.

This is a separable finite-field twist count. As with the archive's [local Fermat twists](https://github.com/eliottcassidy2000/math/commit/9e936a6c538c7b27956e11fa94a779f0fc0911f4), equality after changing a field need not retain the arithmetic form. No statement about filtered refinements or the Lean witness is made.

## Exact replay

The first pass normalizes triples, computes the middle coefficient in F₂₅=F₅[i], i²=2, and stores a canonical orbit key. The second pass enumerates the bijections induced by projective transport from S or F(S) to S. There are at most 336 triple tests per transport list; all operations are finite-field arithmetic or integer set operations.

```js
const result=(()=>{

const add=(x,y)=>((x%5+y%5)%5)+5*((x/5|0)+(y/5|0))%25;
const neg=x=>((5-x%5)%5)+5*((5-(x/5|0))%5);
const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>{let a=x%5,b=x/5|0,c=y%5,d=y/5|0;return (a*c+2*b*d)%5+5*((a*d+b*c)%5);};
const inv=Array.from({length:25},(_,x)=>Array.from({length:25},(_,y)=>y).find(y=>mul(x,y)===1));
const det=(x,y)=>x===25?1:y===25?4:sub(x,y);
const key=S=>S.reduce((v,z)=>v+2**z,0);
function normalize(x,a,b,c){
 return x===a?25:x===b?0:x===c?1:mul(mul(det(x,b),det(c,a)),inv[mul(det(x,a),det(c,b))]);
}
function middle(S){
 let f=[1];for(let z of S)if(z!==25){let g=Array(f.length+1).fill(0);
 for(let i=0;i<f.length;i++){g[i]=sub(g[i],mul(z,f[i]));g[i+1]=add(g[i+1],f[i]);}f=g;}
 return f[4];
}
const P=[25,0,1,2,3,4], G=[];
for(const a of P)for(const b of P)if(a!==b)for(const c of P)if(a!==c&&b!==c)
 G.push(Array.from({length:26},(_,x)=>normalize(x,a,b,c)));
const F=Array.from({length:26},(_,x)=>x===25?25:sub(add(x%5,0),5*(x/5|0)));
const fStable=new Set(),gStable=new Map(),nGeoms=new Map();let kept=0;
for(let a=2;a<25;a++)for(let b=a+1;b<25;b++)for(let c=b+1;c<25;c++)
for(let d=c+1;d<25;d++)for(let e=d+1;e<25;e++){
 const S=[25,0,1,a,b,c,d,e]; if(!middle(S))continue;kept++;
 const k=key(S);if(!gStable.has(k)){
  const orbit=new Set();
  for(let x of S)for(let y of S)if(x!==y)for(let z of S)if(x!==z&&y!==z)
   orbit.add(key(S.map(w=>normalize(w,x,y,z))));
  const geo=Math.min(...orbit); for(const j of orbit)gStable.set(j,geo);
 }
 // Not used for rational-forms census; identifies which geometric orbits are Frobenius invariant.
 if(key(S.map(x=>F[x]))===k)fStable.add(k);
}

let stable=0,nforms=0, types={},factorTypes={};
for(const [k,v] of gStable)if(k===v){
 const S=Array.from({length:26},(_,i)=>i).filter(i=>k&(2**i));
 if(gStable.get(key(S.map(x=>F[x])))!==v)continue;
 stable++;
 const maps=T=>{
   const result=[];
   for(let a of S)for(let b of S)if(a!==b)for(let c of S)if(c!==a&&c!==b){
    const D=S.map(x=>normalize(x,a,b,c));
    const P=T.map(x=>D.indexOf(normalize(x,T[0],T[1],T[2])));
    if(P.every(z=>z>=0))result.push(P);
   }
   return result;
 };
 const aut=maps(S),twists=maps(S.map(x=>F[x]));
 if(aut.length!==twists.length)throw Error('torsor');
 const used=new Set(); let count=0;
 for(const sigma of twists){
   if(used.has(sigma.join('')))continue;
   count++;nforms++;
   for(const tau of aut)used.add(tau.map((_,i)=>tau[sigma[tau.indexOf(i)]]).join(''));
   let mask=0,cycle=[];
   for(let i=0;i<8;i++)if(!(mask>>i&1)){
     let j=i,l=0;do {mask|=1<<j;l++;j=sigma[j];}while(j!==i);
     cycle.push(l);
   }
   cycle.sort((a,b)=>a-b);
   const name=cycle.join('+');factorTypes[name]=(factorTypes[name]??0)+1;
 }
 types[count]=(types[count]??0)+1;
}
return {stable,nforms,types,factorTypes};
})();
if(JSON.stringify(result)!=="{\"stable\":20,\"nforms\":34,\"types\":{\"1\":12,\"2\":5,\"3\":1,\"4\":1,\"5\":1},\"factorTypes\":{\"8\":2,\"1+1+2+2+2\":14,\"1+1+1+1+2+2\":6,\"4+4\":7,\"2+2+2+2\":4,\"2+6\":1}}")throw Error("rational forms mismatch");
```
