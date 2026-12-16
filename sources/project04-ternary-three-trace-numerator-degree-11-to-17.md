# Project 04: ternary three-trace numerator degree is between 11 and 17

Over F₃ with denominator 1 and three coefficient coordinates, the first primitive numerator that forces three input-selected traces has degree **at least 11 and at most 17**. This is the PG(2,3) version of the [binary exact degree-nine Fano problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c806330be7bbe4f6fa7505ffb8b6545c376a1b6f/sources/project04-fano-three-trace-numerator-minimum-degree-nine.md); numerator degree and coefficient-field degree are different measures.

Take a basis ordered by strictly increasing degrees, possible by eliminating leading coefficients. Every hyperplane in the three-dimensional space has a common irreducible if no two traces can succeed. The 13 distinct hyperplanes then require 13 *distinct* irreducibles, by primitivity. Each projective coefficient direction x lies in four hyperplanes, so its polynomial has degree at least the sum of those four weights. The largest nonzero basis index j (indexed 0,1,2) also caps that sum by D−2+j.

For a lower bound, the actual sorted degrees can only dominate the 13 cheapest: three 1s, three 2s and seven 3s. Assign them to the original labels in sorted order, keeping any chosen tie ordering; the necessary inequalities only become easier. The 34,320 assignments give 3,321 requiring degree at least 11 with attained incidence minimum 11, 19,899 requiring 12, 9,420 requiring 13, and 1,680 requiring 14. Thus 10 and below are excluded independent of the choice of irreducibles. Incidence feasibility on its own does not give a polynomial witness at 11.

The certificate of degree 17 below checks actual residues and coprimality. Along each marked irreducible, the vector is a nonzero scalar times its assigned projective direction; consequently the two-dimensional space perpendicular to that direction cannot see a primitive tuple.

## Replay
```js
const V=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){const v=[a,b,c];if(v.find(x=>x!==0)===1)V.push(v)}
const inc=V.map(a=>V.map((b,i)=>a.reduce((t,x,j)=>t+x*b[j],0)%3===0?i:-1).filter(i=>i>=0));
const D=Array.from({length:8},()=>0),W=new Array(13).fill(3);let winning;
function rec(i,k,j){
 if(i===13){if(k||j)return;const s=inc.map(L=>L.reduce((a,b)=>a+W[b],0));const d=Math.max(...s.map((x,l)=>x+2-V[l].findLastIndex(a=>a!==0)));D[d-8]++;if(!winning||d<winning.d)winning={d,w:W.slice(),s};return;}
 W[i]=3;rec(i+1,k,j);if(k){W[i]=1;rec(i+1,k-1,j);}if(j){W[i]=2;rec(i+1,k,j-1);}
}
rec(0,3,3);if(String(D)!=='0,0,0,3321,19899,9420,1680,0'||winning.d!==11)throw Error('incidence');
```

```js
const mod=x=>((x%3)+3)%3,trim=x=>{while(x.length&&!x.at(-1))x.pop();return x;};
function div(A,B){const a=A.slice(),q=Array(Math.max(0,A.length-B.length+1)).fill(0);while(a.length>=B.length){const k=a.length-B.length,z=mod(a.at(-1)*B.at(-1));q[k]=z;for(let i=0;i<B.length;i++)a[i+k]=mod(a[i+k]-z*B[i]);trim(a);}return [trim(q),a];}
function gcd(a,b){while(b.length)[a,b]=[b,div(a,b)[1]];return a.map(x=>mod(x*a.at(-1)));}

const F=[[0,1],[1,1],[2,1],[1,0,1],[2,1,1],[2,2,1],[1,2,0,1],[2,2,0,1],[2,0,1,1],[2,1,1,1],[1,2,1,1],[1,0,2,1],[1,1,2,1]], V=[[1,2,0,2,0,0,0,0,0,0,0,2,2,2,1,2,1,2],[1,1,2,1,2,0,2,0,1,0,2,0,1,0,1,0,1],[2,0,2,0,2,2,2,2,2,1,1,0,2,1,1,2,2]], A=[[1,1,2],[1,1,1],[1,0,0],[0,1,2],[1,2,2],[1,2,1],[0,1,1],[1,2,0],[0,1,0],[1,0,1],[0,0,1],[1,0,2],[1,1,0]];
if(String(V.reduce(gcd))!=="1"||Math.max(...V.map(x=>x.length-1))!==17||new Set(A.map(x=>x.join(','))).size!==13)throw Error("witness");
for(let i=0;i<F.length;i++){
 const f=F[i],a=A[i];if(!a.some(Boolean)||a.find(Boolean)!==1)throw Error("direction");
 for(let t=0;t<3;t++)if(!div(f,[t,1])[1].length&&f.length>2)throw Error("reducible");
 const res=V.map(v=>div(v,f)[1]),s=res[a.findIndex(Boolean)];
 if(!s.length||res.some((p,j)=>String(p)!==String(s.length&&a[j]?s.map(k=>mod(k*a[j])):[])))throw Error("residue");
}

```
