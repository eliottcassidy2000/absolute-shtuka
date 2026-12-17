# Feedback really helps after pooling twelve binomial wings

The [fixed-read subset-sum criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb42b6b767ab03195c6fa69542515849478b5fbf/sources/project11-pooled-binomial-wings-unbounded-support-and-named-reads.md) asks which labels must be read after a pooled Frobenius profile is known. Consider twelve separated wings of degrees 2,4,…,24, each restricted to first-root extensions 1 or 2. Their exact worst-case budgets are:

- one fixed named bank for all pooled profiles: **8**;
- a fixed named bank selected *after seeing the pooled profile*: **8**;
- later named reads depending on earlier named answers: **7**.

The same three numbers are all equal for 2,…,11 wings in the analogous even-degree sequence. This is not an optimization of unlabeled common extension thresholds or of the terminal Witt witness.

**Concrete field.** The prime p=55441 satisfies p−1=55440, divisible by every degree 2,…,24 in the bank. Fix a generator g of F_p^×. For the wing of degree 2i choose either X^(2i)−1 or X^(2i)−g^i. Frobenius on the first roots is identity, on the second it multiplies by −1 (raise any root to p−1); hence exactly the two required cycle lengths occur. If required, choose translations giving pairwise disjoint geometric root sets across wings, for both choices in each wing. At any step fewer than 48·264 translations can make a root of either new option coincide with one previously reserved, below the size of the base field. Translation by a base-field element changes no Frobenius profile.

The pooled counts reveal s, the sum of the labels i with the nontrivial return length, and nothing more. A named read reveals membership of one i. For state (U,s), where U is the unread label subset and s the remaining sum, if its fiber has size ≤1 stop. Otherwise the optimal remaining budget is the minimum over i where both branches are feasible of one plus the maximum of the budgets at (U\{i},s) and (U\{i},s−i). This is exhaustive by conditioning on the first chosen label; a constant read cannot help. At central sum s=39 the fiber has 124 distinct subsets, yielding the seven-bit lower bound, and no bank of seven labels separates that single fiber.

```js
function run(n){
 const N=1<<n,R=n*(n+1)/2+1,S=new Uint16Array(N);
 const C=new Uint8Array(N*R),D=new Uint8Array(N*R),PC=new Uint8Array(N),ds=new Uint8Array(N);
 C[0]=1;
 for(let m=1;m<N;m++){
  const lo=m&-m,i=31-Math.clz32(lo),t=m^lo,w=i+1,z=S[m]=S[t]+w, a=m*R,b=t*R;
  PC[m]=PC[t]+1;
  let unique=true;
  for(let s=0;s<=z;s++){
   C[a+s]=Math.min(2,C[b+s]+(s>=w?C[b+s-w]:0));
   if(C[a+s]>1)unique=false;
  }
  if(unique)ds[m]=PC[m];
  else for(let j=m;j;j&=j-1)ds[m]=Math.max(ds[m],ds[m^(j&-j)]);
  for(let s=0;s<=z;s++)if(C[a+s]>1){
   let best=255;
   for(let j=m;j;j&=j-1){
    const bit=j&-j,v=32-Math.clz32(bit),k=(m^bit)*R;
    if(s>=v&&C[k+s]&&C[k+s-v])best=Math.min(best,1+Math.max(D[k+s],D[k+s-v]));
   }
   if(best===255)throw Error("no splitting query");D[a+s]=best;
  }
 }
 const adaptive=Math.max(...D.slice((N-1)*R)),fixed=n-ds[N-1];
 if(n===12){
  const central=Array.from({length:N},(_,i)=>i).filter(m=>S[m]===39);
  if(central.length!==124||Array.from(PC).some((c,k)=>c===7&&new Set(central.map(m=>m&k)).size===124))
    throw Error("conditioned fixed reads");
 }
 return [fixed,adaptive];
}
const r=Array.from({length:11},(_,i)=>run(i+2));
if(JSON.stringify(r)!=="[[0,0],[1,1],[1,1],[2,2],[3,3],[3,3],[4,4],[5,5],[6,6],[7,7],[8,7]]")
 throw Error(r);
```

Atlas comparison: the [named Rule 90 sensor](https://github.com/eliottcassidy2000/abstract-structures/blob/991fc0e3e2bb7a77b25aa6c2660af8f392ec056a/abstract-concepts/rule90-one-neighbor-retains-the-stable-clock.md) keeps a designated position before folding. Here the pooled observation creates a fiber rather than a clock, and the remaining ambiguity determines which named position should be read next.
