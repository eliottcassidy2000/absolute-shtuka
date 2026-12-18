# Exact feedback budgets for erasures in the six-name split-Witt proxy

For the charge and forest factor, the minimum worst-case number of signed quartet reads with 0, 1, 2, or 3 flagged erasures, without rereading a quartet, is **3, 5, 7, 8**, respectively. This differs from recovering the entire named tree, and is independent of the common-anchor restriction. The lower bounds hold over any fixed prime p≥7; the upper bounds work on arbitrary split trees. Erasures supply their locations and never supply a false symbol.

## Upper strategy

A quartet is encoded by the edge on its two excluded names. The [three-read theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a068682631b75b2be80ccf933bcfff48d97e3806/sources/frobenius-witt-six-mark-three-quartet-proxy.md) decodes the proxy as soon as the clean edges contain a perfect matching. For three erasures, eight reads suffice; no signed values are needed to route the requests.

The strategy is computed on subsets G (clean edges) and B (erased edges), with e erasures and t total requests left. Stop if G already contains a matching. Otherwise request the lexicographically first unused edge whose clean child and, when e>0, erased child are both winning. Each child uses one request; the erased child also spends one erasure. The replay below uses the same state recurrence for each budget. There are only fifteen physical requests.

## Lower strategy

On an all-zero transcript, every named pair must occur in some unerased quartet. Otherwise an isolated collision of that pair gives the same transcript and changes the charge. Plug this simpler terminal condition into the recurrence to exclude two requests without erasures, four with one erasure, and seven with three erasures. Pair coverage does **not** exclude six with two erasures.

For that last case take all 236 trees whose internal edges have unit length. Enumerate compatible sets of at most three nontrivial splits of six leaves. Compatibility means at least one of the four intersections of the sides is empty, which is the tree criterion (orient the splits away from a fixed leaf to form nested or disjoint subsets). Each such tree occurs through an affine residue hierarchy at p≥7. A quartet receives the sum of lengths of the edges splitting it 2|2, and the common pairing, so the counterexample does not depend on missing sign information. In a decision state retain all candidates consistent with clean reports. Test every unused query, requiring success on every observed value branch and on the erased branch if possible. A state need only settle the charge; requiring the forest factor could not make it easier. Six queries fail even on these 236 candidates. Root symmetry allows fixing the first request, since all labels are interchangeable.

This is exact for local proxy recovery. It neither proves a fault budget for the actual Haar integral nor supplies arithmetic gluing.

## Archive transfers

- [March transitive-root tournament symmetry spine](https://github.com/eliottcassidy2000/math/commit/f6817eaba23e582b3f6a0cbddff0fcfdd8d0973f): exploit relabeling only for truly symmetric states; the root query may be fixed, later queries usually may not.
- [October arithmetic feedback and nonunit boundaries](https://github.com/eliottcassidy2000/math/commit/1bd2043bc6788d4b9c55d0d8397a9df2c6c0382b): gauge state gains from feedback before budgeting physical requests.
- [November Moore route erasure decoder](https://github.com/eliottcassidy2000/math/commit/c638034d3533ade1073d1606a28171b30ca041cf): use consistent structural states for a lower bound after the simpler incidence test ceases to decide.

## Replays

Run the two independent JavaScript blocks separately (Node). First output: [erasures, proposed optimum, matching upper success, pair-coverage success one below]. The only true entry in the last column is for two erasures.

```js
const pairs=Array.from({length:63},(_,i)=>i+1).filter(i=>i.toString(2).replace(/0/g,"").length===2);
const needs=pairs.map(a=>pairs.reduce((m,b,i)=>m|(!(a&b)?1<<i:0),0));
const match=[];
for(let a=0;a<15;a++)for(let b=a+1;b<15;b++)if(!(pairs[a]&pairs[b]))
 for(let c=b+1;c<15;c++)if(!(pairs[c]&(pairs[a]|pairs[b])))match.push((1<<a)|(1<<b)|(1<<c));
function solve(done,e,t){
 const mem=new Map();
 function w(g,b,e,t){if(done(g))return true;if(t<=e)return false;
  const k=[g,b,e,t].join(",");if(mem.has(k))return mem.get(k);
  for(let i=0;i<15;i++){if(!(g|b)&&i>0)break;const m=1<<i;if((g|b)&m)continue;
   if(w(g|m,b,e,t-1)&&(!e||w(g,b|m,e-1,t-1))){mem.set(k,true);return true;}}
  mem.set(k,false);return false;}
 return w(0,0,e,t);
}
console.log([3,5,7,8].map((t,e)=>[e,t,solve(g=>match.some(m=>(g&m)===m),e,t),solve(g=>needs.every(m=>g&m),e,t-1)]));
```

Second output: [number of unit-depth states, six-read success for two erasures, memo states] = [236,false,49929]. Quartet encodings use a decimal tens digit for the pairing and units for length; charge units are twice five times the actual charge.

```js
const n=6,F=(1<<n)-1,pop=x=>x.toString(2).replace(/0/g,"").length;
const Q=Array.from({length:F},(_,i)=>i+1).filter(m=>pop(m)===4),S=Array.from({length:31},(_,i)=>i+1).filter(m=>pop(m)>=2&&pop(m)<=4);
const compatible=(a,b)=>!(a&b)||!(a&(F^b))||!((F^a)&b)||!((F^a)&(F^b));
const reps=[];const MAX=1,BS=10;
const row=S.map(s=>Q.map(q=>{let a=q&s;if(pop(a)!==2)return -1;a=Math.min(a,q^a);return Array.from({length:64},(_,i)=>i).filter(b=>pop(b)===2&&(b&q)===b&&b<(q^b)).indexOf(a);}));
function rec(a,i,d){
 reps.push([a,d]);
 if(i.length>=3)return;
 for(let j=i.length?i.at(-1)+1:0;j<S.length;j++){
  if(i.some(k=>!compatible(S[j],S[k])))continue;
  for(let l=1;l<=MAX;l++){
    let b=a.map((x,k)=>row[j][k]<0?x:x+l+BS*row[j][k]-(x?BS*row[j][k]:0));
    rec(b,[...i,j],d+l*(pop(S[j])===3?6:2)); 
  }
 }
}
rec(Array(15).fill(0),[],0);
const memo=new Map();
function w(ids,used,e,t){if(ids.every(i=>reps[i][1]===reps[ids[0]][1]))return true;if(t<=e)return false;
const key=used+";"+e+";"+t+";"+ids.join(",");if(memo.has(key))return memo.get(key);
for(let k=0;k<15;k++){if(!used&&k>0)break;const bit=1<<k;if(used&bit)continue;let u=used|bit;
if(e&&!w(ids,u,e-1,t-1))continue;
const f=new Map();for(const i of ids){let v=reps[i][0][k];if(!f.has(v))f.set(v,[]);f.get(v).push(i);}
if([...f.values()].sort((a,b)=>b.length-a.length).every(g=>w(g,u,e,t-1))){memo.set(key,true);return true;}}
memo.set(key,false);return false;}
const ids=reps.map((_,i)=>i);console.log([ids.length,w(ids,0,2,6),memo.size]);
```
