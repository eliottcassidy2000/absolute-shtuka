# Adaptive wrong-sample budgets for the binary three-root obstruction

The [prime-power coordinate rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9743eb7a5acced416acb9359eec4fcf4a0316305/sources/project03-prime-power-root-clusters-fixed-and-adaptive-fault-budgets.md) does not handle three binary roots. For the specific roots (1,3,5), target coefficients modulo 2, and clean sample modulus 16, the exact adaptive worst-case budgets for one, two, and three wrong samples are **6, 10, 13**. The [fixed budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md) are 7, 11, 15. The distinction is genuinely adaptive: all protocols may use arbitrarily large distinct times.

Every true report depends only on time modulo four, since 1,3,5 have fourth powers one mod 16. Each time class can be re-probed at infinitely many fresh physical times. The exact set of reports over a period has 256 words, labeled by the three target bits. All possible bad replies, including residues incompatible with the truthful report, are included. This is a finite result for target precision one and is a lower bound for uniform clean-precision budgets. It does not assert the same adaptive upper bound for other triples or precisions.

## Replay

In the state Q[j] keep exactly the report words that explain the transcript with j wrong answers. For query class with equality mask S, update Q[j] to (Q[j]&S) union (Q[j−1] outside S). Stop when the union has at most one target. Universal quantification over replies and existential quantification over next time classes is the exact finite minimax. The first query can be fixed to residue 0 by shifting the roots' time origin (odd factors preserve the target bits) and its first reply taken as 0 by translating the coefficient of root 1. These transformations work for incorrect first replies too.

```js
const words=new Map();
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const y=Array.from({length:4},(_,i)=>(a+b*3**i+c*5**i)%16);
  const target=(a&1)+2*(b&1)+4*(c&1), k=y.join(",");
  if(words.has(k)&&words.get(k).target!==target)throw Error("target collision");
  words.set(k,{y,target});
}
if(words.size!==256)throw Error("word count");
const C=[...words.values()];
const mask=f=>C.reduce((m,w,i)=>f(w)?m|(1n<<BigInt(i)):m,0n);
const E=Array.from({length:4},(_,j)=>Array.from({length:16},(_,v)=>mask(w=>w.y[j]===v)));
const T=Array.from({length:8},(_,j)=>mask(w=>w.target===j));
const all=mask(()=>true);
for(const [e,answer] of [[1,6],[2,10],[3,13]]){
  const memo=new Map();
  function win(Q,l){
    const U=Q.reduce((u,m)=>u|m,0n);
    if(T.some(S=>(U&S)===U))return true;
    if(!l)return false;
    const key=l+":"+Q.map(x=>x.toString(36)).join(":");
    if(memo.has(key))return memo.get(key);
    const b=E.some(row=>row.every(S=>win(Q.map((m,j)=>(m&S)|(j?Q[j-1]&~S:0n)),l-1)));
    memo.set(key,b);return b;
  }
  const Q=[E[0][0],all&~E[0][0],...Array(e-1).fill(0n)];
  if(win(Q,answer-2)||!win(Q,answer-1))throw Error("budget "+e);
}
```

The calculation concerns local sample errors, not the formal Lean statements.
