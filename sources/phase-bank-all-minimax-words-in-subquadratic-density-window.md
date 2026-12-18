# All minimax two-erasure banks in the scattered-loss window

[Cauchy's density-window theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/79ab87e6ee45eb989a5c87d864abe643408f469e/sources/cauchy-phase-erasure-exact-density-window-and-two-loss-minimax.md) locates where scattered erasures beat contiguous ones for 1<p<2, and proves balanced-bank minimax in that window. Here is the full equality classification for that design problem.

Suppose 3m/2<k≤5m/3 and Δ=2k−3m≥2. Write r=k−m and s=2m−k, so r+s=m. Let f be any strictly convex cost on positive integers satisfying
```
2f(4)+f(1) ≥ f(5)+2f(2).
```
This includes x^p for 1<p≤2. For two erasures on a k-cycle, **the minimax circular gap words are exactly the words of 1s and 2s with no cyclic 222**. Thus neither mechanical spacing nor the uniqueness of its rotation class is required. The worst attainable score at every such word is
```
2f(4)+(r−4)f(2)+s f(1).
```
The counting formula is explicit. Let B be the coefficient of x^r in (1+x+x²)^s. Then there are mB/s banks containing a pinned grid position (clockwise ordered gap words), and kB/s banks as subsets of the labeled k-cycle. Up to cyclic rotation the count is
```
(1/s) Σ_(d | gcd(r,s)) φ(d) [x^(r/d)](1+x+x²)^(s/d).
```
For example, at (m,k)=(10,16) this gives 25 banks containing grid position 0 and 40 on the labeled grid, agreeing with the [previous small equality case](https://github.com/eliottcassidy2000/abstract-structures/blob/3f5facddde81cd965e8b294649f0e12b2fb2e65f/abstract-concepts/phase-bank-ten-of-sixteen-all-convex-minimax.md).

## Equality proof

Let V be the sorted scattered profile (4,4, then r−4 copies of 2 and s copies of 1). Note that r≥4 in the stated window. For any post-erasure vector of sum k, if its largest component is at least 4 and its two largest sum to at least 8, it majorizes V. In fact each bottom prefix of its remaining entries is at most the corresponding bottom prefix of the balanced integer vector of total k−8; balancing maximizes these bottom prefixes, which are monotone in the total. If the largest component is at least 6, the comparison is always strict: when it equals 6, another component is at least 2 since k≥m+4 and there are m−2 surviving gaps; when it is ≥7 the two-largest condition is automatic. Thus any pre-erasure word with three consecutive gaps summing to ≥6 strictly loses, by merging those three.

Exclude that case. Letters are now at most 3, and every 3 has 1s at both distances one and two. If there are two or more 3s, merge the 1,3,1 around one of them. This gives a 5 and a surviving 3, strictly majorizing V. If there is exactly one 3, there are at least two 11 adjacencies and exactly two 31/13 adjacencies. Since the sum of g_i+g_(i+1)−3 is Δ, one has #22=Δ+#11−2≥2. Those two 22 pairs are disjoint (222 was excluded), so erase both middle phases. The result has two 4s and still has a 3, again strictly majorizing V. Strict convexity makes all these exclusions strict for the score.

What remain are exactly the claimed 1/2 words. They have #22=Δ+#11≥2, so two disjoint 22 merges attain V. Any nonadjacent erasures produce two merge totals at most 4; the maximum is V since the independent merge gain f(a+b)−f(a)−f(b) increases in each input. Adjacent erasures merge a triple, containing at most two 2s. A triple with two 2s has resulting cost relative to V given by f(5)+2f(2)−2f(4)−f(1), nonpositive by hypothesis. Triples with fewer long gaps have smaller merge gain. This proves sufficiency.

For counting, mark one of the s gaps of length one and read the s consecutive runs of 2s after the ones: each length is 0,1,2 and their sum is r. Double-count the marked one over rooted words, or use rotation of those s run lengths for the Burnside expression. For labeled grid subsets, each of the k starting positions can support any clockwise gap word, and each subset has m choices of starting phase.

This classifies the shared-input two-erasure bank, not an absolute-shtuka comparison between arithmetic primes.

## Exact quadratic check

```js
const check = ()=>{
let banks=0,checked=0;const stats=[];
for(let m=3;m<=11;m++)for(let k=m+1;k<=Math.floor(5*m/3);k++)if(2*k-3*m>=2){
const g=[],r=k-m,s=2*m-k;let best=Infinity,win=0;
function visit(){let mx=0;for(let u=0;u<m;u++)for(let v=u+1;v<m;v++){let q=0,j=m-1;while(j===u||j===v)j--;let z=j,b=0;do{b+=g[z];z=(z+1)%m;if(z!==u&&z!==v){q+=b*b;b=0;}}while(z!==j);mx=Math.max(mx,q);}
const pred=g.every((x,i)=>x<=2&&x+g[(i+1)%m]+g[(i+2)%m]<6);
const expected=32+4*(r-4)+s;if(pred!==(mx===expected)||mx<expected)throw Error([m,k,g,mx,expected]);if(mx<best){best=mx;win=1;}else if(mx===best)win++;checked++;}
function rec(t,n){if(n===1){g.push(t);visit();g.pop();return;}for(let x=1;x<=t-n+1;x++){g.push(x);rec(t-x,n-1);g.pop();}}
rec(k,m);
let a=[1];for(let i=0;i<s;i++){const b=new Array(a.length+2).fill(0);for(let j=0;j<a.length;j++)for(let z=0;z<3;z++)b[j+z]+=a[j];a=b;}
if(win*s!==m*a[r])throw Error("count");stats.push([m,k,win,k*a[r]/s]);banks++;}
return {banks,checked,stats};
};
console.log(check()); // 28,374 gap words over five admissible (m,k) pairs.
```
