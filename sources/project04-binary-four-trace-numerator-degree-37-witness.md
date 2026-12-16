# Degree 37 suffices to force four binary traces

This improves the [degree-38 local witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bea677d000cf3217883d3820f24c20423fcca6df/sources/project04-binary-four-trace-numerator-degree-38-witness.md). In the denominator-one Project 04 model, the degree lower bound 30 is unaffected by this construction.

The search allowed a higher-degree presentation with common content and divided that content out. This is safe: if the residue vector is nonzero at each of the fifteen chosen irreducibles, none of them can divide the common content. Dividing rescales each residue direction by a nonzero scalar and preserves every obstruction. The verifier really checks the reduced vector and needs no assumptions about the search. Each possible kernel direction of a rank-three bank has its own factor, so three input-selected traces never recover gcd 1; the four coordinates do.

```js
const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,109].map(BigInt);
const direction=[14,11,4,15,9,8,7,10,3,6,5,12,1,2,13];
const V=[43869952662n,69486796881n,191746239519n,79214697869n];
const deg=x=>x?x.toString(2).length-1:-1;
function rem(a,b){while(deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
if(Math.max(...V.map(deg))!==37 || V.reduce(gcd)!==1n)throw Error("degree / content");
if(new Set(direction).size!==15||new Set(F).size!==15)throw Error("labels");
for(let i=0;i<F.length;i++){
 const f=F[i],n=direction[i];
 for(let g=2n;2*deg(g)<=deg(f);g++)if(!rem(f,g))throw Error("not irreducible");
 const rr=V.map(v=>rem(v,f)),c=rr.find(Boolean);
 if(!c||rr.some((r,j)=>r!==(((n>>j)&1)?c:0n)))throw Error("direction");
}
```

This is a finite local numerator witness, not a global shtuka or a sharpness claim.
