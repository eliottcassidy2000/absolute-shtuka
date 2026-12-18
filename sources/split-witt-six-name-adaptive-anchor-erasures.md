# Adaptive six-name quartet reads with one common anchor

In the common-anchor linear model of [Weil's signed quartet bank](https://github.com/eliottcassidy2000/math/blob/6e9bc985b9012bdfa91b9fdd00923cab42e43f60/research/weil-single-anchor-quartet-optimal-clean-and-six-fault-banks.md), six names need **6 adaptive reads for one flagged erasure, 7 for two**, without repeating a physical read. In particular two erasures cost 7 rather than 10 fixed reads. The construction recovers the whole linear register and therefore works on actual split trees; the adaptive lower bound here is for the linear register.

Gauge away the anchor's star. The unknowns are the ten pair weights of the five other vertices, up to a common additive constant. A quartet through the anchor reports the differences between the three pair weights of one triangle. Every truthful reply joins its three pair nodes. The register is recovered iff those joins connect all ten nodes. Whether the query will make this connection depends only on the labels and the flagged erasure, not on the reported values.

The adaptive lower bound 5+f in the linear model follows by putting f erasures first. Four truthful reads supply at most eight independent scalar constraints, less than the nine needed, including on a branch whose truthful values are all zero. In a fixed bank, each pair weight must occur in at least f+1 triangles or an isolated changed pair escapes. Each occurs in exactly three of the ten possible triangles, so f=2 forces all ten, which work by the exact distance-3 anchor-star theorem. Three erasures can wipe one pair's complete menu even with feedback.

The following is a standalone finite strategy for f=1,2. State s records successful triangle queries, e records consumed erasures, and b is the remaining physical budget. Select the first triangle that keeps a winning continuation on both the success and, when available, the erasure branch. Neither branch reads a used triangle again. The replay proves the root state wins with budgets 6 and 7 respectively. Once the joins connect, integrate the signed differences along a spanning tree to read the pair register.

```js
const pairs=[],tri=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push(i+""+j);
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
  tri.push([i+""+j,i+""+k,j+""+k].map(x=>pairs.indexOf(x)));
const C=Array.from({length:1024},(_,s)=>{
  let labels=pairs.map((_,i)=>i);
  for(let i=0;i<10;i++)if((s>>i)&1){
    const old=tri[i].map(j=>labels[j]);
    labels=labels.map(x=>old.includes(x)?old[0]:x);
  }
  return new Set(labels).size;
});
function pop(s){let n=0;for(;s;s&=s-1)n++;return n;}
function solver(f) {
  const memo=new Map();
  function go(s,e,b){
    if(C[s]===1)return 0;
    const left=f-pop(e);
    if(b<=left||C[s]>1+2*(b-left))return -1;
    const key=[s,e,b].join(",");
    if(memo.has(key))return memo.get(key);
    for(let i=0;i<10;i++){
      const x=1<<i;
      if(x&(s|e))continue;
      if(go(s|x,e,b-1)>=0&&(!left||go(s,e|x,b-1)>=0)){
        memo.set(key,i+1);return i+1;
      }
    }
    memo.set(key,-1);return -1;
  }
  return go;
}
for(let f=1;f<=2;f++){
  const go=solver(f);
  if(go(0,0,4+f)!==-1||go(0,0,5+f)<=0)throw Error("budget");
}
```

The gain is a comparison between fixed and adaptive reads in a common frame, not between the split proxy and the exact integral.
