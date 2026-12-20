# Full pinned translations cost one extra degree in the tame F₃₂ point model

The [degree-31 nonadditive construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d06021c69925756c9201ab33b00788daa9d865ff/research/euler-project11-tame-f32-degree31-witness.md) lowers the unrestricted invariant cutoff below separate traces. Here the exact strict cutoff is **33** if a further, natural symmetry is imposed: the two unit translations in the source must translate the two pinned binary output coordinates in the same way. Thus all solutions of degree ≤31 break at least one of those two marked translations, not just the affine-form dependence ruled out by [the axis obstruction](https://github.com/eliottcassidy2000/math/blob/a153e74eb349fa0b1d04513bb1c0174492823ee5/research/project11-tame-point-retraction-mixing-is-necessary.md). This does not decide the remaining unrestricted degree-30 question.

## Source boundary

In the [original Project 11 declarations, M36453 lines 62–89](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89), `v159054` substitutes a named Witt translation and `w664217` casts its integer parameter. [M44118 lines 242–274](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L274) verifies its evaluation, composition, and dependence only on the read truncation. At depth one in characteristic two those unit translations are precisely X↦X+1 and Y↦Y+1. The new test compares this source-named action with a finite geometric point retraction; it does not claim the source asserts such a point retraction. The [external reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) had no changed declarations on this check.

## Exact finite certificate

Let A=Tr(X) and B=Tr(Y). They have the required equivariance, since Tr(1)=1. Therefore a pinned point retraction F,G satisfies both equivariances and simultaneous squaring invariance exactly when

    F=A+u,  G=B+v,

where u,v are binary constants on each orbit of the two translations and simultaneous squaring, and vanish on the orbit of (0,0). There are 52 orbits: the pin orbit of size four, and 51 of size twenty. Indeed the quotient by the translations has 256 points, the induced order-five action is nontrivial, and a fixed quotient orbit of size four in the original grid must be pointwise fixed by squaring (a permutation of four points cannot have order five). Only the pin orbit qualifies.

Full output indicators span the functions 1,F,G,FG. To impose weighted degree at most D (unit weights), require each reduced coefficient with i+j>D to vanish in the last three functions. Linearize by introducing w_o for the product u_o v_o on each orbit. For FG the expansion is AB + B u + A v + w, and all its forbidden coefficients are thus exact binary linear equations in the 156 variables. The coefficient of X^i in the one-point indicator at a is a^(31−i) for i>0, and 1[a=0] for i=0, since all binomial coefficients of row 31 are odd. Thus each equation is computed exactly over F₃₂ and expanded into five binary equations. Constrain u,v,w to vanish at the pin orbit.

Eliminate with w variables last, using the highest indexed pivot. All surviving freedoms in the first 104 coordinates are enumerated, and for each pair fill w_o=u_o v_o and verify the remaining pivots. At D=30 the linear rank is 124 with 262,144 pairs tested, none surviving. At D=31 the rank is 118 with 16,777,216 pairs tested, none surviving. Conversely F=A and G=B have degree 16 individually and degree 32 jointly, proving sharpness. The excluded cases include nonlinear point maps satisfying the specified symmetry.

```js
function census(limit){
 const q=32,N=q*q, mul=(a,b)=>{let s=0;for(;b;b>>=1){if(b&1)s^=a;a<<=1;if(a&32)a^=37;}return s;};
 const pw=Array.from({length:q},(_,a)=>{const p=[1];for(let i=1;i<q;i++)p.push(mul(p.at(-1),a));return p;});
 const sq=a=>mul(a,a), tr=a=>{let v=a;for(let k=1;k<5;k++){a=sq(a);v^=a;}return v;};
 const pt=(x,y)=>(x<<5)|y,X=i=>i>>5,Y=i=>i&31;
 const todo=new Set(Array.from({length:N},(_,i)=>i)),O=[];
 while(todo.size){const i=todo.values().next().value,o=[i];todo.delete(i);for(const j of o){const x=X(j),y=Y(j);for(const k of [pt(x^1,y),pt(x,y^1),pt(sq(x),sq(y))])if(todo.delete(k))o.push(k);}O.push(o);}
 const A=O.length,n=3*A,mask=(1n<<BigInt(A))-1n,variables=(1n<<BigInt(n))-1n;
 const rows=[], cc=(a,i)=>i?pw[a][31-i]:+(a===0);
 const S=O.map(o=>[o,o.filter(i=>tr(X(i))),o.filter(i=>tr(Y(i)))]);
 const basePoints=Array.from({length:N},(_,i)=>i).filter(i=>tr(X(i))&&tr(Y(i)));
 const read=(a,i,j)=>{let s=0;for(const k of a)s^=mul(cc(X(k),i),cc(Y(k),j));return s;};
 function add(C,right,offsets){for(let bit=0;bit<5;bit++){let z=BigInt((right>>bit)&1)<<BigInt(n);for(let c=0;c<C.length;c++)for(let i=0;i<A;i++)if((C[c][i]>>bit)&1)z|=1n<<BigInt(offsets[c]+i);if(z)rows.push(z);}}
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)if(i+j>limit){
  const c=S.map(o=>o.map(t=>read(t,i,j))), v=[0,1,2].map(k=>c.map(x=>x[k]));
  add([v[0]],0,[0]);add([v[0]],0,[A]);add([v[2],v[1],v[0]],read(basePoints,i,j),[0,A,2*A]);
 }
 rows.push(1n,1n<<BigInt(A),1n<<BigInt(2*A));
 const B=Array(n).fill(0n);let rank=0;for(let z of rows){for(let i=n-1;i>=0;i--)if((z>>BigInt(i))&1n){if(B[i])z^=B[i];else{B[i]=z;rank++;z=0n;break;}}if(z)throw Error("inconsistent linear relaxation");}
 const free=Array.from({length:2*A},(_,i)=>i).filter(i=>!B[i]),F=free.filter(i=>i<A),G=free.filter(i=>i>=A);
 function odd(x){let b=0;while(x){x&=x-1n;b^=1;}return b;}
 function affine(u,v){let z=0n;for(let i=0;i<2*A;i++){const bit=B[i]?(odd(B[i]&z)^Number((B[i]>>BigInt(n))&1n)):(((i<A?u:v)>>(i<A?F.indexOf(i):G.indexOf(i)))&1);if(bit)z|=1n<<BigInt(i);}return z;}
 const origin=affine(0,0),U=Array.from({length:1<<F.length},(_,i)=>affine(i,0)^origin),V=Array.from({length:1<<G.length},(_,i)=>affine(0,i)^origin);
 const tests=B.slice(2*A).filter(Boolean).map(b=>[b&variables,Number((b>>BigInt(n))&1n)]);
 let count=0;for(const u of U)for(const v of V){let h=origin^u^v;h|=(((h&mask)&(h>>BigInt(A)))<<BigInt(2*A));if(tests.every(([x,b])=>odd(x&h)===b))count++;}
 return {limit,orbits:A,rank,free:[F.length,G.length],tested:U.length*V.length,count};
}
const a=census(30), b=census(31);
if(a.orbits!==52||b.rank!==118||a.rank!==124||a.tested!==262144||b.tested!==16777216||a.count||b.count)throw Error("certificate");
console.log(a,b);
```


## Equivalent Artin–Schreier quotient on 16 by 16 points

Put S=X²+X and T=Y²+Y. Modding out by the marked translations makes (S,T) range over the trace-zero field hyperplane squared. Equivariance is equivalently F=X+f(S,T) and G=Y+g(S,T). Here f,g are reduced to degree at most 15 in each variable, and they satisfy f²+f=S and g²+g=T as functions on that grid, with f(0,0)=g(0,0)=0 and the simultaneous Frobenius rule with output squared. Conversely these relations characterize the binary-valued pinned maps with the two symmetries.

The polynomial function space on F₃₂² has the filtered triangular basis X^ε Y^η S^i T^j with ε,η in {0,1} and i,j in {0,...,15}. Its distinct leading monomials X^(2i+ε)Y^(2j+η) give the exact total degree even when the field functions have been reduced. Hence FG has degree ≤31 precisely when f,g and their **grid-reduced** product fg all have total degree at most 15. At degree 30 one needs f and g of degree at most 14 and fg of degree at most 15. This gives the same problem on the smaller grid with a named Artin–Schreier constraint, rather than an unmarked incidence array.

This is a finite point-filter obstruction, not a proof about integral descent, nor an exclusion of all degree-30 maps.
