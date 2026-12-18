# Phase-bank erasure concentration: sharp at power two

The [any-erasure phase-bank theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9afcd569db3ee3fa1327587e9f1172443daa886f/sources/heraclitus-project-zeros-optimal-any-erasure-phase-bank.md) uses the cubic gap cost for reweighted squared loss on one shared input law. The same minimax bank and formula hold for every convex C² gap cost f with nondecreasing second derivative on [0,∞). In particular, on the balanced bank, contiguous erasures are always worst for gap powers x^p for **p≥2**. The uniform statement is false for **every** 1<p<2, already for two erasures on the same 10-of-16 bank.

## General gap theorem

Choose m of k cyclic positions, k≥m. Erasing e positions removes their boundaries and merges their gaps; score the survivors by the sum of f of their integer gap lengths. Let B_f(K,r) be the sum on the r most equal positive integer parts of K. For 1≤e≤m−2 the exact minimax value under the stated curvature condition is

    f(s)+B_f(k−s,m−e−1),  s=ceil((e+1)k/m).

The balanced bank floor(ik/m) attains it. In any bank some run of e+1 gaps has sum at least s, by averaging. Removing its internal boundaries produces one large part; Jensen's discrete balancing on the remainder gives the lower bound. That lower bound increases weakly as the large part grows from s: taking a unit from a largest equally balanced remainder and moving it to the large part cannot lower a convex sum. For e=0, just balance the original gaps, and for e=m−1 only the total gap k remains.

Write k/m=q+θ with integer q≥1 and 0≤θ<1. All gaps of the balanced bank are q or q+1. Put x_a=ceil((a+1)k/m), the maximal total of a run consuming a erasures, and call its merge penalty G(a). This run realizes the largest penalty among runs of that length: for each unit increase in total, its merged cost changes by a discrete increment of f at x≥q, and its original cost changes by f(q+1)−f(q), no greater an increment. It therefore suffices to prove G superadditive, since any erasure pattern is a disjoint collection of such runs.

Set x=x_a, y=x_b, z=x_(a+b), d=x+y−z. Ceiling bounds give d∈{q,q+1,q+2}. Direct cancellation of the original q and q+1 gap counts gives

    G(a+b)−G(a)−G(b)
      = f(z)−f(x)−f(y)+(d−q)f(q+1)+(q+1−d)f(q).

For d=q or q+1 this is nonnegative just by convexity: replace x,y by z,d at the same sum, where z≥max(x,y). For d=q+2, both x and y are at least 2q+2. Indeed if a≥2 then x≥3q+1 (the case θ=0 cannot have d=q+2). If a=1 and ceil(2θ)≤1, the difference ceil((a+1)θ)+ceil((b+1)θ)−ceil((a+b+1)θ) is at most 1. The same proof applies to b.

At fixed d=q+2, the displayed expression increases weakly with x and y: its derivative in x is f′(x+y−d)−f′(x)≥0, and similarly in y. Reduce to x=y=2q+2. The comparison is then between vectors

    Z=(3q+2,q+1,q+1),   X=(2q+2,2q+2,q).

They have equal length and sum. Their hinge-cost difference h(t)=Σ(z−t)_+−Σ(x−t)_+ is zero outside [q,3q+2], nonpositive up to t=q+2 and nonnegative afterwards. This follows by checking the affine pieces at q,q+1,2q+2,3q+2. Its integral is half the squared-cost difference, namely q²−1≥0. For f as stated, the cost difference is ∫h(t)f″(t)dt after the affine terms cancel. Since f″ is nonnegative and nondecreasing, this is at least f″(q+2)∫h(t)dt≥0. This proves superadditivity and the result; a longest run of e+1 gaps actually attains the bound.

## Sharp counterexample below power two

For k=16 and m=10 the balanced gap word is (1,2,1,2,2,1,2,1,2,2). Two separated deletions can each merge a 2,2 pair, giving survivors (4,4,2,2,1,1,1,1) after sorting. A maximal contiguous deletion instead gives (5,2,2,2,2,1,1,1). After cancelling the common gaps, these are X=(4,4,1) and Z=(5,2,2), exactly the q=1 test above. The hinge integral is zero but it has strict negative and positive parts. For 1<p<2 the weight p(p−1)t^(p−2) is strictly decreasing, so the contiguous pattern has strictly **smaller** cost than the scattered one. The quadratic boundary is exact. Even the single hinge f(t)=(t−2)_+ exhibits the failure (scattered 4, contiguous 3). This refutes the contiguous-worst assertion for all convex penalties; it does not classify all optimizers below power two.

The squared physical loss from the [same-object phase refill](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0150f17266654be3d29ee3406f6ed405400957a9/sources/project-zeros-same-object-phase-bank-exact-refinement-and-sparse-loss.md) uses x³−x, which lies safely on the concentrating side. Other gap penalties here are abstract design objectives, not claims about arbitrary error norms of the Lean map. None of these tests supplies the missing shared input law across primes.

## Replay

~~~js
const g=(k,m)=>Array.from({length:m},(_,i)=>Math.floor((i+1)*k/m)-Math.floor(i*k/m));
const cost=(a,p)=>a.reduce((s,x)=>s+x**p,0);
function after(A,mask){
 const I=A.map((_,i)=>i).filter(i=>mask>>i&1);
 return I.map((a,j)=>{const b=I[j+1]??I[0]+A.length;let x=0;for(let i=a;i<b;i++)x+=A[i%A.length];return x;});
}
function bal(s,n){return Array.from({length:n},(_,i)=>Math.floor((i+1)*s/n)-Math.floor(i*s/n));}
let checked=0;
for(let m=3;m<=10;m++)for(let k=m;k<=4*m;k++)for(let e=1;e<=m-2;e++){
 const A=g(k,m),u=Math.ceil((e+1)*k/m),Y=[u,...bal(k-u,m-e-1)];
 for(const p of [2,3,4]){
  let largest=0;
  for(let mask=1;mask<(1<<m);mask++){
   if(mask.toString(2).split("1").length-1!==m-e)continue;
   largest=Math.max(largest,cost(after(A,mask),p));
  }
  if(largest!==cost(Y,p))throw [k,m,e,p];
 }
 checked++;
}
const a=g(16,10),i=1023^(1<<4)^(1<<9),y=[5,2,2,2,2,1,1,1],x=after(a,i);
if(String([...x].sort((a,b)=>b-a))!=="4,4,2,2,1,1,1,1")throw x;
if(![1.1,1.25,1.5,1.75,1.9].every(p=>cost(x,p)>cost(y,p)))throw "power counterexample";
console.log(checked,x,y);
~~~
