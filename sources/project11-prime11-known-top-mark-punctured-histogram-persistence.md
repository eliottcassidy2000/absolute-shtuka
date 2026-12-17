# At 11 the known top mark preserves a split between fixed-site and fixed-value faults

In the moving-origin pair-histogram model on the **two split 89-root orbits**, knowing the exact top mark reduces the fixed cost of recovering the whole chart from three queries to two. It does **not** make the two fault models equivalent. At g=1 the five safe fixed pairs with a persistent bad site are

    {1,4}, {2,3}, {2,4}, {2,5}, {4,5}.

With a persistent replacement value only **{1,4} and {2,5}** remain. These same two pairs work even if the decoder is not told which of the two kinds of persistence applies. Each displacement measures nine unordered field-value pairs. All claims refer to this observer and not individual root coordinates.

## Model and exact results

Start from the two [minimum inventory profiles](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6f8849fcfa7cae8e432745433f45aae2599aa99/sources/project11-prime11-top-mark-preserving-packet-edits.md), at nonzero labels of F_11. Complete the zero-site population to 3 so the sum is 11, as in the analogous [23-chart observer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md). If G is the canonical zero-constant finite-log primitive, a chart of orbit b, dilation t≠0 and origin a has reports generated from q(x)=t[G(a+x/t)−G(a)]. The common hole charge λ of the original orbit determines the spare flag: it is needed exactly when G(a)≠λ. The budget is 11 minus the population at a. The translated top mark is t·g_b, since translating changes the full population's first moment by a multiple of 11. Thus knowing g=1 leaves exactly 22 charts, or 11 origins in each orbit, with t=2 or 8 respectively. A nonzero known mark other than 1 is related by a known dilation of the displacement bank and the answer alphabet.

The report at d∈{1,…,5} is the multiset of unordered pairs {q(x),q(x+d)} with both endpoints nonzero, possibly after overwriting one nonzero charge cell. On each read the adversary may also report clean data. In the site model one site is retained across reads; in the value model one value is retained. In the unknown-model calculation the persistent parameter additionally includes the choice of model, and two indistinguishable explanations may invoke different models.

| Top mark | Target | Fixed-site fixed/adaptive | Fixed-value fixed/adaptive | Number of optimal fixed banks (site/value) |
|---|---|---:|---:|---:|
| Known g=1 | Whole chart | 2/2 | 2/2 | 5 / 2 |
| Known g=1 | Budget | 2/2 | 2/2 | 8 / 8 (same banks) |
| Known g=1 | Spare | 1/1 | 1/1 | 5 / 5 |
| Hidden | Whole chart | 3/2 | 3/2 | 10 / 5 |
| Hidden | Budget | 2/2 | 2/2 | 5 / 5 (same banks) |
| Hidden | Spare | 1/1 | 1/1 | 5 / 5 |

In the g=1 case the eight safe budget pairs are all except {3,4} and {3,5}, also safe under unknown-model persistence. There is no one-query budget or chart strategy. With unknown model and known mark, the same one-query spare test applies.

A collision at {2,3} in the fixed-value model uses the doubled-site orbit with t=2 and origins 10 and 8, using replacement value 0 in both charts. At displacement 2 the replaced sites are 2 and 6, respectively, and at displacement 3 they are 3 and 7. Each pair of histograms agrees. This is a physical-site distinction, not just an inequality between counts.

## Exact replay

Represent the persistent state by its chart and the site, value or mode-and-parameter used. Clean data belong to each compatible state. For each pair of different targets, intersect their respective possible answers at each displacement. A fixed bank fails precisely when one of those pair masks contains the entire bank. For adaptivity, partition the state set by exact reported histograms and minimize one plus the largest remaining cost over unused displacements. This is the full game of persistent versus refreshed parameters; it never treats the two affected unordered edges as independent faulty pair values. The small fully exact replay below also checks cross-model collisions directly. It takes longer on the 220-chart unmarked family.

```js
const run=()=>{
const p=11,V=Array.from({length:p},(_,i)=>i),U=V.slice(1),D=[1,2,3,4,5],mod=x=>(x%p+p)%p,iv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const ell=V.map(x=>{let z=1,r=0;for(const j of U){z=z*x%p;r=mod(r+z*iv[j])}return r});
const pop=[[3,1,1,1,1,1,1,0,0,2,0],[3,0,1,0,1,1,1,1,1,1,1]];
const base=pop.map(m=>{let G=V.map(c=>mod(U.reduce((z,u)=>z+m[u]*c*ell[u*iv[c]%p],0))),g=mod(m.reduce((z,k,i)=>z+k*i,0)),H=U.filter(c=>!m[c]);if(!H.every(c=>G[c]===G[H[0]]))throw Error("hole");return {G,g,lambda:G[H[0]]}});
const rows=base.flatMap(({G,g,lambda},b)=>U.flatMap(t=>V.map(a=>({b,t,a,g:mod(t*g),q:V.map(c=>mod(t*(G[mod(a+c*iv[t])]-G[a]))),W:p-pop[b][a],sp:G[a]!==lambda}))));
function reports(row,d,s,v){let L=[];for(const c of U){const j=mod(c+d);if(!j)continue;let x=c===s?v:row.q[c],y=j===s?v:row.q[j];L.push(p*Math.min(x,y)+Math.max(x,y))}return String.fromCharCode(...L.sort((a,b)=>a-b))}
const pc=x=>x.toString(2).replace(/0/g,"").length;
function solve(R,mode,target){
 const J=mode==="mixed"?[...U,...V.map(q=>q+11)]:mode==="site"?U:V;
 const SS=R.flatMap((r,i)=>J.map(param=>({i,param,key:target==="chart"?i:target==="budget"?r.W:+r.sp,opts:D.map(d=>{let o=new Set([reports(r,d,0,0)]);if(mode==="site"||mode==="mixed"&&param<11)for(const v of V)o.add(reports(r,d,param,v));else for(const s of U)o.add(reports(r,d,s,mode==="mixed"?param-11:param));return o})})));
 let bad=new Set();const clash=(a,b)=>{let mask=0;for(let d=0;d<5;d++)if([...a.opts[d]].some(r=>b.opts[d].has(r)))mask|=1<<d;return mask;};
 for(let i=0;i<SS.length;i++)for(let j=0;j<i;j++)if(SS[i].key!==SS[j].key)bad.add(clash(SS[i],SS[j]));
 const fixed=Array.from({length:31},(_,i)=>i+1).filter(b=>![...bad].some(m=>(m&b)===b));const k=Math.min(...fixed.map(pc));let safe=fixed.filter(b=>pc(b)===k);
 const memo=new Map();
 function depth(S,avail){if(S.every(a=>a.key===S[0].key))return 0;if(!avail)return 99;const k=avail+";"+S.map(a=>a.i*22+a.param).join(","),old=memo.get(k);if(old!==undefined)return old;let n=99;
 for(let d=0;d<5;d++)if(avail>>d&1){let fibers=new Map();for(const s of S)for(const r of s.opts[d]){let a=fibers.get(r);if(a)a.push(s);else fibers.set(r,[s]);}
 let cur=0;for(const T of fibers.values()){cur=Math.max(cur,depth(T,avail^(1<<d)));if(cur+1>=n)break;}n=Math.min(n,cur+1);}
 memo.set(k,n);return n;}
 return {k,ad:depth(SS,31),safe:safe.map(m=>D.filter((_,d)=>m>>d&1)),bad:[...bad].sort((a,b)=>a-b)};
}
let out={};for(const fixed of [true,false]){const R=rows.filter(v=>!fixed||v.g===1);out[fixed]=Object.fromEntries((fixed?["site","value","mixed"]:["site","value"]).map(m=>[m,Object.fromEntries(["chart","budget","spare"].map(x=>[x,solve(R,m,x)]))]));}
return out;};
const o=run();
for(const [mark,mode,target,want] of [
 [true,"site","chart",[2,2,5]],[true,"value","chart",[2,2,2]],[true,"mixed","chart",[2,2,2]],
 [true,"mixed","budget",[2,2,8]],[true,"mixed","spare",[1,1,5]],
 [false,"site","chart",[3,2,10]],[false,"value","chart",[3,2,5]],
 [false,"site","budget",[2,2,5]],[false,"value","budget",[2,2,5]]
]){const a=o[mark][mode][target];if([a.k,a.ad,a.safe.length].join()!=want.join())throw Error([mark,mode,target]);}
console.log(o);
```

## Crosswalk

The [noisy-trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) keeps the mark on the physical source of faults. The [earlier unnamed Rule 90 autocorrelation](https://github.com/eliottcassidy2000/math/blob/cd556f9c2dbfefb3c3477b119f13e0ade3841c25/research/rule90-carousel-arc-noise-and-golay-unnamed-autocorrelation.md) distinguishes unlabeled outputs from unlabeled faults; the [temporal Pascal repair](https://github.com/eliottcassidy2000/math/blob/23be2e19bade5399a0aaef37378010524bacd598/research/gilbreath_exact_temporal_pascal_twist_decoder_20261214.md) fixes a shared error parameter before minimizing; the [erasure seam cycle test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/erasure-seam-cycle-threshold.md) warns that a fixed probe budget is weaker than equality of the legal banks. The earlier [23 partial-persistence census](https://github.com/eliottcassidy2000/math/blob/a343f6ea5c10bffff8d8986e04e1d80d8ff5a5fe/research/project11-prime23-histogram-fault-fixed-site-versus-fixed-value.md) is the direct larger-field predecessor; the new feature here is retaining the exact top mark and taking both prime-11 minimum orbits.

## Parallel census and an unknown-model obstruction after pair-sum compression

[Shannon's parallel full-pair result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5742d0a4de5a0eaf2e04cb1ae67a3f77ebfe8ac9/sources/project11-prime11-punctured-histograms-known-top-mark-site-vs-value.md) obtained the same five-versus-two bank split. His [pair-sum extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/611ebe9a3d504a97385b052b9ef806c4cc3e0e88/sources/project11-prime11-edge-sum-compression-reverses-persistence.md) separates the two known-model costs. The new result here is that **if the exact mark is known but the persistence type is hidden, pair sums cannot recover the chart with any bank, even adaptive**. For a packet budget the corresponding exact cost is **five fixed or three adaptive**. For the spare flag one query still suffices and its displacement must be 3.

The two permanently confusable charts are both all-single, t=8, with origins 8 and 2, and hence both at budget 10 and g=1. For the first chart persist at site 7, replacing it by 3,10,1,8,1 at displacements 1,…,5. For the other persist at value 10, overwriting sites 5,2,4,4,4 respectively. The two observed multisets of sums mod 11 agree in all five cases:

```
1: 0,3,3,6,6,8,9,10,10
2: 0,1,3,4,6,7,8,9,10
3: 0,0,1,4,5,7,7,7,8
4: 2,3,3,3,4,5,6,9,9
5: 1,1,2,5,6,8,9,10,10
```

A repetition or an adaptive choice cannot split two hypotheses with a shared reply at every displacement under the same persistent parameters. The exhaustive test gives exactly one ordered site-vs-value parameter pair with all five overlaps (site chart first). To check the budget and spare minimax, use the replay above restricted to the known-mark case, replacing the pair code `p*Math.min(x,y)+Math.max(x,y)` with `mod(x+y)`. For `mixed`, the bad masks are every 0,…,31 for chart, every 0,…,30 for budget, and 0,1,2,8,16 for spare. The whole-chart recursion returns its impossible sentinel; the budget and spare depths are 3 and 1. This is strictly different from knowing the mode and supplying all five fixed queries, which succeeds for either known mode. Transport by field units commutes with the compression, but does not eliminate the cross-model collision.
