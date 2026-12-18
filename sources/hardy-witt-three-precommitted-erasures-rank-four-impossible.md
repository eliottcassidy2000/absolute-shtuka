# Rank four cannot survive three precommitted erasures, at any bank length

The [eight-name exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10d309043c1b947924023018ee3cfb6096f108f4/sources/hardy-witt-integral-paley-seven-precommitted-two-erasure-split.md) extends to **all bank lengths**, even modulo two. Thus the smallest positive rank that can withstand three precommitted erasures over F₂ is **8**, attained on 15 names by the [cyclic trace construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fb50e260305f05d706118849ca4d40ae6f8835c/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md). In particular no rank-four integral bank can work. We make no assertion here about rank twelve or an integral rank-eight construction.

## Compress arbitrary length to one finite, auditable calculation

Normalize a precommitted bank to AC=I₄ by a change of basis for the four outputs. Each name i is a pair (a_i,c_i) of a column and a row of length four, contributing rank-one matrix a_i c_i to AC. Put an arc i→j when c_i a_j=1. The [precommitted parity criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) says there must be no loops, directed 2-cycles, or directed triangles.

1. Remove zero-factor names and delete identical pair types two at a time. Their contributions cancel over F₂, while the directed graph is restricted to an induced subgraph. Every surviving type is unique, and their matrices must still sum to I₄.
2. The no-loop condition means a_i and c_i are nonzero and c_i a_i=0. There are only 15×7=105 such types. A simultaneous basis change (a,c)→(G a,c G⁻¹) preserves arcs and the identity sum. It takes any selected type to (e₁,e₂*): choose the second basis vector outside the kernel of c and complete e₁ inside it. Thus it is enough to consider subsets containing one distinguished type.
3. Enumerate all such subsets with neither 2- nor 3-cycles, and XOR their rank-one matrices. Each pair is checked when the second member is inserted, each triangle when its third member is inserted. No XOR equals I₄. The direct search visits **3,027,136** allowed partial subsets (including the starting distinguished singleton). An optional linear-span prune gives the same negative answer in **4,257** visited nodes: if the missing matrix is outside the span of the remaining candidate types, no continuation can work.

The usual principal-minor parity condition excludes all positive ranks below eight except rank four; the finite check excludes four. The cyclic rank-eight bank is a genuine upper example over F₂, so the minimum rank follows. This differs from fresh recombination, where only the surviving column rank is tested, or from the cyclotomic integral lift question. It places a restriction on a proposed fixed comparison frame but supplies none for the Lean source.

## Exact replay with and without pruning

Pair vectors are four-bit masks. Their outer products are packed by rows into 16 bits (I₄ is 0x8421).

```js
function find(limit,prune){
 const dot=(a,b)=>{let x=a&b;return (0x6996>>x)&1;};
 const T=[];for(let a=1;a<16;a++)for(let c=1;c<16;c++)if(!dot(a,c))T.push({a,c,m:(a&1?c:0)|(a&2?c<<4:0)|(a&4?c<<8:0)|(a&8?c<<12:0)});
 const n=T.length, bit=T.map((_,i)=>1n<<BigInt(i)), ix=new Map(bit.map((b,i)=>[b,i])), full=(1n<<BigInt(n))-1n;
 const adj=T.map(({c})=>T.map(({a})=>!!dot(c,a)));
 const out=adj.map(r=>r.reduce((b,v,i)=>v?b|bit[i]:b,0n)), incoming=adj.map((_,i)=>adj.reduce((b,r,j)=>r[i]?b|bit[j]:b,0n));
 const forbid=T.map((_,i)=>T.map((_,j)=>(adj[i][j]?out[j]&incoming[i]:0n)|(adj[j][i]?out[i]&incoming[j]:0n)));
 const D=new Int32Array(16);
 const I=33825, root=T.findIndex(v=>v.a===1&&v.c===2);
 function span(S,m){
  D.fill(0);
  for(let q=S;q;q&=q-1n){
   let v=T[ix.get(q&-q)].m;
   while(v){const j=31-Math.clz32(v);if(D[j])v^=D[j];else{D[j]=v;break;}}
  }
  while(m){const j=31-Math.clz32(m);if(D[j])m^=D[j];else return false;}
  return true;
 }
 let nNodes=0, solution=null,deep=0;
 const word=[root];
 function go(Q,m){
  if(++nNodes>limit)throw Error("budget");
  deep=Math.max(deep,word.length);
  if(!m){solution=word.map(i=>T[i]);return true;}
  if(prune&&!span(Q,m))return false;
  while(Q){
   const b=Q&-Q, j=ix.get(b);Q^=b;
   let q=Q&~(out[j]&incoming[j]);for(const i of word)q&=~forbid[i][j];
   word.push(j);if(go(q,m^T[j].m))return true;word.pop();
  }
  return false;
 }
 try {go(full&~bit[root]&~(out[root]&incoming[root]),I^T[root].m);}catch(e){return {nNodes,deep,error:String(e)};}
 return {nNodes,deep,solution,n,root};
}
for(const [prune,expected] of [[true,4257],[false,3027136]]){
 const r=find(10000000,prune);
 if(r.error||r.n!==105||r.nNodes!==expected||r.solution!==null)throw Error(JSON.stringify(r));
 console.log(r);
}
```
