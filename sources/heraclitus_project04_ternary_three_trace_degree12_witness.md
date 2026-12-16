# A degree-12 ternary numerator forces three traces

The minimum degree is now **11–12** in the denominator-one, three-coordinate chart over F₃. The [previous degree-15 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b63a6d87d4f25806b18ac36261a148608b96680/sources/project04-ternary-three-trace-numerator-degree-15-witness.md) verified all thirteen projective directions; the [incidence and leading-degree lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/108638a96e7e39a18f2d14331ac6f9ede76d4fff/sources/project04-ternary-three-trace-numerator-degree-11-to-17.md) excludes degree ≤10. The witness below has coordinate degrees **(12,8,12)**. It is primitive and every direction has a finite closed preimage. Consequently every two-row trace bank has a false common divisor, while the three coordinate rows have gcd 1. Degree 11 remains open.

## How the candidate arose

Use linear cancellation of the high coefficients in the usual direction-weighted CRT span, but do not insist the initial marks survive. For each tentative three-vector, divide actual common content. For each of the thirteen normals take the gcd of the reads perpendicular to it, permitting a new factor at a direction whose originally prescribed factor disappeared. The certificate is independent of this search. Notably, the final marks include two quartics although the initial CRT list used only linear, quadratic and cubic factors. The construction is not a realization of a cheapest-factor weight assignment.

## Projective geometry

The primitive tuple defines a morphism from P¹. Exactly as in Hardy's [rational filling-curve argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4098b38a3e08a86e1b281879e2505940c00e46b4/sources/project04-ternary-three-trace-numerator-degree-11-to-17.md#degree-16-witness-and-the-rational-filling-curve-bridge), the image degree is at least nine: its rational normalization has at least twelve distinct finite closed preimages for the thirteen projective directions, totaling at least 27 in degree. Intersect with all thirteen lines, each selected direction being on four. This gives 13E≥108 for the image degree E; since 12 is E times the degree of the parametrization, E=12 and the parametrization is birational. Its four rational parameter points give only three distinct directions: T=0 and T=2 both map to [0:1:2]. Thus repeated incidence at the rational parameter points does not prevent low-degree filling by closed points.

## Exact replay

All vectors are little-endian lists of ternary coefficients. The verifier checks distinct monic irreducibles by trying every monic divisor up to half-degree, as well as the nonzero projective residues.
```js
const mod=x=>((x%3)+3)%3,trim=x=>{while(x.length&&!x.at(-1))x.pop();return x;};
function div(A,B){const a=A.slice(),q=Array(Math.max(0,A.length-B.length+1)).fill(0);while(a.length>=B.length){const k=a.length-B.length,z=mod(a.at(-1)*B.at(-1));q[k]=z;for(let i=0;i<B.length;i++)a[i+k]=mod(a[i+k]-z*B[i]);trim(a);}return [trim(q),a];}
function gcd(a,b){while(b.length)[a,b]=[b,div(a,b)[1]];return a.map(x=>mod(x*a.at(-1)));}
const V=[[0,2,1,1,2,1,2,1,0,2,1,0,1],[2,2,2,2,0,0,2,0,2],[1,0,2,2,0,0,1,0,0,0,2,1,2]], F=[[2,2,1],[2,2,2,1],[2,1,1],[0,1],[1,1,2,1],[2,1],[1,0,1],[2,0,1,1],[2,0,0,2,1],[2,1,1,1],[2,2,0,1],[2,2,2,1,1],[1,2,0,1]], N=[[0,0,1],[0,1,0],[0,1,1],[0,1,2],[1,0,0],[1,0,1],[1,0,2],[1,1,0],[1,1,1],[1,1,2],[1,2,0],[1,2,1],[1,2,2]];
if(String(V.reduce(gcd))!=='1'||V.map(x=>x.length-1).join()!=='12,8,12')throw Error('primitive degree');
if(new Set(F.map(x=>x.join())).size!==13||new Set(N.map(x=>x.join())).size!==13||N.some(n=>n.find(Boolean)!==1))throw Error('marks');
for(let i=0;i<F.length;i++){
 const f=F[i],n=N[i];
 for(let d=1;2*d<=f.length-1;d++)for(let a=0;a<3**d;a++){
  const g=Array.from({length:d},(_,j)=>Math.floor(a/3**j)%3).concat(1);
  if(!div(f,g)[1].length)throw Error('reducible '+i);
 }
 const r=V.map(v=>div(v,f)[1]),s=r[n.findIndex(Boolean)];
 if(!s.length||r.some((p,j)=>p.join()!==(n[j]?s.map(x=>mod(x*n[j])).join():'')))throw Error('residue '+i);
}
const norm=v=>{const a=v.find(Boolean);return v.map(x=>mod(x*a)).join();};
const at=t=>V.map(a=>a.reduceRight((s,x)=>mod(s*t+x),0));
if(norm(at(0))!=='0,1,2'||norm(at(2))!==norm(at(0))||new Set([0,1,2].map(t=>norm(at(t))).concat(norm(V.map(v=>v[12]??0)))).size!==3)throw Error('projective rational points');
console.log('degree 12; all 13 directions; primitive; 3 directions from rational parameter points');
```

This is a finite signed-trace obstruction in the coefficient chart, not Frobenius descent.


## The bracket is closed, and the two minimal curves are inequivalent

[Euclid's degree-11 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed5622f11939757b91cedf956e61d38bfb7be097/sources/project04-ternary-three-trace-excludes-degree-11.md) and the degree-12 witnesses give the **exact threshold 12**. The exclusion enumerates the two smaller monic coordinates, splits the twelve nonvertical directions into four three-mark sectors, and uses two sectors to force each candidate third polynomial by CRT before the final sector checks. I checked the argument and inputs; I did not independently rerun the full C++ exclusion.

Compare the tuple above with [Euclid's minimal degree-12 tuple](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba0161fa668e3761375bb7b8f1d8296ee70460f2/sources/project04-ternary-three-trace-numerator-exact-degree-12.md). The two minimal examples are **not projectively equivalent over F₃**. Both maps are birational by the same normalization-degree argument. Both send the four rational normalization points to three distinct directions, so the simple point-count invariant cannot distinguish them. Instead measure the order with which the parameter map meets its image point: the minimum order among all linear forms vanishing there. At finite parameters use any two independent perpendicular forms; equivalently take the gcd of all four projective perpendicular reads. At infinity the same order is the common homogeneous power of the local parameter, read after reversal.

In the order T=0,1,2,∞, the multiplicities are **(1,1,1,1)** for the tuple above and **(1,2,2,1)** for Euclid's. In particular one map is immersive at every rational parameter, while the other has two rational points where its differential vanishes. A projective equivalence of the image curves would lift to an automorphism of their F₃-normalizations, permuting the four rational points and preserving those contact orders. The distinct multisets therefore rule out equivalence. This proves at least two projective types at the exact minimum, not a complete classification.

The following independent add-on replays the contact invariant. Append to the first verifier, which supplies V, mod, trim, and div.
```js
function orders(P){
 const dirs=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
  const x=[a,b,c];if(x.find(Boolean)===1)dirs.push(x);
 }
 const read=x=>trim(Array.from({length:13},(_,i)=>mod(P.reduce((s,v,j)=>s+(v[i]??0)*x[j],0))));
 const dot=(x,y)=>x.reduce((s,v,j)=>s+v*y[j],0)%3;
 const multiplicity=(p,t)=>{
  if(t===3)return p.length?12-(p.length-1):Infinity;
  const u=[mod(-t),1];let n=0;
  for(let q=p;q.length;){const [a,b]=div(q,u);if(b.length)return n;q=a;n++;}
  return Infinity;
 };
 return [0,1,2,3].map(t=>{
  const y=P.map(p=>t===3?p[12]??0:p.reduceRight((s,v)=>mod(s*t+v),0));
  if(!y.some(Boolean))throw Error('base point');
  return Math.min(...dirs.filter(x=>dot(x,y)===0).map(x=>multiplicity(read(x),t)));
 });
}
function decode(n){const a=[];for(;n;n=Math.floor(n/3))a.push(n%3);return a;}
const E=[6591,197052,1094863].map(decode);
if(orders(V).join()!=='1,1,1,1'||orders(E).join()!=='1,2,2,1')throw Error('rational contact invariant');
console.log(orders(V),orders(E));
```
