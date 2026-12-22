# Mixed residue-tree Smith calculus for the integral Galois Cauchy bank

22 December 2026. All-prime local linear algebra extension of [Heraclitus's source-compatible integral Cauchy bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/742595c16842ded7e1a1b011fd5f55091c9cb5f5/research/heraclitus-project03-source-galois-cauchy-integral-trace-erasure-minors.md), and complementary to Parmenides's confluent dualizing evaluation. This is not a new geometric source descent or an absolute shtuka.

## Exact theorem

Over a DVR O, with uniformizer pi and normalized valuation v, take distinct integral red points z_1,...,z_d and distinct integral blue points y_1,...,y_b. The two lists may intersect. Set A_ij=prod_(l!=i)(z_l-y_j), the ordinary integral Cauchy weight matrix (y=-c). Allow an arbitrary subset of active rows R0 and surviving columns C0. The product in A still uses **all** d red points. For each k let D_k be the least valuation of a k-minor of A[R0,C0], D_0=0. Infinity means no nonzero minor. Then D_k is exactly the minimum of a two-color tree energy, specified below. For all finite D_k, the Smith exponent lambda_k=D_k-D_(k-1); thus the number of recoverable directions at each precision and the largest precision loss follow without evaluating any determinant.

For a residue ball B of depth h>=1, put N_B=#all red points in B, a_B=#selected rows in B, b_B=#selected columns in B. Select k rows from R0 and k columns from C0. The energy is

 E = sum_(h>=1, B mod pi^h) [binom(a_B,2)+binom(b_B,2)+(N_B-a_B)b_B].

If an unselected red equals a selected blue, E=infinity. Otherwise it is finite. For each ball the same term equals binom(a_B-b_B,2)+(N_B-1)b_B (the binomial is the polynomial for signed integer arguments). The local cost is not the sum of two independent shore energies unless every cross difference is a unit.

Proof: Heraclitus's polynomial minor formula gives the pair products of selected red differences, selected blue differences, and unselected red/selected blue cross differences. A valuation is the number of positive depths at which the two endpoints remain in a common residue ball. Counting the three classes yields the displayed sum, including actual cross coincidences. Minimize over selected sets and use the determinantal-ideal characterization of Smith normal form. No generic-place hypothesis is required.

The minimum is computable recursively. At each node store F_B(a,b), the smallest descendant-inclusive cost for selecting a eligible red and b surviving blue points. Sum the node cost and the minimum convolution of its children's F over compatible splits (a,b). At a leaf where all points are literally equal, forbid b>0 and N_B>a, and otherwise use zero terminal loss beyond that level. Root has no cost. Compress an edge with h identical ball counts by multiplying its cost by h. This works for any finite valued point configuration of finite depth after exact coincidences are merged. Counts N_B retain inactive rows: replacing N_B by the number of active rows gives the wrong calculation! A direct DP uses O(k^2) cells per node and O(k^4) per binary convolution, for a fixed k, and can provide an attaining minor by backtracking. The same states give all D_k up to k at once. Exact erasure masks are handled by marking eligible leaves, not rebuilding the arithmetic product.

## Good cross regime: an exact separated phase law

When all z_i-y_j are units, the cross term vanishes everywhere. For a finite list S, write e_S(k)=min over k-subsets of sum of pair valuations. Then D_k=e_R0(k)+e_C0(k). Each e is computed by a single-color tree recurrence. In fact a greedy p-ordering gives e_S(k): at each node child incremental costs are nondecreasing (inductively), and adding the common binomial(k,2) adds k-1 to its successive increments. Merge the sorted child incremental costs, then add k-1; the result is again nondecreasing. Thus no factorial estimate is necessary. This is the valuation-tree mechanism underlying [Bhargava's P-orderings](https://doi.org/10.1090/S0894-0347-09-00638-9). The full mixed tree adds a genuine coupling to the two independently optimized factorials.

For the special case of exactly k active rows, exactly k surviving columns, the largest lost exponent in the cross-unit case is

 max_(i in R0) sum_(l in R0\i) v(z_i-z_l) + max_(j in C0) sum_(t in C0\j) v(y_j-y_t).

Indeed deleting the most expensive vertex from each full pair-energy minimizes its (k-1)-minor energy. For an arbitrary larger bank the same last exponent is read from the two increment lists, using the actual surviving columns.

If all red points are in one common residue and v(z_i-z_l)=h for i!=l, while blue points are pairwise incongruent and cross-units, then the Smith exponents are exactly 0,h,...,(k-1)h. This makes the distinction between total discriminant loss and last direction loss precise: the determinant cost is h*k*(k-1)/2, but worst recovered-coordinate precision loses only (k-1)h. Conversely, if the blue list is exactly the red list (perhaps reordered), A is diagonal up to permutation, with entries prod_(l!=i)(z_l-z_i). The same mixed DP reduces to sorted derivative valuations. This is the ordinary trace's different rather than the confluent dualizing pairing.

For any full-column-rank observation map (transpose orientation of A), exact Smith exponents describe its cokernel on the measured lattice; in Smith coordinates an input residue modulo pi^r is recoverable from measurements modulo pi^(r+lambda_max), and the worst coordinate needs that precision. No assertion that arbitrary projective-law evaluations lift across a nonreduced fiber is made.

## Exact integer specialization replay

function dp(z,y,p){
 const r=z.length,b=y.length,L=Math.min(r,b), out=Array(L+1).fill(Infinity);
 // integer inputs; distinguish distinct values by enough p-adic digits
 let depth=1,range=Math.max(...z,...y)-Math.min(...z,...y);while(p**depth<=range)depth++;
 function node(R,C,k){
  let map=new Map([[0,0]]),w=b+1;
  if(k===depth){map=new Map();for(let a=0;a<=R.length;a++)for(let c=0;c<=C.length;c++){if(c&&R.length>a)continue;map.set(a*w+c,0)}}
  else {let groups=new Map(),pw=p**k;
   for(let [A,side] of [[R,0],[C,1]])for(let x of A){let q=((Math.floor(x/pw)%p)+p)%p;if(!groups.has(q))groups.set(q,[[],[]]);groups.get(q)[side].push(x)}
   for(let [RR,CC] of groups.values()){let D=node(RR,CC,k+1),next=new Map();for(let [i,v] of map)for(let [j,u] of D){let a=Math.floor(i/w)+Math.floor(j/w),c=i%w+j%w;if(a>L||c>L)continue;let key=a*w+c;next.set(key,Math.min(next.get(key)??Infinity,u+v))}map=next}
  }
  if(k)for(let [i,v] of map){let a=Math.floor(i/w),c=i%w;map.set(i,v+a*(a-1)/2+c*(c-1)/2+(R.length-a)*c)}
  return map;
 }
 const m=node(z,y,0);for(let i=0;i<=L;i++)out[i]=m.get(i*(b+1)+i)??Infinity;return out;
}
function v(a,p){a=a<0n?-a:a;if(!a)return Infinity;let n=0;while(a%BigInt(p)===0n){n++;a/=BigInt(p)}return n}
function det(A){if(!A.length)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
function choose(n,k){let a=[];function go(i,p){if(p.length===k){a.push(p);return}for(let j=i;j<=n-k+p.length;j++)go(j+1,[...p,j])}go(0,[]);return a}
function brute(z,y,p){let A=z.map((_,i)=>y.map(c=>z.reduce((s,t,j)=>i===j?s:s*BigInt(t-c),1n)));return Array.from({length:Math.min(z.length,y.length)+1},(_,k)=>Math.min(...choose(z.length,k).flatMap(I=>choose(y.length,k).map(J=>v(det(I.map(i=>J.map(j=>A[i][j]))),p)))))}


Random deterministic sample: 960 two-list instances at 2,3,5,7, 3885 exact determinantal minima agree with independent all-minor BigInt evaluation. Negative coordinates and cross coincidences allowed. Example p=2, z=(-12,-1,-9,8,0), y=(15,-4,7,20), D=(0,3,6,10,15), Smith exponents (3,3,4,5). Another p=2, z=(-15,-1,-17,19), y=(8,17,-16,0,18,9), D=(0,0,2,6,15), exponents (0,2,4,9). The tree proof is general; these are finite controls.

## Archive connections

* [May scalar-puncture moat](https://github.com/eliottcassidy2000/math/commit/5c5056f3eef2f4f583e77bb55fae58a9537661f7): old LRC14 finite shell radius one 56 cells and radius two 112. The omitted coordinate is not a new independent object; here inactive red labels remain in N_B and continue to price the observed bank.
* [March central-factorial W-polynomial](https://github.com/eliottcassidy2000/math/commit/78f6558a2e28f92713d2bdb1ead76adbadcebcea): prior computed hierarchy b_{k,j}=b_{k-1,j-1}+j²b_{k-1,j}; here a quadratic occupancy cost drives exact min-plus recurrences, rather than the same integer-valued polynomial.
* [August Rule 30 odometer regrading](https://github.com/eliottcassidy2000/math/commit/c44f1be09146f3f1d1cd20ef13596e215171fa93): the audited next-innovation depth regrades each dyadic distance; substituting its rooted distance tree gives the very same energy compiler for pair-cost data (not necessarily a literal Cauchy matrix if its distances do not come from actual ring elements).

The two-color binomial occupancy is a tournament edge count, and (N-a)b a directed bipartite edge count. This is a literal weighted graph on each residue level. It records where the determinant budget is paid, rather than treating a global rank as enough.
