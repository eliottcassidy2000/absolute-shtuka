# Exact two-read costs for small named Newton registers

The [one-read rank–ramification law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6acd499ec4d7e299a911c9a7aaaf8208efb44761/notes/project04-named-newton-exact-rank-ramification-tradeoff.md) keeps the single scalar tag of each block. Here the coefficient ring is unchanged and tags are not used (not even integral shifts), but several ordinary Newton polygons may be read. Each report includes a chosen nonnegative number of unmodified copies of each already-named block. Omission is allowed. Minimize **total direct-sum rank across reports**, not peak rank or number of coefficient slots. The depths are arbitrary integral depths, including ∞ by omission from the finite polygon. This is a fixed local register, not an arithmetic descent or a lower bound for the [fractional companion-tag model](https://github.com/eliottcassidy2000/math/blob/b68a11dfb4f476f33bdbda6fbab15d9b2bf8ffcc/research/project04-named-newton-farey-companion-rank-law.md).

For g named blocks of equal rank d, the exact minimum total rank for at most two untagged reports, in units of d, is
```
g:       1  2  3  4   5   6   7   8   9  10
rank/d:  1  2  4  6  10  14  22  30  46  62
```
In all these cases balancing the names between two independently binary-coded reports is optimal. Seven is the first case in which the elementary box bound alone is not enough. Its gap is closed by a lattice polygon argument; nine is settled here by exact enumeration only.

## Subset sums characterize named recovery

Assign to block i a column v_i of its multiplicities across reports. At slope h the vector of observed weights, divided by d, is the sum of v_i over the blocks of depth h. Thus the subset-sum map must be injective, and then it is sufficient, including when some depths are ∞ (they are the remaining names). For necessity, duplicate a subset sum and assign two fixed finite depths to each subset and its complement; all report polygons agree on the two lists. This is the multi-dimensional version of single-read binary multiplicities.

If the report sizes in native units are S_1,…,S_t, injectivity requires Π(S_j+1)≥2^g. By the arithmetic–geometric mean inequality, for t dividing g the exact total cost is t(2^(g/t)−1), reached by disjoint equal binary banks. In two reports, for g=3,5 even the sum one below the balanced-bank cost fails this box bound. For g=7 the only boxes with total ≤21 and enough grid sites are contained in the (9,12) or (10,11) capacity boxes, up to exchanging the reports.

## Why seven names cannot fit in total rank 21

Write v_i=(a_i,b_i), X=Σa_i, Y=Σb_i. Every subset sum lies in the lattice zonotope Z=Σ[0,v_i]. If the columns span both real directions, the boundary lattice contribution is Σ gcd(a_i,b_i), and the area is Σ_(i<j)|det(v_i,v_j)|: grouping parallel segments gives the boundary lengths and the usual segment-addition area formula. Pick's theorem then gives the exact lattice-point count
```
|(Z ∩ Z²)| = 1 + Σ_i gcd(a_i,b_i) + Σ_(i<j)|a_i b_j − a_j b_i|.
```
If the columns lie in one direction the same expression reduces to the lattice length plus one. Compare this with (X+1)(Y+1). Each mixed column (both entries positive) loses at least two sites through (a_i b_i+a_i+b_i−gcd(a_i,b_i)). Each pair of mixed columns loses at least two more via (2 min(a_i b_j,a_j b_i)). Thus m mixed columns lose at least m(m+1) sites. The two candidate boxes contain 130 or 132 lattice sites, while seven independent subset bits need 128. So at most one column may be mixed.

No cost below the best partition is possible with at most one mixed column, for **any** number of blocks. With no mixed column the two axes are already a partition. With one mixed column (a,b), the horizontal and vertical subset-sum sets A,B form a Cartesian product. Its translate by (a,b) must be disjoint from that product, so either A and A+a are disjoint, or B and B+b are disjoint. In the first case, the entire x-width must fit one more subset bit than the number of horizontal columns, while the y-width already accommodates all vertical columns. The box cost is at least the binary partition that gives this extra bit to the first report. The other case is symmetric. This proves the rank-22 lower bound for seven without computation.

## Nine-name finite check

At total cost 45 the volume filter leaves six capacity boxes (17,28), …, (22,23); increasing a capacity pads every lower-cost candidate into one of them. Enumerate nonzero columns in nondecreasing total weight (ties by first coordinate), rejecting repeats by strict index increase. The subset-sum mask stores the index aw+b with stride w=Y+1, so a shift by a column has no carry when the remaining budget test passes. The old and shifted sets must not intersect. Counts of visited nodes are 82610, 84110, 85348, 85990, 86373, and 86536, with no solution. The partition into four and five names costs 15+31=46.

```js
function fit(g,X,Y){
 const w=Y+1,vec=[];
 for(let a=0;a<=X;a++)for(let b=0;b<=Y;b++)if(a+b)vec.push([a,b,a+b,BigInt(a*w+b)]);
 vec.sort((x,y)=>x[2]-y[2]||x[0]-y[0]);
 let seen=0;
 function go(i,k,x,y,S){
  seen++;
  if(!k)return [];
  if(vec.length-i<k)return null;
  if(x+y<k*vec[i][2])return null;
  for(let j=i;j<=vec.length-k;j++){
   const [a,b,c,d]=vec[j];
   if(k*c>x+y)break;
   if(a>x||b>y)continue;
   const T=S<<d;if(S&T)continue;
   const tail=go(j+1,k-1,x-a,y-b,S|T);
   if(tail)return [[a,b],...tail];
  }
  return null;
 }
 const solution=go(0,g,X,Y,1n);
 return {X,Y,seen,solution};
}
function test(g,S){
 const out=[];
 for(let x=0;2*x<=S;x++){const y=S-x;if((x+1)*(y+1)>=2**g)out.push(fit(g,x,y));}return out;
}
```
The replay entry point above is `test(9,45)` (returns the six exhausted boxes). `test(7,21)` independently returns the two exhausted boxes. The general odd-g optimum is not claimed.

The lattice-move link is [Newton containment in a tournament carrier](https://github.com/eliottcassidy2000/math/commit/c002fb256450e8d1f65ded285f614e227d120adc): replacing a zonotope by its axis bounds loses addresses at the corners. Here the loss counts unavailable subset addresses, not missing valuations on an actual prime tape.
