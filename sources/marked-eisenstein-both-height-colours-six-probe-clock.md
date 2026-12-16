# Both marked Eisenstein height events in six monotone probes

Use one probe at a depth to report the trit: scalar norm-three win, projective basis costs more than triple the shortest vector, or neither. These are opposite arcs on the common 60-degree phase circle by the [joint height and coordinate audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa9bbfc585247a7c4fc8e5f411bfd9b51abe049f/sources/marked-eisenstein-joint-rational-projective-height-gap.md). This is the two-output **both colours** task, not the [at least one colour](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a744f7a6982ef16c20f38b38c7ef346b85e8c26a/sources/bombieri-lang-eisenstein-half-turn-two-colour-phase-cover.md) task. At every noninitial test raise exactly one of the two precisions by one.

**Exact worst-case budget: six tests, even if adaptive.** Among fixed schedules the three optima, with B=349 and 7 denoting a depth step at 7, are 77B77, 7B77B and B77B7. Those are the same schedules as for a scalar win alone in the [one-colour result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e84eb42064d864b25943878d60471cfb7447c300/sources/littlewood-eisenstein-mixed-depth-six-read-winning-shell.md). In fact any fixed bank covering one of the antipodal arcs at some tested offset covers the other at some tested offset, by translating all possible initial phases half a turn; this does not say the two hits occur at the same offset. For feedback the one-colour lower bound does not automatically apply since the second colour supplies information. The trit-state replay below proves the five-test impossibility with that information available.

For a uniform initial phase, optimizing the **time to finish both** changes the mean. With the six-test cap the best fixed mean is approximately 4.120273 (77B77); the best feedback mean is approximately 3.941594. The other two fixed six-test means are 4.502759 and 4.599401. Stopping is immediate once both colours have appeared.

## Exact state replay and angular integration

At horizon H (number of steps after the initial test), pull back the four colour endpoints by all step offsets i+j≤H. The two sets in the sector coordinates D/A are (3/4,1) and (2/7,1/2). Multiplication by the conjugate of (2−ω)^i(20+3ω)^j and unit reduction gives an exact direction. Sort by rational slope and use the mediant direction to label each open arc. Boundary coincidences never occur for actual named depths N+M>0: the boundary norms are 13, 1, 39 and 3 times integer squares, with the norm-one case excluded by the two split valuations.

Represent phases consistent with a transcript by a bitset and carry a two-bit record of colours already seen. Reading at (i,j) intersects the bitset with each of the three reply masks. A successful policy needs a succeeding child for *each* nonempty branch if neither hitting both nor already done; choose one of the two successor depths independently in each branch. All updates and the complete five/six-test feasibility checks are exact integers.

For the mean, weight the same arc cells by their angles divided by π/3. The unnormalized cost recurrence adds the current phase set's mass for its test; on each nonterminal reply add the smaller of the two successor costs. A branch exceeding the six-test budget has infinite cost. This uses no prime-occurrence assumptions. The numerical mean evaluation in the replay uses ordinary trigonometric approximations; the feasibility and the lists of all worst-case-optimal fixed schedules do not. The same phase integration governs asymptotic averages from the irrational-angle depth rails.

```js

function clock(T){
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],con=([a,b])=>[a-b,-b];
const one=[1n,0n], unit=[1n,1n];
const rot=a=>{for(let i=0;i<6;i++,a=mul(a,unit))if(a[0]>0n&&a[1]>=0n&&a[1]<a[0])return a;throw Error("rotate");};
const cmp=([a,b],[c,d])=>b*c-d*a, sign=x=>x>0n?1:x<0n?-1:0;
const shifts=Array.from({length:T+1},()=>[]), cut=[[1n,0n],[1n,1n]];
for(let i=0;i<=T;i++)for(let j=0;i+j<=T;j++){
const p=i?mul(shifts[i-1][j],[2n,-1n]):j?mul(shifts[i][j-1],[20n,3n]):one;shifts[i][j]=p;
for(const b of [[4n,3n],[1n,1n],[7n,2n],[2n,1n]])cut.push(rot(mul(b,con(p))));}
cut.sort((a,b)=>sign(cmp(a,b)));
const c=cut.filter((p,i)=>!i||cmp(p,cut[i-1])!==0n);
const test=c.slice(1).map(([a,b],i)=>[a+c[i][0],b+c[i][1]]);
const full=(1n<<BigInt(test.length))-1n;
const V=shifts.map(row=>row.map(p=>{const m=[0n,0n,0n];test.forEach((q,i)=>{
const [A,D]=rot(mul(p,q));const z=4n*D>3n*A?1:(7n*D>2n*A&&2n*D<A)?2:0;
m[z]|=1n<<BigInt(i);});return m;}));
let calls=0;
function adaptive(cap){
const memo=new Map();
function prior(i,j,u,state){
if(!u||state===3)return true;
const k=i+","+j+","+state+","+u;if(memo.has(k))return memo.get(k);
calls++;
let ok=true;
for(let o=0;o<3&&ok;o++){
const v=u&V[i][j][o],next=state|o;if(!v||next===3)continue;
if(i+j===cap||!(prior(i+1,j,v,next)||prior(i,j+1,v,next)))ok=false;}
memo.set(k,ok);return ok;}
return [prior(0,0,full,0),memo.size];}
function fixed(cap){
let N=0,first;
function f(i,j,w,z,s){
w|=V[i][j][1];z|=V[i][j][2];
if((w&z)===full){N+=2**(cap-i-j);first??=s;return;}
if(i+j===cap)return;f(i+1,j,w,z,s+"7");f(i,j+1,w,z,s+"B");}
f(0,0,0n,0n,"");return [N,first];}

const phi=([a,b])=>Math.atan2(Math.sqrt(3)*Number(b),Number(2n*a-b));
const lens=c.slice(1).map((v,i)=>(phi(v)-phi(c[i]))*3/Math.PI);
const sums=new Map();
function mass(u){if(sums.has(u))return sums.get(u);let h=0;lens.forEach((z,i)=>{if(u&(1n<<BigInt(i)))h+=z;});sums.set(u,h);return h;}
const optimal={};
function avg(i,j,u,state,cap,memo){
if(!u||state===3)return 0;
const key=i+","+j+","+state+","+u;if(memo.has(key))return memo.get(key);
let val=mass(u);
for(let k=0;k<3;k++){const v=u&V[i][j][k],nx=state|k;if(!v||nx===3)continue;
 if(i+j===cap)return Infinity;
 const z=Math.min(avg(i+1,j,v,nx,cap,memo),avg(i,j+1,v,nx,cap,memo));if(!Number.isFinite(z))return z;val+=z;
}
memo.set(key,val);return val;}
let fixedBest=Infinity, hist=null, sched=null, words=[];
function fixedAvg(i,j,path,ss,cap){
ss.push(V[i][j]);
if(i+j===cap){
const h=Array(cap+1).fill(0),W=new Set();for(let x=0;x<test.length;x++){
const b=1n<<BigInt(x);let t=0,z=0,w="";for(const m of ss){const a=(m[1]&b)?1:(m[2]&b)?2:0;w+=a;t++;z|=a;if(z===3)break;}
if(z!==3){ss.pop();return;}h[t-1]+=lens[x];W.add(w);
}
const mean=h.reduce((q,v,i)=>q+v*(i+1),0);words.push([path,mean,W.size,h]);if(mean<fixedBest){fixedBest=mean;hist=h;sched=path;}
}else{fixedAvg(i+1,j,path+"7",ss,cap);fixedAvg(i,j+1,path+"B",ss,cap);}ss.pop();}
fixedAvg(0,0,"",[],5);
const best=avg(0,0,full,0,5,new Map());
const jointAvg={fixedBest,hist,sched,words,best};
const results=Array.from({length:T+1},(_,i)=>[i+1,adaptive(i),fixed(i)]);
return {results,arcs:test.length,calls,jointAvg};}
console.log(clock(6));
```
