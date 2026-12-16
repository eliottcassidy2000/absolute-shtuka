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
