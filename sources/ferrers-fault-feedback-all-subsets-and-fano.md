# Named Ferrers feedback: arbitrary marks at the singleton price

The [paired Ferrers result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d38fe7e2fc34bae2a952a9ecb55986eba973b69/sources/littlewood-ferrers-paired-faults-exact-feedback-budget.md) assumes at most one marked prime. Drop that assumption: every one of the m prime labels can be marked independently, and a physical query on F reports the entire named intersection of the marks with F, as one potentially corrupted symbol. The exact paired budgets are **unchanged**, including the all-subsets identification task. No report is reread.

## The distance argument

In an initial simple pair bank of minimum degree e+1, let A and B be two possible marked sets. Each query touching their symmetric difference gives different correct reports. If that difference contains x and y, the union of their query neighborhoods has size at least 2(e+1)−1=2e+1: a simple bank can share only the pair xy. Hence two candidates surviving e faults can differ in at most one bit. The binary cube has no triangle, so there are at most two surviving candidates. If they differ at x, and x has already been touched d times, their combined remaining lie allowance is at most 2e−d. Make 2e+1−d fresh reads touching x, at most e. These distinguish the two candidates, regardless of everything reported at other labels.

A balanced pair bank has ceil(m(e+1)/2) edges, and m≥2e+1 provides enough unused queries, including singletons. The original all-zero-path lower bound still applies, since the empty set and singleton worlds remain allowed. The fixed budget is likewise unchanged: having 2e+1 reads through each label is necessary by the singleton test, and any nonempty symmetric difference contains one such label. Therefore at five prime labels the adaptive/fixed budgets are 6/8 for e=1 and 10/15 for e=2, even though there are now 32 possible marked sets, not six.

## The tetrahedron and Fano generalization

For width k, the same proof works with any initial simple block system of minimum degree e+1 and pair codegree at most one. Require at least 2e+1 physical queries through every label in the available menu. Then the initial blocks plus e attain the universal lower bound ceil(m(e+1)/k)+e whenever the block count realizes its degree-sum lower bound. The lower bound again follows by following the all-zero path until the last label gets its (e+1)st touch, then starting to report its singleton and forcing e further touches. It does not require that the hidden set actually have arbitrary size.

* Tetrahedron: take its six edges as labels and its four three-edge vertex stars as reads. Each label is touched twice, and two distinct labels share at most one star. For one wrong report, **4+1=5** triple-width reads are exact on all 64 marked sets. The complementary four face boundaries form a second degree-two bank.
* Fano plane: seven point labels, seven three-point lines, degree three and pair codegree one. For two wrong reports, **7+2=9** triple-width reads are exact on all 128 marked sets.

The full width-three Ferrers menu realizes these named reads by monomials with coefficient the product of the primes outside F. This is the sparse support construction with the degree cap enlarged from two to three; it is not a claim about the source Lean size predicate, unnamed OR reports, or Collatz table coordinates.

```js
const cube=(m,bank,e)=>{
 const C=Array.from({length:1<<m},(_,x)=>bank.map(b=>x&b));let bad=0;
 for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){
  const d=C[i].filter((x,k)=>x!==C[j][k]).length, diff=i^j;
  if((diff&(diff-1))!==0 && d<=2*e)bad++;
 }
 if(bad)throw Error("distance");
};
const edges=[];for(let a=0;a<4;a++)for(let b=0;b<a;b++)edges.push([a,b]);
cube(6,Array.from({length:4},(_,v)=>edges.reduce((u,e,i)=>u|(e.includes(v)?1<<i:0),0)),1);
cube(7,Array.from({length:7},(_,i)=>[0,1,3].reduce((u,d)=>u|(1<<((i+d)%7)),0)),2);
```
