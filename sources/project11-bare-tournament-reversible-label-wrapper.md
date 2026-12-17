# Recover the binary Project 11 return from a bare tournament

The [binary Horner transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bb59d6daf6701adc3b4dc7cd0d6b34c5f35f002/sources/project11-binary-tournament-horner-integral-transport.md) needs a route and contrast pairs. The [starting-shore-free determinant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/704d3ccfad9e28c15d97f7331fc9a1b8f22c5447/sources/project11-binary-return-determinant-without-base-shore.md) still needs its forward mask and pairs. Here an unweighted wrapper makes all these data intrinsic, without changing any core arc. This gives an invariant on a designated family of **expanded** bare tournaments, not on the unmodified core and not the terminal Witt witness.

## A reversible wrapper for an arbitrary labelled core

Take any tournament on an even number N≥4 of vertices q_0,…,q_(N−1). Put k=ceil(log₂ N) and K=k+1. The wrapper adds K tag vertices and a guard of N+1 vertices, for total order 2N+k+2. Reserve any N/2-bit header.

1. The guard is an odd regular tournament, for instance orient a cyclic interval of forward distances 1,…,N/2. The core beats every guard vertex; the guard beats every tag.
2. The tags form a transitive tournament, with the first tag beating all the later tags.
3. For each core vertex in the first half, incidences from the first k tags are its k-bit integer address, with 1 meaning the tag beats the vertex. Give the paired vertex in the second half the bitwise complement. Incidences from the last tag are a header bit and its complement in the two halves.

Every tag beats exactly N/2 core vertices. Its total score is one of N/2,…,N/2+K−1, increasing exactly with its transitive rank. Every guard score equals N/2+K. Every core score is at least N+1, strictly greater than the guard score because K≤N/2+1 for N≥4 even. Thus just the score distinguishes the three sets and orders all tags. From total order, N is unique since 2N+ceil(log₂ N)+2 is strictly increasing. The high address bit distinguishes the halves: for a first-half index i<N/2≤2^(k−1) it is zero, for its complement it is one. Invert it when needed, then read the remaining indexed bits and the last tag's header. This recovers the original **ordered adjacency matrix**, not just the isomorphism class. Reading cores of two isomorphic wrappers must yield the same ordered matrix and header.

The k address tags are information-theoretically minimal for an incidence-only address scheme on N points, since k−1 binary incidences allow fewer than N addresses. This is not a lower bound on all possible tournament wrappers. The N+1 guard vertices carry no labels; their role is to separate score ranges independently of how the input arcs are completed.

## Project 11 application

Use the Horner core in published order: the four signs of each coordinate consecutively, the D-coordinate shore first, and subsequent 2D-coordinate shores along the route. Its order is N=(8L+12)D≥20. Write D in the first k header bits, filling the remaining bits with zeros (k≤N/2); then N and D recover L. The previously marked coordinates, cyclic order and ordered route are now determined by the bare adjacency. Take the signed return in that recovered chart, producing C itself over Z; reducing the identity preserves it at every prime, including 2. This does not require an ordinary trace of the whole wrapper. The whole-wrapper vertex bound is 2(8L+12)D+ceil(log₂((8L+12)D))+2. The degree and all companion traces become isomorphism invariants of the expanded boards, so the fixed-product toll and directional Smith read follow without marked inputs to the decoder.

## Three archive comparisons

* [Toothpick extension diagrams](https://github.com/eliottcassidy2000/math/blob/2c19427d3b656a2df6f8338b4cb73e54410ec5d3/05-knowledge/results/toothpick_grammar_creators_20261116/TOOTHPICK.md): one-vertex extensions branch by adjacency words but identification can collapse contacts. Here complementary words made legible by their tag scores keep every address.
* [Golay centroid singleton](https://github.com/eliottcassidy2000/math/blob/2c19427d3b656a2df6f8338b4cb73e54410ec5d3/05-knowledge/results/littlewood_golay_centroid_stabilizer_and_paley_tetrahedral_seams_20261212.md): the XOR recovers a coordinate mark from within its entire cell. The wrapper uses a different intrinsic recovery, via ordered score and then incidence, with no claim of Golay equivalence.
* [The unmarked middle-cut deck](https://github.com/eliottcassidy2000/math/blob/2c19427d3b656a2df6f8338b4cb73e54410ec5d3/research/tournament-parity-unmarked-expected-deck.md): forgetting the partition gives an expectation identity under a random completion. Here the role of extra vertices is exactly to avoid any expectation or assumption about the arbitrary core completion.

## Relabeling replay

364 cases (even N=20,…,200, four core completions and random relabelings each). The exact recovery proof covers every completion, not just this replay.

```js
let seed=3456789;
const rng=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
const M=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
function wrap(N,bits,core){
 const k=Math.ceil(Math.log2(N)),K=k+1,n=2*N+K+1, B=N+K, A=M(n,()=>0);
 const arc=(i,j,z)=>(A[i][j]=z,A[j][i]=1-z);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)arc(i,j,core[i][j]);
 for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)arc(N+i,N+j,1);
 for(let i=0;i<=N;i++)for(let j=i+1;j<=N;j++)arc(B+i,B+j,+(j-i<=N/2));
 for(let i=0;i<N;i++)for(let j=0;j<=N;j++)arc(i,B+j,1);
 for(let i=0;i<K;i++)for(let j=0;j<=N;j++)arc(B+j,N+i,1);
 for(let i=0;i<N;i++)for(let j=0;j<K;j++){
  const z=j<k?((i%(N/2)>>j)&1):bits[i%(N/2)];
  arc(N+j,i,z^(+(i>=N/2)));
 }
 return A
}
function read(A){
 const n=A.length;let N=2;
 while(2*N+Math.ceil(Math.log2(N))+2<n)N+=2;
 if(2*N+Math.ceil(Math.log2(N))+2!==n)throw Error("size");
 const k=Math.ceil(Math.log2(N)),K=k+1,d=A.map(row=>row.reduce((a,b)=>a+b,0)),
 core=[],tags=[];
 d.forEach((v,i)=>{if(v>N/2+K)core.push(i);if(v<N/2+K)tags.push(i)});
 tags.sort((a,b)=>d[b]-d[a]);
 const by=[];
 for(const i of core){
  let x=0;for(let b=0;b<k;b++)x+=A[tags[b]][i]<<b;
  const half=(x>>(k-1))&1;
  if(half)x^=(1<<k)-1;
  by[x+half*N/2]=i;
 }
 return [by.map(i=>by.map(j=>A[i][j])),by.slice(0,N/2).map(i=>A[tags[k]][i])]
}
for(let N=20;N<=200;N+=2)for(let rep=0;rep<4;rep++){
 const C=M(N,()=>0);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){C[i][j]=rep===0?1:(rng(4096)>>8)&1;C[j][i]=1-C[i][j]}
 const bits=Array.from({length:N/2},()=>((rng(4096)>>7)&1));
 const W=wrap(N,bits,C),P=W.map((_,i)=>i);
 for(let i=P.length-1;i>=1;i--){const j=rng(i+1);[P[i],P[j]]=[P[j],P[i]]}
 const [C1,bits1]=read(P.map(i=>P.map(j=>W[i][j])));
 if(JSON.stringify(C)!==JSON.stringify(C1)||String(bits)!==String(bits1))throw Error(N)
}
```
