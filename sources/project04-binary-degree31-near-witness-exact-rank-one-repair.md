# The degree-31 binary near-witness needs degree 50 for a rank-one repair

The [degree-31 near-witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e777c73aaf8b9a5a0ef8660b2ebfd598b6791528/sources/heraclitus_project04_binary_four_trace_degree31_fourteen_directions.md) hits 14 of the 15 required directions. Consider repairing it by adding an arbitrary polynomial (g(T)) along a single constant binary direction u, i.e. P↦P+ug, followed by stripping common content. The **minimum degree of a successful rank-one repair is 50**. Only u=4 or u=9 admits any such repair; the minima in those directions are 51 and 50. In particular these cannot compete with the independent [degree-37 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bf26e9bcae557aff6a813928d7b1065e8bedd493/sources/project04-binary-four-trace-numerator-degree-37-witness.md). This is a barrier for repairing one given tuple, not a new universal lower bound.

## Quotient obstruction and exact optimization

Let P be the published tuple and v₀=13 its missing direction. The projection modulo u is unchanged by a rank-one correction. If u=v₀ its projected coordinates have gcd 1 (the original missing-direction certificate), so a repair cannot hit u. Otherwise their gcd is the original irreducible fᵤ. Any nontrivial content of P+ug divides fᵤ and equals it up to normalization. Dividing it out makes the projected coordinates primitive, hence then makes u impossible. Therefore every successful rank-one correction is already primitive and must retain the direction at fᵤ.

Every other direction comes in a pair {v,v⊕u} projecting to the same point. The irreducibles supporting that projected point are the factors of the gcd of the two independent projected linear forms annihilating it, divided by fᵤ. The division is important: the u-fiber is not an extra affine point in each quotient fiber. For the pair containing v₀, there is just one available irreducible except for u=4 and 9. In those two directions every one of the seven pairs has exactly two available irreducibles. The factor tables are obtained by explicit polynomial gcds; the quotient in the missing-fiber test is never divisible by fᵤ, so it contributes no extra candidate.

Thus a full correction must bijectively assign the two available factors to the two directions in each pair. There are exactly 2^7 assignments to test per u. Each factor gives a unique residue for g: read a form killing u but not the requested v to recover the nonzero scale c, and solve P+ug=cv by coordinates. CRT gives the unique least-degree representative modulo the product of the fourteen factors. If it cancels the u-residue at fᵤ, adding the whole product is the cheapest escape (and succeeds because that product is a unit there). This checks all repairs, not just modifications of one displayed coordinate.

At u=9 one minimizing correction is the polynomial mask 1931118611236369, producing the primitive degree-50 masks
`
(1931120248069218, 3461666914, 2696719834, 1931116949914153).
`
The [fixed-quotient trace distinction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ccb2ce408449e4fbd973889a1811d93b48bc38f3/sources/project04-moving-numerator-two-stage-signed-trace-height.md) suggests extending this to rank-two corrections: their quotient fibers must support four directions rather than two, and the zero fiber has its own three marked directions.

## Replay

```js
const B=[1857034867n,3461666914n,2696719834n,2768651320n], F=[2n,47n,7n,11n,55n,19n,37n,67n,31n,61n,25n,97n,1n,3n,59n],v0=13;
const W=Array.from({length:15},(_,i)=>i+1), pc=x=>x.toString(2).replace(/0/g,"").length;
const gd=(a,b)=>{while(b)[a,b]=[b,rm(a,b)];return a;},deg=x=>x.toString(2).length-1,rm=(a,b)=>{for(let d; a&&(d=deg(a)-deg(b))>=0;)a^=b<<BigInt(d);return a;};
const rd=(B,q)=>B.reduce((s,b,j)=>q>>j&1?s^b:s,0n);
const div=(a,b)=>{let z=0n;for(let d;a&&(d=deg(a)-deg(b))>=0;){z^=1n<<BigInt(d);a^=b<<BigInt(d);}if(a)throw Error("div");return z;};
const factors=z=>{const O=[];for(let i=2n;i<=z;i++){if(2*deg(i)>deg(z)){if(z!==1n)O.push(z);return O;}if(rm(z,i)===0n){O.push(i);while(rm(z,i)===0n)z=div(z,i);}}return O;};

const mul=(a,b)=>{let r=0n;for(;b;b>>=1n,a<<=1n)if(b&1n)r^=a;return r;};
function crt(R,F){let z=0n,M=1n;for(let i=0;i<F.length;i++){
 const f=F[i],r=R[i],d=rm(r^z,f),a=rm(M,f);
 let t=0n;while(rm(mul(a,t),f)!==d)t++;
 z^=mul(M,t);M=mul(M,f);
}return [z,M];}
function scal(f,v,u){
 const T=B.map(x=>rm(x,f));
 const q=W.find(q=>!(pc(q&u)&1)&&(pc(q&v)&1)), c=rd(T,q);
 if(!c)throw Error('wrong fiber');
 const change=T.map((x,i)=>x^((v>>i&1)?c:0n));
 const g=change[31-Math.clz32(u&-u)];
 if(change.some((x,i)=>x!==((u>>i&1)?g:0n)))throw Error('wrong geometry');
 return g;
}
let out=[];
for(const u of [4,9]){
 const fU=F[u-1],pairs=W.filter(v=>v<(v^u));
 const lists=pairs.map(v=>{
  const qs=W.filter(q=>!(pc(q&u)&1)&&!(pc(q&v)&1));
  return factors(div(qs.map(q=>rd(B,q)).reduce(gd),fU));
 });
 if(lists.length!==7||lists.some(Q=>Q.length!==2))throw Error("size");
 let best=100, max=0,w={},hist={};
 for(let s=0;s<128;s++){
   const Fs=[],rs=[];
   pairs.forEach((v,i)=>lists[i].forEach((f,j)=>{Fs.push(f);rs.push(scal(f,(s>>i&1)^j?v^u:v,u));}));
   let [g,M]=crt(rs,Fs);
   const c0=rm(B[31-Math.clz32(u&-u)],fU);
   if(rm(g,fU)===c0)g^=M;
   const test=B.map((c,i)=>c^((u>>i&1)?g:0n)),d=Math.max(...test.map(deg));
   if(test.reduce(gd)!==1n||W.some(v=>W.filter(q=>!(pc(q&v)&1)).map(q=>rd(test,q)).reduce(gd)===1n))throw Error("not a witness");
   hist[d]=(hist[d]??0)+1;max=Math.max(d,max);
   if(d<best){best=d;w={g:String(g),C:test.map(String),s};}
 }
 out.push({u,best,max,w,hist});
}
if(out.map(x=>x.best).join()!=="51,50")throw Error("sharp degree");
const possible=[];
for(const u of W){
 const L=W.filter(q=>!(pc(q&u)&1)),fU=L.map(q=>rd(B,q)).reduce(gd);
 if(fU!==F[u-1])throw Error("zero fiber");
 if(u===v0)continue;
 const G=L.filter(q=>!(pc(q&v0)&1)).map(q=>rd(B,q)).reduce(gd),R=div(G,fU),F0=factors(R);
 if(F0.includes(fU))throw Error("zero-fiber overlap");
 if(F0.length>=2)possible.push(u);
}
if(possible.join()!=="4,9")throw Error("quotient fiber");
console.log(out);
```
