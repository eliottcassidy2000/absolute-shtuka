# A non-CM unit that collides in two groups, with a finite carry bound

The [two-track CM/nonunit injectivity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/376e7ab11c1b9736f0a5ca1a746f23360447a2a7/sources/mordell-zero-height-shift-cm-two-track-injectivity.md) does not extend to all real algebraic units with one real embedding. Let b be the real root of b³=b+1, and q=b⁴. The two-track digit set is {0,1,b,1+b}, used at powers of q. The identity b⁵=1+b⁴ gives two different length-two digit strings with the same value. It is the first possible collision. The cubic is irreducible by the rational-root test, is not totally real and has odd degree, so b is not in a CM field (a real element of a CM field is in its totally real subfield).

A finite integer carry calculation still gives a **degree O(log U)** charge for U exclusions at this branch, and a better atom bound than keeping one track:
```
max atom ≤ 47^floor(m/7) · 3^(m mod 7) / 4^m .
```
In particular for m divisible by seven the factor is 47/16384 per seven groups, whereas the one-track factor is 1/128. Exact peak multiplicities for the first seven groups are 1,2,3,5,8,13,21. The upper bound is certified for all m; the small peak sequence is not extrapolated.

## Proof and exact replay

For equality of two words read their differing digits from high to low and update s to q s+(digit difference). Any prefix of an equality must satisfy |s| < 9/8 at the real embedding, since the unconsumed suffix must cancel it and the total geometric bound is (1+b)/(q−1). At either complex embedding, |s'| < 9/2 directly from the consumed prefix: |b'|<0.87 and |q'|<0.58. All states lie in Z[b]. The replay finds exactly 17 reachable states in this region and verifies every transition with integer arithmetic at a rational bracket for b, not floating-point root tests. A given reference digit defines a nonnegative transition matrix; its walks from zero to zero count exactly the words equal to that reference. A positive weight vector with weight 10000 at zero bounds each one-letter matrix by factor 3 and each seven-letter product by factor 47. Comparing the zero-state indicator to this same vector proves the bound.

```js
const den=1000000000n, ell=1324717957n, D=[[0,0,0],[1,0,0],[0,1,0],[1,1,0]];
const cube=z=>z*z*z-z*den*den-den**3n;
if(cube(ell)>=0n||cube(ell+1n)<=0n)throw Error("cubic bracket");
function sign(c){
 const C=c.map(BigInt), n=C.length-1;
 const value=C.reduce((s,a,i)=>s+a*ell**BigInt(i)*den**BigInt(n-i),0n);
 const slope=C.reduce((s,a,i)=>i?s+(a<0n?-a:a)*BigInt(i)*2n**BigInt(i-1):s,0n);
 if(value>slope*den**BigInt(n-1))return 1;
 if(value< -slope*den**BigInt(n-1))return -1;
 throw Error("bracket too wide");
}
if(sign([-17,-8,0,0,9])<0||sign([-10000,7569])<0||sign([-100,0,58])<0)throw Error("bounds");
function inside([a,c,d]){
 if(sign([8*a-9,8*c,8*d])>0||sign([-8*a-9,-8*c,-8*d])>0)return false;
 // Multiply |a+c b'+d (b')²|² -(9/2)² by 4b².
 return sign([4*d*d,4*(c*c-2*a*d),4*(a*a-c*d)-81,-4*a*c,4*a*d])<0;
}
const go=([a,c,d],u,v)=>[c+d,a+c+2*d,a+c+d].map((x,i)=>x+D[u][i]-D[v][i]);
const V=[[0,0,0]], id=new Map([["0,0,0",0]]);
for(let i=0;i<V.length;i++)for(let u=0;u<4;u++)for(let v=0;v<4;v++){
 const s=go(V[i],u,v),k=s.join();
 if(!id.has(k)&&inside(s)){id.set(k,V.length);V.push(s);}
 if(V.length>17)throw Error("carry state count");
}
if(V.length!==17)throw Error("missing state");
const G=D.map((_,u)=>V.map(s=>D.flatMap((_,v)=>{
 const j=id.get(go(s,u,v).join());return j===undefined?[]:[j];
})));
const h=[10000,3813,3813,10000,10000,6187,6187,6187,6187,2373,10000,2373,10000,10000,10000,10000,10000];
const multiply=(g,z)=>g.map(row=>row.reduce((s,j)=>s+z[j],0));
for(const g of G)if(multiply(g,h).some((x,i)=>x>3*h[i]))throw Error("one group");
function check(z,k){
 if(!k){if(z.some((x,i)=>x>47*h[i]))throw Error("seven groups");return;}
 for(const g of G)check(multiply(g,z),k-1);
}
check(h,7);
let v=[V.map((_,i)=>Number(i===0))];
for(const peak of [1,2,3,5,8,13,21]){
 v=v.flatMap(z=>G.map(g=>multiply(g,z)));
 if(v.reduce((a,x)=>Math.max(a,x[0]),0)!==peak)throw Error("small peak");
}
```

This improves a local shift-selection budget for an explicit non-CM branch. It is not a uniform claim over general units, a Lean rebuild or a global Mordell height improvement.
