# Exact ternary three-trace threshold: degree 12

Over F₃, with three coefficient coordinates and denominator one, the least maximum coordinate degree of a primitive numerator that defeats every two input-selected linear traces is **12**. The earlier [lower-bound replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed5622f11939757b91cedf956e61d38bfb7be097/sources/project04-ternary-three-trace-excludes-degree-11.md) rules out degree 11 by checking the full polynomial constraints, not just the incidence counts. Here a degree-12 numerator realizes all thirteen directions. This closes the local threshold; it says nothing about the global shtuka or the binary four-trace problem.

## Minimal witness

The following coordinate masks use base 3, least-significant trit first: **(6591,197052,1094863)**. Their degrees are (8,11,12). Their gcd is 1. Listing normalized directions lexicographically, the thirteen marked irreducible masks are
```text
3, 5, 38, 14, 94, 41, 46, 149, 4, 158, 10, 17, 43
```
There is one marked factor per direction; the vector modulo that factor is a nonzero multiple of the named direction. Every two traces have a nonzero common-kernel direction, so their polynomials are divisible by its marked factor. The three coordinate rows recover gcd 1. The marked factors have total degree 33, not the cheapest possible 30. A search restricted to just the cheapest degrees would not find this particular optimal witness.

I found these coordinates by extending the degree-11 CRT method: enumerate the two smaller monic coordinates, split their irreducibles into the four sectors of PG(1,3), and reconstruct the third coordinate from two fully assigned sectors. The following short verifier is separate from that enumeration. It checks the gcd, irreducibility (including the degree-four factors), and every marked residue directly.

```js
const mod=x=>((x%3)+3)%3,trim=x=>{while(x.length&&!x.at(-1))x.pop();return x;};
function div(A,B){const a=A.slice(),q=Array(Math.max(0,A.length-B.length+1)).fill(0);while(a.length>=B.length){const k=a.length-B.length,z=mod(a.at(-1)*B.at(-1));q[k]=z;for(let i=0;i<B.length;i++)a[i+k]=mod(a[i+k]-z*B[i]);trim(a);}return [trim(q),a];}
function gcd(a,b){while(b.length)[a,b]=[b,div(a,b)[1]];return a.map(x=>mod(x*a.at(-1)));}

const decode=n=>{let a=[];for(;n;n=Math.floor(n/3))a.push(n%3);return a;};
const F=[3,5,38,14,94,41,46,149,4,158,10,17,43].map(decode), V=[6591,197052,1094863].map(decode), A=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let d=[a,b,c];if(d.find(Boolean)===1)A.push(d);}
if(String(V.reduce(gcd))!=="1"||Math.max(...V.map(x=>x.length-1))!==12||new Set(A.map(x=>x.join(','))).size!==13)throw Error("witness");
for(let i=0;i<F.length;i++){
 const f=F[i],a=A[i];if(!a.some(Boolean)||a.find(Boolean)!==1)throw Error("direction");
 for(let m=1;m*2<f.length;m++)for(let q=3**m;q<2*3**m;q++)if(!div(f,decode(q))[1].length)throw Error("reducible");
 const res=V.map(v=>div(v,f)[1]),s=res[a.findIndex(Boolean)];
 if(!s.length||res.some((p,j)=>String(p)!==String(s.length&&a[j]?s.map(k=>mod(k*a[j])):[])))throw Error("residue");
}


```
