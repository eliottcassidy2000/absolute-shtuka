# Exact projective binary four-trace threshold: degree 29

A primitive binary four-coordinate map of \(\mathbf P^1\) can realize all fifteen directions in \(\mathbf P^3(\mathbf F_2)\) at degree **29**, and not lower. The [degree-28 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d427127c9ff769c3415de9aa1a3738caa8e2b713/sources/project04-binary-projective-degree-28-excluded-log-code.md) supplies optimality. The distinct [affine threshold is 31](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a8adad4b9c59e5eedbb46f559623e34ce61b19/sources/project04-binary-four-trace-exact-affine-degree-31.md), because that chart must see every target at a finite place.

Use decimal polynomial masks
\[
P=(875862898,\ 662884473,\ 669807882,\ 538908299).
\]
All four have degree 29 and their gcd is 1. The irreducible masks for target normals \(1,\ldots,14\) in that order are
```
59, 61, 19, 67, 7, 25, 11, 97, 3, 2, 47, 31, 55, 13.
```
The top coefficients are all 1, giving direction 15 at infinity. The gcd of the three finite projections perpendicular to direction 15 is 1, so that direction occurs **only at infinity** in this witness. It does not lower the affine threshold by a change of wording.

## The active infinity changes the orbit syndrome

Use the ordered finite support
```
2,3,7,11,13,19,25,31,47,55,59,61,67,97
```
of degree 54; infinity supplies the 55th geometric pole slot. At the monic polynomial with mask 4161, take the \(G^2\) logarithmic syndrome, as in the [degree-28 rank test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d427127c9ff769c3415de9aa1a3738caa8e2b713/sources/project04-binary-projective-degree-28-excluded-log-code.md). Its kernel has binary basis masks \(1838,2425,4828,9107\) on the fourteen named finite poles. Clear their common product. The four raw numerators have degree 53 and share exactly the square \(G^2\) of degree 24, with mask 16781313. Removing it gives \(P\). The common leading row is not erased by normalization: all four leading coefficients survive, so the target carried by infinity is exactly the missing direction.

```js
const P=[875862898n,662884473n,669807882n,538908299n];
const F=[59,61,19,67,7,25,11,97,3,2,47,31,55,13].map(BigInt);
const deg=x=>x===0n?-1:x.toString(2).length-1;
function rem(a,b){for(let j;(j=deg(a)-deg(b))>=0;)a^=b<<BigInt(j);return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(P.some(p=>deg(p)!==29)||P.reduce(gcd)!==1n||new Set(F).size!==14)throw Error("input");
for(let j=0;j<F.length;j++){
 const f=F[j],x=j+1;
 for(let a=2n;2*deg(a)<=deg(f);a++)if(rem(f,a)===0n)throw Error("irreducibility");
 const R=P.map(p=>rem(p,f)),v=R.find(r=>r!==0n);
 if(!v||R.some((r,i)=>r!==((x>>i&1)?v:0n)))throw Error("finite mark");
}
if([P[0]^P[1],P[0]^P[2],P[0]^P[3]].reduce(gcd)!==1n)
 throw Error("infinity direction also visible at a finite place");
console.log("14 finite directions and direction 15 at infinity");
```

This settles the projective degree threshold for the local rank-four residue obstruction, not any global descent or absolute-shtuka existence claim.
