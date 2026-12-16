# Five scalar-shell tests: skipping and branching have different depth prices

The [six-read monotone result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e84eb42064d864b25943878d60471cfb7447c300/sources/littlewood-eisenstein-mixed-depth-six-read-winning-shell.md) charges one prime-digit raise per test. Freeing untested intermediate steps changes the number of tests, but not for free in precision. With five tests, the exact depth radii for three interfaces are:

| Interface | Least depth radius | Unique attaining lag set or chain |
|---|---:|---|
| Separate branches; no required initial test | 3 | (0,2), (1,0), (1,1), (2,1), (3,0) |
| Separate branches; initial test required | 4 | (0,0), (0,3), (1,1), (2,2), (3,1) |
| One monotone chain from the initial test; may skip tests | 10 | (0,0), (1,1), (1,4), (1,7), (2,8) |

Radius means the largest sum of the two increments, not total work across all branches. In the chain it is the total number of individual digit raises, tested or not. Branch access here means the initial pair of depths can be retained and queried separately. It is not an arithmetic operation on the pinned coefficient.

The [exact shell-window criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b28d3d024e84c7294082800b9bd220c6893ebe57/sources/ramanujan-eisenstein-shell-rectangles-exact-word-complexity.md) is that every circular gap be smaller than the win arc. Four equal-length arcs cannot cover the phase circle (their total length is less than its circumference), even with feedback because until a win all replies agree. The finite exact search below checks all five-element subsets in each depth triangle, and precisely the coordinate-wise increasing subsets for the chain. For the chain, enumerate exact radii 4 through 10; smaller radii cannot fit five distinct chain sites. For all models, feedback on the scalar win bit makes no difference to the guaranteed horizon: follow its all-loss branch. The finitely many angular comparisons use integer Eisenstein arithmetic only. Positive uncovered arcs give actual starting depths by irrational rotation density.

```js
const one=[1n,0n], unit=[1n,1n], U=[3n,1n], V=[17n,-3n];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const conj=([a,b])=>[a-b,-b];
const sector=z=>{for(let j=0;j<6;j++,z=mul(z,unit))if(z[1]>=0n&&z[1]<z[0])return z;throw Error("sector");};
const power=(z,n)=>{let a=one;while(n--)a=mul(a,z);return a;};
function model(D){
 const P=Array.from({length:D+1},(_,a)=>Array.from({length:D+1-a},(_,b)=>({a,b,z:sector(mul(power(U,a),power(V,b)))}))).flat();
 function covers(L){
  const Z=L.map(w=>w.z).sort(([a,b],[c,d])=>b*c<d*a?-1:b*c>d*a?1:0);
  return Z.every((q,i)=>{
   const [x,y]=mul(Z[i+1]??mul(unit,Z[0]),conj(q));
   return 4n*y<x;
  });
 }
 return {P,covers};
}
function count(D,chain,anchor,exact){
 const {P,covers}=model(D);let total=0,first;
 function search(L,k){
  if(L.length===5){
   if((!exact||L.at(-1).a+L.at(-1).b===D)&&covers(L)){total++;first??=L.map(({a,b})=>[a,b]);}return;
  }
  for(let j=k;j<=P.length-(5-L.length);j++)
   if(!chain||P[j].b>=(L.at(-1)?.b??0))search([...L,P[j]],j+1);
 }
 search(anchor?[P[0]]:[],anchor?1:0);return {total,first};
}
const chain=Array.from({length:7},(_,i)=>count(i+4,true,true,true));
if(chain.map(x=>x.total).join()!=="0,0,0,0,0,0,1")
 throw Error("wrong monotone frontier");
if([count(2,false,false,false),count(3,false,false,false),
    count(3,false,true,false),count(4,false,true,false)]
   .map(x=>x.total).join()!=="0,1,0,1")
 throw Error("wrong branch frontier");
```
