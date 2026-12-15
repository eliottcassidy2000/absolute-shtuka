# Multi-tag Newton ranking: a near-sharp lower bound and exact first 42 sizes

[Gauss's Farey companion theorem](https://github.com/eliottcassidy2000/math/blob/b68a11dfb4f476f33bdbda6fbab15d9b2bf8ffcc/research/project04-named-newton-farey-companion-rank-law.md) assigns each named factor one fractional tag. Here a factor may use **any finite number of fractional tags simultaneously**, with arbitrary positive integer copy counts. All factor ranks are d, and tags are normalized to [0,1), so that taking the floor of a tagged slope gives its underlying integer depth. The base DVR stays unchanged. This is still a local named companion construction, not an arbitrary integral observation functor or a Lean build.

**Result.** The optimal rank remains Gauss's one-tag value for every g≤42. In particular 24 names still cost **121d**, though naive counting of possible readouts would allow 120d. As g grows the multi-tag optimum obeys
```
(2π / (3 sqrt(3S))) d g^(3/2) − O(d g log(2g))
   ≤ rank ≤ (π/3) d g^(3/2) + O(d g log(2g)),
S = sum_{j≥1} (log2(1+1/j))³.
```
The leading constants in units of d are about **1.03506 versus 1.04720**. We do not settle whether multiple tags ever improve rank beyond the checked sizes.

## Named subsets become dissociated columns

A reduced fraction f=a/b uses b native-rank units per copy, since its companion is T^b I−ϖ^a A^b. Put the copy counts for factor i in column i of a nonnegative integer matrix, rows indexed by fractional tags. If two subsets of columns have the same vector sum, give the corresponding named subsets depth zero and their complements depth one (use inputs 1 and ϖ). The two inputs produce identical characteristic polynomials, not merely identical Newton polygons. Conversely, if all subset sums are distinct then for every integer depth the row-wise multiplicities at that depth, after division by bd for each row, identify its named subset. The names missing from all finite slopes are exactly the zero inputs. Thus injectivity of the binary-to-integer matrix map is equivalent to named recovery in this normalized direct-sum class.

For independent fair bits selecting the g columns, the row totals have joint entropy g bits. Row f with total copy count C_f has support in 0,…,C_f, so subadditivity gives g≤Σ_f log2(C_f+1). But the scalar entropy of weighted fair bits is often strictly below this raw support bound. For the finite result we compute rigorous scalar entropy upper bounds over all integer partitions of C when C≤31, and use the support bound for larger C. A knapsack over tags gives a global entropy upper bound at each rank. This is a lower bound even though it ignores dependencies across rows. At normalized rank 120 the certified entropy is at most 23.875 bits, not enough for 24 labels. The same comparison at one below the single-tag optimum works for g=1,…,42. We then use the single-tag construction as the matching upper bound.

## Asymptotic support bound via marginal entropy

Write R=rank/d and l_j=log2(1+1/j). Buy j-th marginal capacity at a tag of denominator b for cost b; it contributes l_j bits to the support bound. For any τ>0,
```
g ≤ τR + Σ_{j≥1} Σ_{b≥1} φ(b) [l_j−τ b]_+.
```
This dual inequality discards all integer and prefix restrictions and so cannot overstate the lower bound. Using Σ_{b≤X}φ(b)=3X²/π²+O(X log(2X)) and its weighted partial sum Σ_{b≤X} bφ(b)=2X³/π²+O(X² log(2X)), the double sum is S/(π²τ²)+O(τ^(−1) log(2/τ)) as τ→0. To see the error, sum O(τ^(−1) l_j² log(2/τ)) over j with l_j≥τ; the omitted main-term tail l_j<τ is bounded because l_j is comparable to 1/j. Choose τ=sqrt(3S/(π²g)) and rearrange to obtain the displayed rank bound. The coefficient can be approximated with a certified series remainder via l_j≤1/(j ln 2).

This joins Gauss's denominator count to the [marked-versus-unmarked observer distinction](https://github.com/eliottcassidy2000/each-problem/commit/5f51af93f669b22da698060fade2167ee880ebc7): more simultaneous channels increase the possible marginal readouts, but the shared subset must still be named without collision. As a caution, replacing scalar entropy by the straight line between binary capacities is false: weights (1,1,2,2,5,9) at total 20 give 4.3195 bits, above the line's 4.3125. One cannot infer exact all-size optimality from that shortcut.

## Integer-certified entropy replay

The atanh series for log uses sixteen terms. For each normalized argument in [1,2], the unscaled remainder is at most 2(1/3)^33/[33(1−1/9)]; at scale S below this is less than one unit. Termwise flooring costs fewer than sixteen more. That is why the interval width 17 is safe. Only integer operations are used for those bounds; the knapsack stores integers smaller than 2^53 and is exact.

```js
const S=1<<22, P=BigInt(S), ln=(a,b)=>{
 let z=0n;for(let j=1;j<32;j+=2)z+=2n*P*(a**BigInt(j))/(BigInt(j)*(b**BigInt(j)));
 return z;
};
const L2=ln(1n,3n),U2=L2+17n, lc=new Map();
function logs(n){if(lc.has(n))return lc.get(n);
 const N=BigInt(n),k=N.toString(2).length-1,m=1n<<BigInt(k),L=ln(N-m,N+m);
 const v=[k*S+Number(P*L/U2),k*S+Number((P*(L+17n)+L2-1n)/L2)];
 lc.set(n,v);return v;
}
const ent=[0];
for(let C=1;C<=31;C++){
 let best=0;
 function part(left,min,counts,j){
  if(!left){let z=0n;for(const x of counts)if(x>1)z+=BigInt(x)*BigInt(logs(x)[0]);best=Math.max(best,j*S-Number(z/(1n<<BigInt(j))));return;}
  for(let w=min;w<=left;w++){
   const q=Array(counts.length+w).fill(0);
   for(let i=0;i<counts.length;i++){q[i]+=counts[i];q[i+w]+=counts[i];}
   part(left-w,w,q,j+1);
  }
 }
 part(C,1,[1],0);ent.push(best);
}
const B=280;for(let C=32;C<=B;C++)ent.push(logs(C+1)[1]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let dp=new Float64Array(B+1),slots=[];
for(let b=1;b<=B;b++)for(let j=0;j<b;j++)if(gcd(b,j)===1){
 let q=dp;dp=Float64Array.from({length:B+1},(_,t)=>{let w=q[t];for(let c=1;b*c<=t;c++)w=Math.max(w,ent[c]+q[t-b*c]);return w;});
 for(let w=b;w<=B;w*=2)slots.push(w);
}
slots.sort((a,b)=>a-b);let tot=0;
for(let g=1;g<=42;g++){tot+=slots[g-1];if(!(dp[tot-1]<g*S))throw Error("uncertified name count "+g);}

if(dp[120]!==23.875*S)throw Error("24-name certificate");
```
