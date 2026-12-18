# Five clean quartets; six with one erasure

This completes the low-distance end of the [six-name noisy table](split-witt-six-mark-optimal-noisy-quartet-banks.md) for fixed distinct reports with no common-anchor constraint. **Five** quartets recover the full signed register; **six** withstand one erased quartet. There are 1,332 optimal labelled clean banks and 60 optimal labelled one-erasure banks. The latter are exactly the hexagons in the graph of complementary pairs. The lower bounds apply to actual split data at every p≥7, not just formal edge arrays.

## Why the six-read answer is a hexagon

As in the noisy analysis, deleting any pair of vertices from the complementary graph must leave at least two edges, or an isolated collision of that pair is hidden by the erasure. With six edges total, this forces max degree two. For a vertex of degree 3, its three neighbors can have degree at most two and its two nonneighbors at most one, so the degree sum is at most 11 instead of 12. Degree 4 or 5 is likewise impossible from the same constraint. Thus every degree is two. Two disjoint triangles fail even cleanly: the triple split whose sides are those triangles has no 2|2 witness among their complementary quartets. On a hexagon, all one-edge deletions are equivalent, and the replay checks rank nine for every corresponding puncture. Rank nine recovers the full linear signed register, hence also the actual tree.

## The five clean orbits

In the same complementary graph, the five successful isomorphism types are:
- a triangle with a two-edge tail and an isolated vertex;
- the three-legged tree with lengths 1,2,2;
- a triangle with one leaf, plus a disjoint edge;
- a pentagon and an isolated vertex;
- a six-vertex path.

Their labelled multiplicities are 360,360,180,72,360. The replay checks every size-four bank already fails on two unit-depth trees. It also finds a unit-depth collision for every size-five bank outside the table, and a rank-nine certificate for all the listed banks. For these lower checks, enumerate compatible internal splits (at most three), each assigned length one. All such trees are realizable by nesting residue digits with distinct digit choices at each branch: p≥7 accommodates even the full six-way star. The upper check is over the rationals: rank nine mod 101 implies rank at least nine over Q; nine is the full register dimension `binom(6,2)−6` after subtracting the vertex gauges. The split columns span that quotient because pair splits give the individual edge coordinates modulo gauges.

## Replay (JavaScript)

Complementary edges use lexicographic order. The first clean and one-erasure choices are masks 617 and 1880.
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
let masks=new Map;for(let i=0;i<trees.length;i++)for(let j=i+1;j<trees.length;j++){let m=0;for(let k=0;k<qs.length;k++){const x=shadow.get(i)[k],y=shadow.get(j)[k];if(x[0]!==y[0]||x[1]!==y[1])m|=1<<k;}if(m&&!masks.has(m))masks.set(m,[i,j]);}
const pop=M=>{let n=0;while(M){n++;M&=M-1;}return n;};
let best=[0,16,16], ct=[0,0,0],wit=[0,0,0];for(let M=1;M<(1<<15);M++){let k=pop(M);if(k>Math.max(best[1],best[2]))continue;let d=2;for(let m of masks.keys()){d=Math.min(d,pop(M&m));if(!d)break;}for(let i=1;i<=d;i++){if(k<best[i]){best[i]=k;ct[i]=0;wit[i]=M;}if(k===best[i])ct[i]++;}}

function rank(M){let A=[];for(let q=0;q<15;q++)if(M>>q&1){for(let t=0;t<2;t++)A.push(cols.map(c=>c[q][t]));}let r=0;const p=101;for(let j=0;j<cols.length&&r<A.length;j++){let i=r;while(i<A.length&&A[i][j]===0)i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let d=A[r][j],u=1;while(((u*d%p)+p)%p!==1)u++;for(let k=r+1;k<A.length;k++){let f=A[k][j]*u;for(let l=j;l<cols.length;l++)A[k][l]=((A[k][l]-f*A[r][l])%p+p)%p;}r++;}return r;}
const ok1=[],ok2=[];for(let m=0;m<32768;m++){if(pop(m)===5&&rank(m)===9)ok1.push(m);if(pop(m)===6&&Array.from({length:15},(_,j)=>j).every(j=>!(m>>j&1)||rank(m^(1<<j))===9))ok2.push(m);}

if(splits.length!==25||trees.length!==236||masks.size!==787)throw Error("tree test");
if(String(best.slice(1))!=="5,6"||String(ct.slice(1))!=="1332,60")throw Error("lower replay");
if(ok1.length!==1332||ok2.length!==60||ok1[0]!==617||ok2[0]!==1880)throw Error("rank replay");
```

The classification is for the local signed quartet register, not the smaller forest proxy or arithmetic gluing.
