# Exact closed-point budgets for preserving a matrix Smith profile

The [Gauss lift behind M95360](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M95360.lean#L146-L171) lets us read a polynomial coefficient valuation before specialization. [The Smith specialization extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a6eba6237fbf2e920c8b1110338882d6841ad55/sources/heraclitus_project04_gauss_lift_smith_profile_and_closed_point_budget.md) uses one minimizing minor for each size, of degree at most jD. It left a question: can arbitrary obstructions with these separate budgets actually be minors of **one** matrix? Yes. A valuation-weighted Hessenberg matrix realizes every such obstruction.

## Exact test

Fix a DVR O with uniformizer π and residue field k, a set S of designated closed points of the affine k-line, and integers r≥1, D≥0. Consider r-by-r matrices with entries in O[T] of degree at most D, interpreted over the Gauss DVR before evaluating. Even if restricted to full-rank matrices, a point of S preserving the entire generic Smith profile is universally guaranteed **if and only if** the distinct defining monic irreducibles for S cannot be assigned to bins of capacities
[
D,quad 2D,quad ldots,quad rD,
]
with each irreducible spending its degree in one bin. Evaluation at a closed point is over an integral unramified lift with that residue, as in the preceding Gauss calculation; the assertion is independent of which lift is used. For a possibly infinite S, the same criterion applies, with packing automatically impossible. For a restricted set of sizes J one just deletes the bins not in J and asks to preserve those determinantal minima. For the usual field extension menu, take S to be all finite closed points of degree at most h.

**Upper direction.** For each size j, choose a minor with minimum Gauss valuation and strip its π-content. Its nonzero residue has degree at most jD. If every address in S failed, its irreducible would divide at least one of these residue polynomials; assign it to the first such bin. The assigned factors are distinct. This works in particular for arbitrary size subsets, rank-deficient matrices (ignore identically zero sizes), or simultaneous banks of matrices (unite the bins).

**Sharp construction.** Take a proposed packing. In bin j multiply its assigned factors and pad by a power of T to make a monic polynomial P_j of degree exactly jD. Put P₀=1. Construct H over k[T], lower Hessenberg with ones on the first superdiagonal, zeros above, and entries of degree at most D, so every leading principal determinant equals P_j. In row j, expansion gives
[
det H_{[j]}=sum_{i=1}^{j}(-1)^{j+i}H_{ji}P_{i-1}.
]
The cofactor above the last row is P_{i-1} because the other diagonal block is triangular with diagonal ones. Divide P_j by P_{j-1}, divide the remainder by P_{j-2}, and continue down to P₀. Set H_{ji} to the resulting signed quotients. The first quotient has degree D, and each later quotient has degree less than D. For D=0, the first quotient is 1 and the rest are zero. Thus the construction simultaneously sets all leading minors without relaxing the entry degree.

Lift H coefficientwise to O, and put A_{ij}=π^{i+j} H_{ij} for indices beginning at one. The leading j-minor has Gauss valuation j(j+1), because its normalized reduction is P_j. Every other j-minor has valuation at least j(j+1)+1, since some row or column index must be larger. The leading minor is the unique minimum. At a closed point, the generic profile is preserved precisely when *every* P_j stays nonzero there. In particular the packing produces a bad actual matrix at all designated addresses; no assumption of independence between its actual minors is made. For the restricted size version, padding unrequested P_j has no effect on which minima are tested. The same construction per matrix proves exactness for separate matrix banks.

## Why the separate bins matter

Over F₃, consider just the three quadratic addresses defined by T²+1, T²+T+2, and T²+2T+2. In rank three with entry degree one they cost six degrees in total, equal to 1+2+3. Yet only the bins of sizes 2 and 3 can carry a quadratic, so the three addresses are *always sufficient*, unlike what a single six-degree budget might suggest. Conversely, whichever factors do pack can all fail in one matrix. For example,
[
H=egin{pmatrix}1+T&1&0\1&2+T&1\1&2&1+Tend{pmatrix}
]
over F₃ has leading minors 1+T, 1+T², and T(T²+T+2). Weight this H by π^{i+j} to realize the obstruction at the corresponding finite addresses.

The algebraic mechanism is an exact one-sided transfer along the triangular board: row j can prescribe the new determinant in the mixed-degree basis of earlier determinants, without editing any old row. A valuation offset makes that leading comparison the only one that matters at its scale. This separates the finite Smith specialization problem from Project 04's global compatibility/height inequality, which it does not prove.

## Replay

The code tests the prescribed determinants directly on 3,000 finite cases and outputs the displayed example.
```js
const m=x=>(x%3+3)%3;
function z(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
function add(a,b,s=1){return z(Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]??0)+s*(b[i]??0))));}
function mul(a,b){if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return z(c);}
function div(a,b){a=a.slice();const q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){const k=a.length-b.length,c=m(a.at(-1)*b.at(-1));q[k]=c;for(let j=0;j<b.length;j++)a[j+k]=m(a[j+k]-c*b[j]);z(a);}return [z(q),a];}
function det(A){if(!A.length)return[1];let d=[];for(let j=0;j<A.length;j++)d=add(d,mul(A[0][j],det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))),j%2?-1:1);return d;}
function realization(P,D){let H=[];for(let k=1;k<P.length;k++){let s=P[k],row=Array(P.length-1).fill([]);if(k<row.length)row[k]=[1];for(let j=k;j;j--){let [q,t]=div(s,P[j-1]);if(q.length>D+1)throw Error('entry degree');row[j-1]=q.map(c=>m((k+j)%2?-c:c));s=t;}if(s.length)throw Error('leftover');H.push(row);}return H;}
let seed=20261216;function trit(){seed=(1664525*seed+1013904223)>>>0;return seed%3;}
let minors=0;
for(let D=1;D<=4;D++)for(let r=1;r<=5;r++)for(let a=0;a<50;a++){
 const P=Array.from({length:r+1},(_,k)=>Array.from({length:k*D},trit).concat(1));
 const H=realization(P,D);
 for(let k=1;k<=r;k++){if(String(det(H.slice(0,k).map(row=>row.slice(0,k))))!==String(P[k]))throw Error('minor');minors++;}
}
const demo=realization([[1],[1,1],[1,0,1],[0,2,1,1]],1);
console.log(JSON.stringify({minors,demo}));
```
