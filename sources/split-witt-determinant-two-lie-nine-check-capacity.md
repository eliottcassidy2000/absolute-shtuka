# Nine adaptive prime checks correct two lies through exactly 22 determinant bits

The [fourteen-bit obstruction and strategy](https://github.com/eliottcassidy2000/math/blob/17d5c7d88ca036f98ce75684c98828d3f5a9390d/research/riemann-witt-fourteen-determinant-bits-two-lie-obstruction.md) locates the first dimension at which eight fresh parity checks fail. The other endpoint is now exact: **nine fresh checks correct two lies for every native dimension 14 through 22, and cannot do so at 23.** These are feedback parity checks, physically realizable by fresh primes as in the [eight-bit construction](./split-witt-eight-determinant-bits-two-lie-feedback.md).

Given n native reports and r parity questions left, a fixed native transcript has 1, n, and binom(n,2) candidate words that have used respectively zero, one, and two lies. The required number of distinct leaf transcripts after r questions is at least
```
1+r+binom(r,2)+n(r+1)+binom(n,2).
```
At n=23 and r=9 this is 529>512. The obstruction at fourteen rules out eight questions at every larger dimension by monotonicity: known extra coordinates can be padded with truthful zeros, which can only restrict the adversary. The same padding argument shows that a successful strategy at 22 works for all smaller dimensions.

For n=22 the replay below finds and checks a strategy with nine questions. Its first parity is mask 4095 (the first twelve native bits); 493 candidate-state entries suffice to find it in the deterministic replay. No exponential enumeration of all 2^22 native words is needed: after translating the reported native word to zero, initialize only the zero vector, unit vectors, and pairs. When generating a parity, coordinates with identical query history can be permuted, because the native lie count depends only on Hamming weight. Every retained branch must remain decodable even if the parity answer is a lie. Every internal node in a found strategy has separately verified successful children; the weighted volume pruning supplies only a necessary bound, never a surrogate for recovery.

```js
const n=22,max=1<<n,A=[0];
function par(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996 >>> (x&15))&1;}
for(let i=0;i<n;i++){
 A.push(3*(1<<i)+1);
 for(let j=i+1;j<n;j++)A.push(3*((1<<i)|(1<<j))+2);
}
A.sort((a,b)=>a-b);
const W=Array.from({length:32},(_,r)=>[1+r+r*(r-1)/2,1+r,1]),memo=new Map();
function go(a,r,cs){
 if(a.length<=1)return 0;if(!r)return -1;
 const sum=a.reduce((s,z)=>s+W[r][z%3],0);if(sum>2**r)return -1;
 const key=r+":"+a.join(",");if(memo.has(key))return memo.get(key);
 const ops=[],seen=new Set(),w=W[r-1],xs=a.map(z=>z/3|0),js=a.map(z=>z%3);
 function walk(i,m){
  if(i<cs.length){for(let q=0,j=cs[i];;){walk(i+1,m|q);if(!j)break;const b=j&-j;q|=b;j^=b;}return;}
  if(!m)return;
  let y=0,k="",u=par(m&xs[0]);
  for(let i=0;i<xs.length;i++){const b=par(m&xs[i])^u,j=js[i];y+=b?w[j]:w[j+1]??0;k+=b;}
  if(Math.max(y,sum-y)>2**(r-1)||seen.has(k))return;
  seen.add(k);ops.push([m,y]);
 }
 walk(0,0);ops.sort((a,b)=>Math.abs(2*a[1]-sum)-Math.abs(2*b[1]-sum));
 for(const [m] of ops){
  const p=[],q=[],cc=cs.flatMap(c=>[c&m,c&~m].filter(Boolean));
  for(let z of a){const [u,v]=par(m&(z/3|0))?[q,p]:[p,q];u.push(z);if(z%3<2)v.push(z+1);}
  const [x,y]=p.length<q.length?[q,p]:[p,q];
  if(go(x,r-1,cc)>=0&&go(y,r-1,cc)>=0){memo.set(key,m);return m;}
 }
 memo.set(key,-1);return -1;
}
if(go(A,9,[max-1])!==4095||memo.size!==493)throw Error("strategy replay");
```

The nine-check capacity concerns only the determinant squareclass. It neither corrects unknown prime support nor glues the full local frames.
