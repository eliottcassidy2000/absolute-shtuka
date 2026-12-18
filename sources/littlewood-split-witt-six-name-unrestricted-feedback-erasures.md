# The six-name feedback budgets are 4, 5 and 7 with 0, 1 and 2 erasures

For the full named split tree, with flagged erasures and no quartet rereads, the unrestricted adaptive read budgets are exactly **4 clean, 5 with one erasure, and 7 with two erasures**. The one-erasure result improves both the [unrestricted fixed budget six](littlewood-split-witt-six-name-clean-and-erasure-bank-orbits.md) and the [common-anchor adaptive budget six](split-witt-six-name-adaptive-anchor-erasures.md). Two erasures save nothing over the common-anchor adaptive optimum seven. These are local signed-quartet reports, not only the three-read scalar proxy.

## Arbitrary-depth certificate for five reads

There are 236 possible split supports on six named leaves, obtained by taking any set of compatible nontrivial splits (zero length edges omitted). A signed quartet report has four shapes: zero, or a positive length on one of three pairings. For any support its report shapes are independent of actual positive edge lengths, since compatible edges in a tree cannot give competing pairings on one quartet.

A feedback state retains all supports with matching report shapes, the queries attempted, and the queries actually returned. A branch may stop as soon as for **every pair of remaining supports, including a support with itself**, the returned scalar rows have full column rank on their union of splits. Then no two choices of tree and arbitrary positive lengths can give the same actual reports: put their difference in that union and use full rank. The final decoder tries each surviving topology and solves its exact linear equations, retaining positive lengths. It is important that erased queries are removed from the future menu but not added to the rank test.

The replay below finds a strategy of depth five with one erasure under this sufficient rank test, starting with the complement of pair 01. The choice of which quartet to request depends **only on report shapes and the flagged erasure**, not the return magnitudes. Rank nine of the full ambient register is not needed on a branch. For two erasures we use the [seven-read common-anchor strategy](split-witt-six-name-adaptive-anchor-erasures.md), whose linear decoding also applies to trees.

## Actual-tree lower bounds

For at least five with one erasure, the adversary can erase the first request, leaving the [clean lower bound four](split-witt-six-mark-adaptive-four-named-tree.md). The replay also recovers the clean lower bound on just unit-depth trees. For two erasures the analogous argument only gives six, but six actually fails on the same 236 unit-depth trees. Use the full returned magnitudes in the lower search, not merely report shapes. For a proposed query, every nonempty exact-answer class and the erased branch must be solvable within the leftover budget. Queries constant on the candidates cannot help. Thus failing this search rules out even strategies using arbitrary arithmetic of past readings. These unit trees can all be realized over any residue field of size at least seven.

## Replay (JavaScript)

The finite-field ranks are only used as sufficient certificates: full rank mod 101 implies full rank over Q, where recovery takes place.
```js

const n=6,pairs=[],qs=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
for(const [i,j] of pairs)qs.push(Array.from({length:n},(_,k)=>k).filter(k=>k!==i&&k!==j));
const splits=Array.from({length:64},(_,i)=>i).filter(i=>!(i&1)&&i.toString(2).replaceAll("0","").length>=2&&i.toString(2).replaceAll("0","").length<=4);
function cv(s){return qs.map(([a,b,c,d])=>{let [A,B,C,D]=[a,b,c,d].map(j=>(s>>j)&1);let u=(A^B)+(C^D),v=(A^C)+(B^D),w=(A^D)+(B^C);return [(u-w)/2,(v-w)/2];});}
const cols=splits.map(cv);
const comp=(a,b)=>!(a&b)||!(a&~b)||!(~a&b);
const P=[];for(let i=0;i<splits.length;i++)for(let j=i+1;j<splits.length;j++)if(comp(splits[i],splits[j]))P.push([i,j]);
const trees=[[],...splits.map((_,i)=>[i]),...P];for(let [i,j] of P)for(let k=j+1;k<splits.length;k++)if(comp(splits[i],splits[k])&&comp(splits[j],splits[k]))trees.push([i,j,k]);

let shadow=new Map;for(let [idx,t] of trees.entries()){let v=qs.map((_,j)=>t.reduce((acc,k)=>[acc[0]+cols[k][j][0],acc[1]+cols[k][j][1]],[0,0]));shadow.set(idx,v);}


const vs=Array.from(shadow.values());const groups=qs.map((_,j)=>{const G=new Map;for(let i=0;i<vs.length;i++){let s=vs[i][j].join(",");G.set(s,(G.get(s)??0n)|(1n<<BigInt(i)));}return [...G.values()];});
const all=(1n<<BigInt(vs.length))-1n;let cert=[];
function solve(K,E){let memo=new Map();function go(X,used,L,e){
 if((X&(X-1n))===0n)return 0;if(L===0)return -1;const key=X.toString(36)+"/"+used+"/"+L+"/"+e;
 if(memo.has(key))return memo.get(key);memo.set(key,-1);
 for(let j=0;j<15;j++)if(!(used>>j&1)){
  let bins=groups[j].map(g=>X&g).filter(g=>g);if(bins.length<2)continue;
  if(e&&go(X,used|(1<<j),L-1,e-1)<0)continue;
  if(bins.every(b=>go(b,used|(1<<j),L-1,e)>=0)){memo.set(key,j+1);return j+1;}
 }
 return -1;
}
let x=go(all,0,K,E);return [K,E,x,memo.size];}

if(solve(3,0)[2]!==-1||solve(6,2)[2]!==-1)throw Error("lower certificate");

const T=trees.map((s)=>qs.map((_,j)=>{let v=s.reduce((a,k)=>[a[0]+cols[k][j][0],a[1]+cols[k][j][1]],[0,0]);return v.map(Math.sign).join(",");}));
const memoRank=new Map();function rank(M,J){let A=[];for(let q=0;q<15;q++)if(M>>q&1){for(let t=0;t<2;t++)A.push(J.map(i=>cols[i][q][t]));}let r=0;const p=101;for(let j=0;j<J.length&&r<A.length;j++){let i=r;while(i<A.length&&A[i][j]===0)i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let d=A[r][j],u=1;while(((u*d%p)+p)%p!==1)u++;for(let k=r+1;k<A.length;k++){let f=A[k][j]*u;for(let l=j;l<J.length;l++)A[k][l]=((A[k][l]-f*A[r][l])%p+p)%p;}r++;}return r;}
function go(c,d,L,e,cert,force=[],used=d){
const key=c.join(',')+':'+d+':'+used+':'+L+':'+e+':'+force.join(',');if(cert.has(key))return cert.get(key);
let good=true; outer:for(let i=0;i<c.length;i++)for(let j=0;j<=i;j++){const J=[...new Set([...trees[c[i]],...trees[c[j]]])].sort((a,b)=>a-b), key=d+':'+J.join(',');if(!memoRank.has(key))memoRank.set(key,rank(d,J)===J.length);if(!memoRank.get(key)){good=false;break outer;}}
if(good){cert.set(key,0);return 0;}if(!L)return -1;

for(let q=0;q<15;q++)if(!(used>>q&1)&&(!force.length||force[0]===q)){
const C=new Map;for(let i of c){const s=T[i][q];if(!C.has(s))C.set(s,[]);C.get(s).push(i);}
if(e&&go(c,d,L-1,e-1,cert,force.slice(1),used|1<<q)<0)continue;
if([...C.values()].every(b=>go(b,d|1<<q,L-1,e,cert,force.slice(1),used|1<<q)>=0)){cert.set(key,q+1);return q+1;}
}return -1;}
const c=trees.map((_,i)=>i);const idx=(a,b)=>pairs.findIndex(t=>t[0]===a&&t[1]===b);
const result=[...[[4,0],[5,1]].map(([L,e])=>{let map=new Map;return [L,e,go(c,0,L,e,map,[idx(0,1)]),map.size];})];

if(result.some(r=>r[2]<0))throw Error("upper certificate");
```
