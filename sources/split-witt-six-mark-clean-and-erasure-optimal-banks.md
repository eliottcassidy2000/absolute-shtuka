# Five clean reports and six with one erasure for six marked points

Recovering the **named split depth tree** of six marks requires five fixed clean signed quartet reports at any prime p>=7. Six are necessary and sufficient if one can be erased. There are 1,332 optimal clean banks and 60 optimal one-erasure banks on the named six-point set. These complete the [distance 3–6 budget table](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c3906bc307ca3a8270e4d46abffac842c74a57d/sources/split-witt-six-mark-optimal-noisy-quartet-banks.md). They do not contradict the [three-read proxy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a068682631b75b2be80ccf933bcfff48d97e3806/sources/frobenius-witt-six-mark-three-quartet-proxy.md), which need not recover the named tree, or the [common-anchor budget](https://github.com/eliottcassidy2000/math/blob/6e9bc985b9012bdfa91b9fdd00923cab42e43f60/research/weil-single-anchor-quartet-optimal-clean-and-six-fault-banks.md), which imposes a restriction on the banks.

## Certificates in both directions

The linear quartet difference map on 15 pair weights has a six-dimensional vertex-gauge kernel. Rank nine over F_101 therefore certifies rank nine over Q, and hence reconstructibility for arbitrary depths. No negative conclusion is drawn from a rank deficit modulo 101.

For lower bounds, root the tree at a named leaf. Nontrivial splits are subsets of sizes 2,3,4 of the other five labels, and compatible subsets are nested or disjoint. Enumerate every laminar subfamily and give each split length 1 or 2. This gives 1,311 distinct named weighted trees including the star. They are actual p-adic examples: use residue digits with distinct siblings, possible for p>=7, repeat a common digit along an edge of length two, and place the root label in a separate residue. For any quartet all its 2+2 edges pick the same pairing, so a report is encoded by that pairing and their summed length, equivalent to the two signed valuations. Distinct enumerated trees with agreeing kept reports prove noninjectivity.

The replay checks all size-four and size-five banks. Each size-four bank has two colliding witnesses. At size five, exactly the rank-nine banks pass the finite collision test. Thus both certificates agree on the complete size-five classification. A size-six bank corrects one erasure exactly when all its size-five sub-banks are in the clean list. The size-four obstruction rules out five reads with one erasure. This is a local readout theorem, not an arithmetic gluing result.

## Standalone JavaScript replay

```js
const es=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)es.push((1<<i)|(1<<j));
const Q=es.map(f=>Array.from({length:6},(_,i)=>i).filter(i=>!(f>>i&1)));
const basis=Q.map(([a,b,c,d])=>[[[a,c],[b,d],[a,b],[c,d]],[[a,d],[b,c],[a,b],[c,d]]].map(r=>{const A=Array(15).fill(0);r.forEach(([i,j],k)=>A[es.indexOf((1<<i)|(1<<j))]=k<2?1:100);return A;}));
const inverse=[0];for(let z=1;z<101;z++)for(let w=1;w<101;w++)if(z*w%101===1){inverse[z]=w;break;}
const rank=(M)=>{const B=[];for(let s=0;s<15;s++)if(M>>s&1)for(const R of basis[s]){const a=[...R];for(let j=0;j<15;j++)if(a[j]){const b=B[j];if(!b){B[j]=a.map(x=>x*inverse[a[j]]%101);break;}const k=a[j];for(let i=j;i<15;i++)a[i]=(a[i]-k*b[i]+10100)%101;}}return B.filter(Boolean).length;};
const pop=new Uint8Array(1<<15), rk=new Uint8Array(1<<15);
for(let M=1;M<pop.length;M++)pop[M]=pop[M>>1]+(M&1),rk[M]=rank(M);

const S=Array.from({length:31},(_,v)=>v).filter(v=>pop[v]>=2&&pop[v]<=4);
const sy=S.map(s=>Q.map(q=>{const z=q.map(i=>(s>>i)&1);if(z.reduce((a,b)=>a+b)!==2)return 0;
return z[0]===z[1]?1:z[0]===z[2]?2:3;}));
const data=[];
function gen(first,T,B) {data.push(B);for(let i=first;i<S.length;i++)if(T.every(a=>!(a&S[i])||(a&S[i])===a||(a&S[i])===S[i]))for(let len=1;len<=2;len++)gen(i+1,[...T,S[i]],B.map((x,j)=>sy[i][j]?((sy[i][j]<<3)+(x&7)+len):x));}
gen(0,[],Array(15).fill(0));
const injective=(M)=>{const inds=Q.map((_,i)=>i).filter(i=>M>>i&1),seen=new Set();for(const B of data){const sig=inds.reduce((v,i)=>v*32+B[i],0);if(seen.has(sig))return false;seen.add(sig);}return true;};
let mismatch=[],count=[0,0,0],good=new Uint8Array(32768);
for(let M=0;M<32768;M++)if(pop[M]===4||pop[M]===5){good[M]=injective(M);count[pop[M]-4]+=good[M];if(Boolean(good[M])!==(rk[M]===9))mismatch.push(M);}
for(let M=0;M<32768;M++)if(pop[M]===6&&Q.every((_,i)=>!(M>>i&1)||good[M^(1<<i)]))count[2]++;
if(data.length!==1311 || count.join(',')!=='0,1332,60' || mismatch.length) throw Error('bad replay');
```
