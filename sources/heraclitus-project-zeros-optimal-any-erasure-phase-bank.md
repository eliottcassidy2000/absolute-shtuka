# Exact phase-bank design after any number of erasures

The [one-erasure theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/586075b6ab8beac26d64e92711970357e352a105/sources/heraclitus-project-zeros-optimal-one-erasure-phase-bank.md) chooses m among k named phases and reweights the survivors after the erasure is revealed. The same model admits an exact answer for every 0≤e<m, not just one. The robust object is a *cyclically balanced gap word*, and a worst erasure can always be taken as one contiguous erased block on this optimal design.

Let f(x)=x³−x, B(K,r) be the sum of f over the r most equal positive integers summing to K, and set s₀=ceil((e+1)k/m). For 1≤e≤m−2 the exact optimal worst squared loss is

    (M δ²/(12k)) · [ f(s₀)+B(k−s₀,m−e−1) ].

Here M is the mass of the input law, not interval length. At e=0 the expression with no erasure is (Mδ²/(12k))B(k,m); at e=m−1 it is (Mδ²/(12k))f(k). For k=12 and m=5, the respective losses per unit mass after erasing 0,1,2,3,4 phases are

    11δ²/24, 13δ²/12, 43δ²/12, 83δ²/12, 143δ²/12.

This allows reweighting after known erasures. It is not a design for unknown corrupted reports or weights fixed before the erasures.

## Lower bound and a cyclically balanced construction

In any original design, average the sums of e+1 consecutive gaps. One is at least s₀. Erasing its e intervening phases merges those gaps, while the others stay. Even optimally redistributing those others at total k−s could not beat f(s)+B(k−s,m−e−1). This is increasing for s≥s₀: each step adds one unit to s and takes it from a largest balanced remaining part, which is no larger than s. Hence the displayed lower bound holds.

For the upper bound, put phase positions at floor(ik/m), i=0,…,m−1. A run of ℓ gaps has sum either floor(ℓk/m) or ceil(ℓk/m), including across the cut in the circle. All individual gaps have lengths q or q+1 with q=floor(k/m). Erasing e phases joins disjoint runs; if a run consumes a erasures it joins a+1 original gaps. At fixed run length and total x, the sum of the original cubes is determined by how many of its gaps are q+1, namely x−q(a+1). The merge penalty is the merged cube minus that original sum (the linear terms cancel).

Let x_a=ceil((a+1)k/m), and let G(a) be that penalty on a run of maximal sum, with G(0)=0. The penalty is increasing in x for each a≥1: the cube increment minus (q+1)³−q³ is positive when x≥2q. Thus any erasure run of length a costs at most G(a).

## The concentration inequality

The function G is superadditive. Since x_(t+1)−x_t is q or q+1, increasing the maximal run by one step adds exactly one gap of that size to the original cube sum, and hence

    G(t+1)−G(t) = 3d x_t(x_t+d) ≥ 3q x_t²,
    d = x_(t+1)−x_t.

For 1≤a≤t, compare this to G(a)/a. Except for q=1, a=1, x₁=4, we have x_a≤3qa: use x_a≤(q+1)(a+1), or x₁≤3 in the remaining case. Therefore G(a)/a≤x_a³/a≤3q x_a²≤3q x_t². In the exceptional case G(1)=4³−2·2³=48, while even the first relevant increment is at least 3·4·5=60. Summing from t=b to b+a−1 with b≥a gives G(a+b)≥G(a)+G(b). Thus all erasure runs together cost at most G(e). Some contiguous e-erasure block attains it by the maximal-sum property, and the leftover gaps are balanced. This is a cubic-cost proof; it does not assert majorization of every surviving gap list.

## Source crosswalk and replay

The exact loss formula is the [coarse-phase refill theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0150f17266654be3d29ee3406f6ed405400957a9/sources/project-zeros-same-object-phase-bank-exact-refinement-and-sparse-loss.md). In the original release the nonnegative same-object sum is assembled using [M79233, w035470](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M79233.lean#L185-L189), and the L² comparison is [M06609, w559687](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L54). These are operations on maps of one filtration. The [MIT index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and the [parallel reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6) were rechecked; the arithmetic comparison still does not supply a shared input law and named phases across actual primes.

```js

const fl=x=>x**3-x;
function opt(k,m,e){
 const lower=[k,m,e,Math.ceil(k*(e+1)/m)];const q=k-lower[3],l=m-e-1;
 const z=Math.floor(q/l),r=q%l, bound=fl(lower[3])+(l-r)*fl(z)+r*fl(z+1);
 const g=Array.from({length:m},(_,j)=>Math.floor((j+1)*k/m)-Math.floor(j*k/m));
 let worst=0,arg;
 for(let msk=1;msk<(1<<m);msk++)if(msk.toString(2).replace(/0/g,"").length===m-e){
   const A=g.map((_,i)=>i).filter(i=>msk>>i&1);
   let val=0;for(let j=0;j<A.length;j++){
    let s=0;for(let i=A[j];i<(A[j+1]??A[0]+m);i++)s+=g[i%m];val+=fl(s);
   }
   if(val>worst){worst=val;arg=msk;}
 }
 return [bound,worst,g,arg];
}
let tested=0, masks=0;
for(let m=4;m<=11;m++)for(let k=m;k<=4*m;k++)for(let e=1;e<m-1;e++){const z=opt(k,m,e);if(z[0]!==z[1])throw Error([k,m,e,z]);tested++;}
if(tested!==1160)throw Error("coverage");
console.log(tested);
```
