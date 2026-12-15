# A collinear Frobenius phase set is either a coset or a cyclic difference packing

The [degree-eight quartet test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfd3aac3488177dc0d293005600d422f7fbfd99a/notes/project11-degree-eight-rank-three-universal-banks.md) uses the fact that two shared points force two conjugate lines to coincide. Retaining the stabilizer gives a uniform theorem at every degree, and an exact fault frontier for witnesses whose projective period is full. This is a model of the named reads at the [Project 11 coefficient-functional step](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120).

## The line–shift dichotomy

Let a rank-three coefficient packet have projective period e. Label its distinct Frobenius points P_i by i in Z/eZ, and for a line meeting the orbit let E={i:P_i is on that line}. Then either

1. **E is one coset of a nontrivial proper subgroup** of Z/eZ; or
2. **every nonzero ordered difference between elements of E appears at most once**, i.e. E is a cyclic difference packing. In particular |E|(|E|−1)≤e−1.

For sets with at least two points the line is fixed by sigma^e as it is determined by any two points it contains. Let H be its stabilizer in Z/eZ. Shifting by a not in H produces a distinct line, so |E∩(E+a)|≤1. If H is trivial this is precisely the difference condition. Otherwise E and E+a, and hence their intersection, are unions of H-cosets. Any two different H-cosets inside E would produce a nonzero translate outside H with intersection at least |H|>1. Thus E is a single coset. It cannot be the full orbit because the coefficient rank is three, so H is proper. One-point sets already satisfy the difference condition.

In degree eight this explains the larger failures without classifying triples. The projective period of a rank-three packet must be four or eight. At period eight a collinear quartet has to be a parity coset, since a cyclic difference packing has size at most three. At period four a line hits at most two projective phases; a collinear quartet of named ambient labels therefore consists of the two antipodal pairs over those phases. Conversely scaled packets in the degree-four subfield realize any selected pair of antipodal pairs as a rank-two restriction. This agrees with the exact degree-eight theorem even though the role of repeated projective phases is separate.

## Exact fault curve for full projective period at composite degree

Let the ambient degree d be composite and let q be its smallest prime divisor. Restrict to rank-three packets of **full projective period d**. For n distinct copy labels with 3≤n≤d, a universal bank can have distance at most

```
n − ceil(n/q).
```

Moreover consecutive labels attain this bound whenever, writing h=ceil(n/q),

```
binom(h+1,2) > n−1.
```

For the upper bound take coefficient packet (1,u,v) where u has exact degree q and v has exact degree d. These have rank three and projective period d (the first coordinate is 1). Every exponent class mod q lies on one line because the second coordinate is constant there. Any bank puts at least ceil(n/q) labels into one of those classes. For the lower bound take consecutive labels. A proper subgroup coset of the orbit intersects this interval in at most ceil(n/q) labels. In a difference packing, k chosen labels in that interval have binom(k,2) distinct positive differences no larger than n−1. The displayed condition rules out k≥h+1. Thus no hidden line can erase more than h reads. As with the [odd-prime Singer model](project11-odd-singer-rank-three-sharp-fault-frontier.md), the distance subtracts the largest line load. One must distinguish a known evaluation code with corrupt symbols from unrecognized bad source packets.

For every even composite d, the condition holds for n≥5, so the exact distance is floor(n/2) over full-period packets there. For odd composite degrees with least prime factor 3, it holds for every n≥13 and gives floor(2n/3). The cutoff is a sufficient condition on n, not a claim of failure at every smaller size.

## Degree nine, with or without repeating projective phases

In degree nine, full-projective-period packets have no line containing four named labels: a subgroup coset and a cyclic difference packing both have size at most three. Every six-label bank therefore survives two erasures. The dimension lower bound is five; this line-size argument does not decide whether a universal five-label bank exists in the full-period subclass.

For **all** rank-three packets in degree nine, the degree-three subfield packet must also be protected. Its three projective phases each need f+1 representatives to survive f erasures, so n≥3(f+1). Consecutive labels attain this for f=0,1,2: divide them into f+1 disjoint blocks of three, each of which is a Moore basis and at least one of which survives untouched. Thus the universal ambient budgets are 3, 6, 9, versus at most six for the two-erasure full-projective-period subclass. The same block argument gives distance at least floor(n/3) if repeated copies are allowed and faults are separately charged; the subfield lower bound makes it exact uniformly. Keeping the projective-period mark matters before asking for the budget.

The difference condition is the same type of marked shift-overlap check as in a cyclic decoder; here it is forced by line incidence, not imposed as a distribution on available labels. Replay verifies the combinatorial dichotomy and the sufficient threshold over 131,064 subsets in cyclic groups of sizes 3 through 16. It is not a finite-field census of the genuine auxiliary. None of the conclusions constructs an integral pivot or a common witness across primes.

```js
const pc=n=>{let a=0;while(n){n&=n-1;a++;}return a;};
let sets=0,claims=0;
for(let d=3;d<=16;d++){
 let full=(1<<d)-1, G=[],q=2;while(q<d&&d%q)q++;
 for(let x=0;x<=full;x++){
  let size=pc(x),h=1,fail=false,thin=true;
  for(let k=1;k<d;k++){let y=((x<<k)|(x>>(d-k)))&full,inter=pc(x&y);if(x===y)h++;if(inter>1)thin=false;if(x!==y&&inter>1)fail=true;}
  if(!fail!==(size<=1||thin||size===h))throw Error("classification");
  if(x!==full&&!fail)G.push(x);
  sets++;
 }
 if(q===d)continue;
 for(let n=3;n<=d;n++){let l=Math.ceil(n/q);if(l*(l+1)/2<=n-1)continue;let s=(1<<n)-1,m=0;for(let g of G)m=Math.max(m,pc(g&s));if(m!==l)throw Error("budget");claims++;}
}
console.log({sets,claims});
```
