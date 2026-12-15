# One optimal quaternary bank has Frobenius-stable orbit but no descended chart

The [fourth fixed boundary](https://github.com/eliottcassidy2000/math/blob/a4519813e77f629e6545035a6530b978fb226e58/research/project11-rank-three-fourth-fixed-and-general-fresh-finisher.md) for rank-three labels over F4 has distance seven and costs eleven labels. For a set B of eleven points of PG(2,4), the distance is eleven minus the maximum line intersection: a nonzero departure vanishes on one projective line. The [fourth-defect quotient example](https://github.com/eliottcassidy2000/math/blob/d696f687bb4686f1e8837721bdb785adbf423ee9/research/project11_actual_moving_fourth_defect_quotient_mod25.md) similarly distinguishes agreement after a projection from agreement of lifts, but its five choices live over the mod-25 donor chart. The obstruction below is different: a comparison exists but does not satisfy the degree-two cocycle. This is a finite Project11 chart test, not a deobfuscation claim about a source declaration or a global shtuka construction.

## An explicit bank

Let a²=a+1, so F4={0,1,a,a+1}. In the affine plane omit the five points
```
(a+1,a), (a,a+1), (a,1), (1,1), (1,a).
```
They form a five-arc, as checked by the two-by-two determinants of any three points. Let B consist of the other eleven affine points (none at infinity). Its line histogram for intersections 0,1,2,3,4 is (1,0,10,5,5): the ten pairs of omissions each determine a distinct secant, and incidences give five tangents and five external affine lines. Infinity is the unique empty projective line. Hence B is optimal.

The affine semilinear map
```
T(x,y) = (x² + a y² + a, a y²)
```
permutes the five omissions. Its square is (x+a y+1,y), a nonidentity involution. In particular the projective orbit of B is Frobenius-stable. The comparison T itself has order four, not two.

## No projective reframe can make the set stable under ordinary squaring

In such a reframe the unique empty line must be defined over F2; an F2 projectivity moves it to infinity. The five omitted affine points would then be a Frobenius-invariant five-arc. In AG(2,4) the squaring map has four fixed points (the affine F2 plane), with the other twelve in six conjugate pairs. Each pair is on one of the six affine F2 lines, which contains exactly two fixed points and exactly one conjugate pair. An invariant five-arc would contain either three fixed points and a pair, or one fixed point and two pairs.

* Three fixed points meet every affine F2 line, so the pair's line gives three collinear omissions.
* For one fixed point, translate it to the origin. The lines of the two pairs must avoid it. The three candidate F2 lines avoiding the origin meet pairwise and have distinct directions. Their defining linear forms are independent in any two choices, so reframe over F2 to x=1 and y=1. The conjugate pairs contain (1,a) and (a+1,1), collinear with the origin since a(a+1)=1.

Thus B has no ordinary Frobenius-stable representative. This conclusion does not confuse stability of an unordered set with every label being individually F2-rational, which is stronger.

## Exact finite census

There are 198,408 optimal unordered banks, in ten PGL(3,4) orbits. Each orbit is taken to itself by Frobenius; only the orbit of the eleven-point bank above lacks a setwise stable representative. Rows with the same line histogram can belong to different orbits and support different numbers of fixed representatives. With the standard 21 normalized projective points in lexicographic order, the counts of stable representatives by numbers 1,3,5,7 of rational points are:

| Representative mask | Orbit size | Line histogram | Fixed representatives |
| ---: | ---: | --- | --- |
| 4094 | 2520 | 2,0,4,13,2 | 42,0,42,0 |
| 10238 | 30240 | 1,1,7,8,4 | 84,84,0,0 |
| 12015 | 20160 | 0,4,4,9,4 | 0,168,0,0 |
| 12023 | 60480 | 0,3,7,6,5 | 0,168,0,0 |
| 12029 | 20160 | 1,1,7,8,4 | 0,168,0,0 |
| 12030 | 30240 | 1,2,4,11,3 | 0,168,0,0 |
| 12155 | 3360 | 0,2,10,3,6 | 0,112,0,0 |
| 26606 | 6048 | 1,0,10,5,5 | 0,0,0,0 |
| 27375 | 15120 | 0,4,4,9,4 | 0,84,84,0 |
| 27387 | 10080 | 0,3,7,6,5 | 0,28,84,0 |

The replay visits each 11-subset once for the census and traverses components under coordinate cycle, swap, elementary row addition, and multiplication by a. These generate PGL: permutation moves the selected row operations to any coordinates, conjugating by scaling makes every coefficient available, and Gaussian elimination generates every invertible matrix. Relabeling the affine coordinates above by (y,z)/(x+a y) gives the orbit represented by mask 26606. The reverse implication from a setwise squaring-stable chart to orbit stability always holds; the example disproves the converse even at the exact optimal read price.

```js
function census(){
 const mul=(x,y)=>{let z=0;while(y){if(y&1)z^=x;y>>=1;x<<=1;if(x&4)x^=7;}return z;},inv=[0,1,3,2];
 const norm=v=>{const x=v.find(Boolean);return v.reduce((s,y)=>(s<<2)|mul(y,inv[x]),0);};
 const P=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){let v=[a,b,c];if(v.find(Boolean)===1)P.push(v);}
 const ids=new Map(P.map((v,i)=>[norm(v),i]));
 const L=P.map(v=>P.reduce((s,w,i)=>v.reduce((z,x,j)=>z^mul(x,w[j]),0)?s:s|(1<<i),0));
 const G=[([a,b,c])=>[b,c,a],([a,b,c])=>[b,a,c],([a,b,c])=>[a^b,b,c],([a,b,c])=>[mul(2,a),b,c]].map(f=>P.map(v=>1<<ids.get(norm(f(v)))));
 const frob=P.map(v=>1<<ids.get(norm(v.map(x=>mul(x,x)))));
 const F=frob.reduce((u,v,i)=>u|(v===(1<<i)?v:0),0); const act=(x,g)=>{let r=0;while(x){let b=x&-x;x^=b;r|=g[31-Math.clz32(b)];}return r;};
 const pop=x=>{let i=0;while(x){x&=x-1;i++}return i;};
 let count=0,orbits=[],marks=new Uint8Array(1<<21);
 for(let m=(1<<11)-1;m<1<<21;){if(!L.some(l=>(l&m)===l)){
   count++;if(!marks[m]){const q=[m];marks[m]=orbits.length+1;for(let k=0;k<q.length;k++)for(const g of G){const w=act(q[k],g);if(!marks[w]){marks[w]=marks[m];q.push(w);}}
   let spec=[0,0,0,0,0];for(const l of L)spec[pop(l&m)]++;
   const invariant=[0,0,0,0]; for(const x of q)if(act(x,frob)===x)invariant[(pop(x&F)-1)/2]++; orbits.push({invariant,rep:m,size:q.length,spec,frob:act(m,frob)});}
  }
  let c=m&-m,r=m+c;m=(((r^m)>>>2)/c)|r;
 }
 return {count,n:orbits.length,orbits:orbits.map((v,i)=>({...v,frob:marks[v.frob]-1})),countsBy4:[0,1,2,3,4,5,6,7,8,9,10].map(k=>orbits.filter(x=>x.spec[4]===k).reduce((a,x)=>a+x.size,0))};
};
const z=census();
if(z.count!==198408||z.n!==10||z.orbits.some((x,i)=>x.frob!==i)||z.orbits.filter(x=>!x.invariant.some(Boolean)).map(x=>x.rep).join()!=='26606')throw Error('census');
console.log(z.orbits);
```
