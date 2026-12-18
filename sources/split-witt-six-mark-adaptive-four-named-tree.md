# Four adaptive signed quartets recover the named six-mark tree

The exact worst-case clean budget is **four adaptive reports**, versus [five fixed](https://github.com/eliottcassidy2000/absolute-shtuka/blob/99b01df608dd22d427ad579336103be39c5c1613/sources/split-witt-six-mark-clean-and-erasure-optimal-banks.md). The upper bound works at arbitrary depth; the lower bound already holds when all positive lengths are one or two, at every p>=7.

## Why only one follow-up is needed

As in the [three-report proxy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a068682631b75b2be80ccf933bcfff48d97e3806/sources/frobenius-witt-six-mark-three-quartet-proxy.md), partition the names into pairs A,B,C and read AB,BC,CA. Use its x and y readings: x is the length reported with the marked pairing I|J; y is the length reported with one of the two cross matchings. At most one is positive in each report. The proxy proof determines the 3|3 length t, and whether its split cuts each marked pair 1+1 or has occupancies 2,1,0. It also determines each marked-pair length: subtract t from the one affected x if this is the 2,1,0 type, then invert the three pair sums.

* If the 3|3 split has type 2,1,0, its one x-excess locates the split marked pair. Only the choice of which one of its two endpoints lies with either whole pair is unknown. Once that choice is given, each positive y determines its exact unmarked pair and length: only one of the two candidate edges in the matching lies within a side of the 3|3 split. There are at most two trees, so read any quartet on which those two differ.
* Otherwise the 3|3 split is absent or has type 1,1,1. In the latter case the three y bijections identify its sides up to reversal, so subtract its known t from all three y lengths. Each positive remainder is a sum of lengths on the two candidate unmarked pairs specified by the corresponding cross matching. All positive 2|4 pair edges must be disjoint. If there are at least two positive remainders, both candidates cannot be used on any one report: that would exhaust both endpoints on a marked pair shared with another positive report. Thus each report has exactly one positive pair. Its choice forces all neighboring reports' choices by disjointness, and the graph of positive remainder slots is connected (a nonempty two- or three-edge subset of the triangle). Again at most two trees survive.
* If there is only one positive remainder, there can be an arbitrary split of its length between the two candidate pair edges. Read a quartet containing the two endpoints of one candidate and both members of the third marked pair. It sees that candidate but not its complement. After subtracting all known split contributions to the signed report, its length is recovered exactly; the other is determined by the sum. If there is no positive remainder, the tree is already known.

Whenever only two trees remain, full quartet reconstruction ensures a distinguishing quartet; the protocol can simply compare their predicted readings. The fourth read does not presume bounded split lengths.

## Why three adaptive reports fail

This finite certificate uses the 1,311 actual split trees with compatible edges of length 1 or 2 from the fixed-bank argument. At each search node try every not-yet-read quartet and partition the candidates by its signed report. A query succeeds only if *every* answer class can be resolved with the remaining budget. Queries constant on the class cannot help. The replay rules out depth three, with no restriction on how a subsequent quartet depends on earlier reports. The finite witnesses are realizable by residue digits at p>=7.

```js
const es=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)es.push((1<<i)|(1<<j));
const Q=es.map(f=>Array.from({length:6},(_,i)=>i).filter(i=>!(f>>i&1)));
const basis=Q.map(([a,b,c,d])=>[[[a,c],[b,d],[a,b],[c,d]],[[a,d],[b,c],[a,b],[c,d]]].map(r=>{const A=Array(15).fill(0);r.forEach(([i,j],k)=>A[es.indexOf((1<<i)|(1<<j))]=k<2?1:100);return A;}));
const pop=new Uint8Array(32); for(let i=1;i<32;i++)pop[i]=pop[i>>1]+(i&1);
const S=Array.from({length:31},(_,v)=>v).filter(v=>pop[v]>=2&&pop[v]<=4);
const sy=S.map(s=>Q.map(q=>{const z=q.map(i=>(s>>i)&1);if(z.reduce((a,b)=>a+b)!==2)return 0;
return z[0]===z[1]?1:z[0]===z[2]?2:3;}));
const data=[];
function gen(first,T,B) {data.push(B);for(let i=first;i<S.length;i++)if(T.every(a=>!(a&S[i])||(a&S[i])===a||(a&S[i])===S[i]))for(let len=1;len<=2;len++)gen(i+1,[...T,S[i]],B.map((x,j)=>sy[i][j]?((sy[i][j]<<3)+(x&7)+len):x));}
gen(0,[],Array(15).fill(0));

const memo=new Map(),sol=new Map();
function solve(A,M,k){
 if(A.length<=1)return true;if(!k)return false;
 const key=k+":"+M+":"+A.join(",");if(memo.has(key))return memo.get(key);
 for(let j=0;j<15;j++)if(!(M>>j&1)){
  const groups=new Map();for(const i of A){const x=data[i][j];if(!groups.has(x))groups.set(x,[]);groups.get(x).push(i);}
  if(groups.size===1)continue;
  const G=[...groups.values()].sort((a,b)=>b.length-a.length);
  if(G.every(B=>solve(B,M|(1<<j),k-1))){memo.set(key,true);sol.set(key,j);return true;}
 }
 memo.set(key,false);return false;
}
const A=data.map((_,i)=>i);
if(data.length!==1311 || solve(A,0,3)) throw Error('bad replay');
```

This is the local named-tree target, not a protocol for general arithmetic gluing.
