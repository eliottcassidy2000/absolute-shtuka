# Ternary genus banks: the counting bound can fail, but not in the leading term

Use the [synchronized scalar-index model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eed693885f7077380eac90dfed0e871153298b4/sources/project11-synchronized-indices-ideal-class-sign-budget.md). A full genus a+B, B=2A, needs a list in B whose binary subset sums cover B and whose total is 2a, by [the sign-to-subset conversion](https://github.com/eliottcassidy2000/math/blob/be8f8e27082e25fcbbed35d45964daec21193d09/research/project11_full_genus_signed_cube_exact_index_exponents_20261215.md). Its word length k gives ambient index exponent 2k in that model. Nothing here synchronizes integral maps or asserts the existence of class groups of every displayed shape. This finite question is an additive-basis problem in the sense of [Alon, Linial and Meshulam](https://doi.org/10.1016/0097-3165(91)90045-I); here the list is chosen rather than adversarially supplied as a collection of linear bases.

**Exact small ranks.** For B=(ℤ/3)^d the optimal length is 2d for d=1,2,3,4,5, regardless of the target total. In particular rank three needs six factors, although counting allows five. Rank five needs ten, although counting allows eight. At rank 12 an explicit 23-term bank already beats doubled bases.

**Asymptotic.** For any finite odd-order B of cardinality N≥3, each prescribed total can be attained in
`ceil(log₂ N) ≤ k ≤ floor(log₂(N ln N))+1`.
Hence for elementary ternary rank d the optimal length is d log₂3+O(log d). Even when the small-rank doubling pattern holds, it cannot hold in all ranks.

## Prescribed total, then greedy covering

In odd order multiplication by 2 is invertible. If a covering list has total T, flipping the signs of the terms in the subset summing to (T−t)/2 produces total t without losing coverage: changing individual signs translates the entire subset-sum set. Thus the prescribed total adds no cost in odd B.

For an existing subset-sum set S, appending g replaces S by S∪(S+g). Average over g: the fraction left uncovered is the square of the old uncovered fraction, since each ordered pair in the complement appears under one translate. Choose a shift leaving at most this average. Starting from {0}, after k shifts the uncovered fraction is at most `(1−1/N)^(2^k)<exp(−2^k/N)`; it is zero when the bound is below 1/N. Counting gives the opposite inequality. The same greedy bound for covering works in even order, where appending one extra term is enough to specify a total but sign flipping alone need not be.

## Exact finite obstruction in the ternary case

An effective bank spans B. Use d of its columns as coordinate vectors and write the remaining s extra columns as a d×s matrix. After choosing the extra subset, the coordinate bank can add either 0 or 1 in every row. Thus a target excludes exactly one of the three possible extra offsets in each coordinate. Surjectivity is equivalent to this statement: deleting one fiber of each row form on {0,1}^s can **never** cover the whole s-cube. It is a finite hyperplane cover with named directions and arbitrary translates.

For d=3,s=2 there are four extra subsets and three possible offset values in each row. In one row some value is shared by two subsets, so it can delete both. The other two rows can delete the remaining two separately. Therefore no five-factor bank exists. For general d, restrict candidate rows to one representative of every projective direction over ℤ/3, since rescaling a row merely renames its fibers. A zero row kills coverage immediately. Row order is immaterial but repetitions are allowed. Enumerate increasing multisets. At each step retain only inclusion-maximal unions of deleted fibers, and reject a bank as soon as a union equals the cube. This is exact because adjoining another fiber preserves inclusion. The surviving multisets by d, starting at d=0, are:

| s | Surviving counts by d |
|--:|---|
| 1 | 1, 1, 0 |
| 2 | 1, 4, 7, 0 |
| 3 | 1, 13, 85, 285, 0 |
| 4 | 1, 40, 810, 10664, 76999, 0 |

A failing depth cannot become feasible by adding more rows. Conversely two copies of each coordinate generator cover, so these tests prove 2d for every d through five, without assuming a classification of additive bases.

The rank-12 example starts with the 12 coordinate vectors and appends the base-three encodings
`325004,81322,466931,383248,182525,93005,313672,216510,320690,35033,143258`
(little-endian ternary coordinates, digitwise addition mod 3). The set sizes grow from 4096 to 531441. The prefix of the arithmetic exponent is consequently determined in the small abstract cases: exponent 12 for a ternary rank-three full genus, rather than 10 from counting alone. The rank-12 bank is only an upper bound.

### Replays

```js
{
function search(s,maxD){
 const M=1<<s,full=(1<<M)-1,types=[];
 for(let k=0;k<3**s;k++){
  let z=k,a=[];for(let i=0;i<s;i++){a.push(z%3);z=Math.floor(z/3);}
  if(a.find(v=>v)!==1)continue;
  const masks=[0,0,0];
  for(let b=0;b<M;b++){let sum=0;for(let i=0;i<s;i++)if((b>>i)&1)sum+=a[i];masks[sum%3]|=1<<b;}
  types.push({a,masks});
 }
 const counts=[],w=[],path=[];
 function rec(start,T){
  const d=path.length;counts[d]=(counts[d]??0)+1;
  if(!w[d])w[d]=path.map(j=>types[j].a);
  if(d===maxD)return;
  for(let i=start;i<types.length;i++){
    let U=new Set,ok=true;
    next:for(const m of T)for(const q of types[i].masks){let h=m|q;if(h===full){ok=false;break next;}U.add(h);}
    if(!ok)continue;
    // Only maximal covered sets matter; union with another fiber preserves inclusion.
    const A=[...U];const B=A.filter(x=>!A.some(y=>x!==y&&(x&y)===x));
    path.push(i);rec(i,B);path.pop();
  }
 }rec(0,[0]);return {s,counts,w};}
console.log(search(1,3));console.log(search(2,4));console.log(search(3,6));console.log(search(4,7));
}
{
const Q=729,N=Q*Q, tab=[];
for(let a=0;a<Q;a++){const row=new Uint16Array(Q);for(let b=0;b<Q;b++){let x=a,y=b,v=0,p=1;for(let i=0;i<6;i++){v+=((x%3+y%3)%3)*p;p*=3;x=(x-x%3)/3;y=(y-y%3)/3;}row[b]=v;}tab.push(row);}
let points=[];for(let m=0;m<4096;m++){let j=0,p=1;for(let i=0;i<12;i++){if((m>>i)&1)j+=p;p*=3;}points.push(j);}
let flags=new Uint8Array(N);for(const p of points)flags[p]=1;
let seed=23490814;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const shifts=[],steps=[points.length];
const tr=(x,lo,hi)=>lo[x%Q]+Q*hi[Math.floor(x/Q)];
for(let i=0;i<11&&points.length<N;i++){
 let gain=-1,best=-1;
 for(let j=0;j<16;j++){
  const w=rand()%N,lo=tab[w%Q],hi=tab[Math.floor(w/Q)];let count=0;
  for(const x of points)count+=1-flags[tr(x,lo,hi)];
  if(count>gain){gain=count;best=w;}
 }
 const lo=tab[best%Q],hi=tab[Math.floor(best/Q)],len=points.length;
 for(let j=0;j<len;j++){const y=tr(points[j],lo,hi);if(!flags[y]){flags[y]=1;points.push(y);}}
 shifts.push(best);steps.push(points.length);
}
if(points.length!==N)throw Error(JSON.stringify(steps));
console.log({shifts,steps});
}
```
