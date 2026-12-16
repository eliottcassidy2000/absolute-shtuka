# Exact determinant minimization on valued cactus reserves

The [valued-graphic feasibility theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23cac8da86cc949cffaf291e5a8a6a580cde08ae/sources/two-anchor-valued-graphic-reserves-cut-criterion.md) balances components digit by digit. The [route-splitting example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e972cc008626324a4a9fcb5588ab2367acf2f51a/sources/two-anchor-valued-graphic-determinant-shortest-path-and-route-splitting.md) shows why that is not a determinant optimizer. For cactus graphs, where each edge is in at most one simple cycle, the exact determinant optimum nevertheless decomposes: price bridges directly, and for a cycle of length r check **at most 4r+1 explicit circulation values**, independent of the precision. This includes a two-edge parallel cycle. Coefficients must be signed pure powers of one prime; edge-dependent unit multipliers are not covered.

## Bridge and cycle coordinates

Use modulus M=p^k and orient the edges, absorbing a signed coefficient into orientation. Delete zero columns since their best exponent is zero. Edge e has coefficient p^v_e and prime cost q_e^|x_e|. Find any feasible flow f_e=p^v_e x_e modulo M, or use the valued-graphic cut test to certify infeasibility. A bridge's flow is fixed by its cut; take the centered representative of x_e modulo p^(k−v_e).

Deleting one edge on each cycle leaves a spanning forest. The removed edges give the ordinary fundamental-cycle flow basis over Z/M: subtract the named circulations to zero all deleted edges, then the residual zero-demand forest flow vanishes at its leaves and hence everywhere. On a cactus those basis cycles are edge-disjoint. Therefore on each cycle, orient all edges around it and vary f_e by the same circulation δ. Divisibility of all adjusted flows says precisely δ≡0 mod p^V, where V=max_e v_e on that cycle. Put δ=p^V t and T=p^(k−V). Given an initial exponent h_e, the cheapest exponent at that t has absolute value
```
dist(h_e + p^(V−v_e)t,  p^(k−v_e) Z)
  = p^(V−v_e) dist(t + h_e/p^(V−v_e), T Z).
```
Thus the log-determinant on the cycle is a weighted sum of ordinary circular distance functions with period T, evaluated at integer t.

## Finite breakpoint sweep

A term changes slope only at its zero and its antipodal maximum, two breakpoints modulo T. Between consecutive breakpoints the weighted sum is affine, so the best integer on that interval is an integer immediately below or above an endpoint. Take floor and ceiling of every breakpoint, reduced modulo T, plus 0. This gives at most 4r+1 candidates for the cycle, with no dependence on the number of possible t values. The breakpoint positions are rational numbers from the data. Compare actual products of prime powers to avoid floating-point ranking. Multiply the independent cycle and bridge optima. This bounds the number of candidate states; it does not claim a polynomial bit bound for writing out arbitrary determinant magnitudes.

**Example.** Modulo 9 use a square with two forward edges of coefficient one on one terminal route and two edges of coefficient three on the other. With cost labels 31,43 and 37,61 respectively, routing the demand 4 solely on the unit route costs (31·43)^4. Sending 1 on the unit route and 3 on the valued route gives the exact optimum 31·43·37·61=3,008,581. The example is in graphic log coordinates, not a CRT table for those four labels.

## Replay

The following checks 2,000 deterministic small cycles against complete circulation enumeration and evaluates the square example. It works in the abstract valued coefficient model.
```js
const replay = ()=>{
let seed=1927;
const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const mod=(a,n)=>((a%n)+n)%n, norm=(x,m)=>Math.min(mod(x,m),mod(-x,m));
function chk(p,k,values,weights,x){
 const m=p**k,a=values.map(v=>p**v),V=Math.max(...values),g=p**V,T=m/g;
 const B=x.map((y,i)=>a[i]*y), h=B.map((b,i)=>mod(b/a[i],m/a[i]));
 const obj=t=>h.reduce((sum,b,i)=>sum*BigInt(weights[i])**BigInt(norm(b+t*(g/a[i]),m/a[i])),1n);
 const C=new Set([0]);for(let i=0;i<h.length;i++)for(let j=0;j<2;j++){
   const y=(j*T/2-h[i]/(g/a[i]));C.add(mod(Math.floor(y),T));C.add(mod(Math.ceil(y),T));
 }
 let A=obj(0),Bst=A;for(let t=1;t<T;t++)if(obj(t)<A)A=obj(t);for(const t of C)if(obj(t)<Bst)Bst=obj(t);
 if(A!==Bst)throw [p,k,values,weights,x,String(A),String(Bst)];
 return String(A);
}
for(let i=0;i<2000;i++){const p=[3,5,7][rng(3)],k=2+rng(3),n=2+rng(5);chk(p,k,Array.from({length:n},()=>rng(k)),[2,3,5,7,11,13].slice(0,n),Array.from({length:n},()=>rng(p**k)))}
return chk(3,2,[0,0,1,1],[31,43,37,61],[4,4,0,0]);
};
console.log(replay());
```
