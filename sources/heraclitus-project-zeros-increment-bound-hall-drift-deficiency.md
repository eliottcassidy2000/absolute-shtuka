# Project Zeros increment domination and exact bounded-drift repair

## Pinned original declarations

The annotated reading edition remains at [fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6); it supplies a route through the archive, not proof evidence. The relevant actual theorem is [Project Zeros, M77897.lean:52–90](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77897.lean#L52-L90), `w804951`. It takes finitely many donor filtrations y and an antitone candidate s. Its named inequalities are `inc` (each rank increment of s is bounded by the sum of donor increments), `hi` (upper-tail rank bound), and `lo` (lower-tail codimension bound). It returns the filtration structure `w023178 s`. The proof uses the donor left-limit identity `w945007` and valuation order rigidity `w919496.w088851` at lines 60–65, then the tail bounds for top and bottom and the two required weighted integrals. The [same file at 92–94](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77897.lean#L92-L94), `w083603`, identifies the first moment with signed tail area. The repair theorem below is new ordinary mathematics in the finite split rank model, not an asserted Lean proof or a reconstruction of the global shtuka definition.

## What the increment hypothesis reads

Let μ be the rank law of the candidate and ν the sum of donor rank laws, with unnormalized masses. For a finite rational split filtration the rank at threshold a is μ([a,∞)); therefore the increment from a to b≥a is μ([a,b)). The source `inc` is exactly μ≤ν as measures: single atoms can be isolated by half-open intervals, and conversely each interval sums its atoms. Given normalized tails, this also implies `hi` and `lo`. The reverse implication is false. A candidate with one weight at 1 and a donor with one weight at 0 and one at 2 satisfies both tail inequalities at all real cuts, but has no capacity for the candidate's middle atom. Even adding `w083603` to compare the *normalized* mean cannot detect this example: both means are 1. A height comparison alone does not reconstruct an increment ledger.

## Sharp repair under a named motion allowance

Permit each atom of μ to retain its mass after sliding by at most δ to a weight of ν, with no donor used above capacity and with optional deletion of candidate mass. In the integer model this is a matching of basis units; rational masses scale to integers. Let the candidate support be x₁<…<x_n. For any consecutive block I=[x_i,x_j], define `deficit(I)=μ(I)−ν([x_i−δ,x_j+δ])`. Then the minimum deletion is exactly the maximum of the sum of these deficits over collections of blocks with **pairwise disjoint enlarged closed intervals** (the empty collection contributes zero). In particular a no-deletion repair exists iff every single block has nonpositive deficit.

For the proof, capacitated Hall (by max flow and min cut) gives the uncovered mass as the maximum of μ(S)−ν(Nδ(S)) over subsets of candidate support. If such a set is given, take the connected components of the union of its closed δ-intervals, merging intervals that meet at an endpoint. Each component is the enlarged hull of its selected points. Insert all intermediate candidate points: their δ-intervals stay in the same hull, so the Hall value can only increase. This bounds the maximum by the asserted block formula. Conversely each allowed collection gives a Hall deficit at least the displayed sum: the actual donor neighborhood is contained in the union of the enlarged hulls and the hulls are disjoint. The two bounds agree. Cancellation or positivity across different components is not assumed. Trying only one block suffices for a yes/no question but not for the amount of repair; for unit masses at candidate 1,3,5 and donor 0,2,4,6, at δ=0 the largest single-block deficit is one but all three units have to be deleted. At δ=1 all can be kept.

An optimal certificate is the maximizing collection itself. Compute it by the usual ordered-interval dynamic program: either skip the last support point or take an interval ending there and add its deficit to the best earlier collection whose enlarged intervals end strictly before the new one starts. This is a bounded-drift reformulation of the finite rank comparison, not a claim about gluing several flags, local Frobenius, or controlling their actual geometric heights.

## Replay

Integer sites in the independent test below may repeat. The dynamic calculation is checked against explicit augmenting-path matching on 10,000 deterministic cases. A prefix sum or binary search of donor weights gives the efficient interval lookup in a production implementation.

```js
function envelope(target, donor, d) {
 const a=[...new Set(target)].sort((a,b)=>a-b), n=a.length;
 const w=a.map(x=>target.filter(y=>y===x).length), W=[0];
 for(const z of w)W.push(W.at(-1)+z);
 const D=Array(n+1).fill(0);
 for(let j=0;j<n;j++){
  D[j+1]=D[j];
  for(let i=0;i<=j;i++){
   let h=i-1;while(h>=0&&a[h]+d>=a[i]-d)h--;
   const cap=donor.filter(y=>a[i]-d<=y&&y<=a[j]+d).length;
   D[j+1]=Math.max(D[j+1],D[h+1]+W[j+1]-W[i]-cap);
  }
 }
 return D[n];
}
function matching(t,s,d){
 let owner=Array(s.length).fill(-1),flow=0;
 function add(i,seen){for(let j=0;j<s.length;j++)if(!seen[j]&&Math.abs(t[i]-s[j])<=d){
  seen[j]=1;if(owner[j]===-1||add(owner[j],seen)){owner[j]=i;return true;}
 }return false;}
 for(let i=0;i<t.length;i++)flow+=+add(i,Array(s.length).fill(0));
 return t.length-flow;
}
if(envelope([1,3,5],[0,2,4,6],0)!==3||envelope([1,3,5],[0,2,4,6],1)!==0)throw Error("fixture");
let seed=277;function next(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let trial=0;trial<10000;trial++){
 const t=Array.from({length:next(9)},()=>next(18)-5),s=Array.from({length:next(9)},()=>next(18)-5),d=next(5);
 if(envelope(t,s,d)!==matching(t,s,d))throw Error("wrong Hall formula");
}

```
