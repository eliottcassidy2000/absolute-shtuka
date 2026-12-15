# Moving a named Roth axis: interlacing and a sharp Smith-change budget

In the [strict binomial branch model with named axis shifts](https://github.com/eliottcassidy2000/math/blob/0f59610351eee594268f8d3e12a98b876ec8e6ec/research/heraclitus_roth_axis_monomial_shifts_smith_cycle_interleaving_20261215.md), let λ_i(q), in ascending order, be the normalized Smith orders of the generic-donor matrix with row shift q, indexed i=1,…,d. The full cycle has generic nonzero determinant. The total of λ_i is zero and its last order is d−1. This note compares two shifts directly, without pricing their matchings independently.

For a change q→q+r mod d, 1≤r<d, put μ_i=λ_i(q+r)+r. Then
```
λ_i(q) ≤ μ_i ≤ λ_i(q)+d  for all i;
μ_i ≤ λ_(i+r)(q)         for i≤d−r;
sum_i (μ_i−λ_i(q)) = rd, and μ_d−λ_d(q)=r.
```
Consequently the sum of absolute changes in the **normalized** loss profile is at most
```
2[(r−1)(d−r)+max(d−2r,0)].
```
In particular a single shift has sharp total-change budget **2(d−2)**, not 2(d−1), because the last lane is pinned. Sharpness for r=1 comes from j=d−1 and q=0→1. The profiles are (−d+1,0,…,0,d−1) and (−1,…,−1,d−1), as in the two consecutive positions in the cycle model. For general r the displayed expression is an upper bound; no assertion of attainment for every (d,r).

## The row move giving this comparison

Work in the common basis x^i on x^d=y^d. Relative to q, shift the physical output row r places and multiply the corresponding r wrapping rows by y^d. After removing the common increment y^r this is exactly the new normalized matrix: a row label b becomes b'=b+r mod d, and its entry exponent changes by b−b'=−r plus d for a wrap. So μ is the Smith profile after a row permutation and a diagonal factor D with r entries y^d and d−r entries 1. One can add a harmless overall scalar to both matrices to work integrally.

Transpose. For the original transposed image L=M^T R^d and the new L'=M^T D R^d (permute columns first as needed), y^dL⊆L'⊆L and L/L' has at most r generators. Modulo y^n the minimal number of generators of the image lattice is the number of Smith orders <n. Enlarging from L' to L adds at most r generators at every n, and inclusion of modules over this principal local quotient cannot decrease their minimal generator count (equivalently use the dimension of the subspace killed by y). These facts give coordinatewise monotonicity and the interlacing. The diagonal factor adds rd to the determinant valuation. The last normalized exponent stays d−1: the (d−1)-minor with the smallest row and largest column omitted always has a unique matching, independently of q.

For the total-change bound set t_i=μ_i−λ_i(q). The last t_d=r contributes zero normalized change. The first d−1 have 0≤t_i≤d and sum r(d−1). The convex function sum |t_i−r| reaches a maximum with all but at most one t_i at endpoints 0,d: move any two interior t_i apart while keeping their sum. At an extremum take r−1 values d, one value d−r, and the remaining values zero. The sum of positive normalized changes is (r−1)(d−r)+max(d−2r,0); the changes sum to zero, so doubling it proves the formula.

The 15,826 replay cases check the interlacing and total-change inequality against independent cycle minimum matchings through d=18. They include both directions of the sharp one-step change. The change here acts on a named coordinate lattice; it is not mere permutation of the surviving cells and it is not a construction of any terminal Roth witness.

## Archive routes

The [five-index coincidence ledger](https://github.com/eliottcassidy2000/numerology/blob/main/5/README.md), [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [weighted staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md), and [mixed-precision norm question](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md) keep physical Smith directions separate from the total. The adjacent [overlapping safe disclosure LP](https://github.com/eliottcassidy2000/absolute-shtuka/blob/940dcf72a8fc1e9ebba6b7106b2e170877a914b2/notes/overlapping-carry-disclosure-downset-lp-integrality-gap.md) similarly distinguishes a feasible fractional profile from a realized named partition. For that side the [marked read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), [projected-spread obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md), [cap-four count](https://github.com/eliottcassidy2000/numerology/blob/main/4/1797257298-reversal-window-and-cap-four-clock.md), and [global frontier](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson) suggest a source test: does the actual operation replace a few rows on one chart, or does it choose a different projected slice? Interlacing only addresses the first.

## Replay
```js
const mod=(x,d)=>(x%d+d)%d;
function gcd(a,b){return b?gcd(b,a%b):a;}
function path(a,t){
  let x=Array(t+1).fill(Infinity),prev=x.slice();x[0]=prev[0]=0;
  for(const w of a){const c=x.map((v,j)=>j?Math.min(v,prev[j-1]+w):0);prev=x;x=c;}return x[t];
}
function smith(d,j,q){
 let a=[];for(let i=0,l=0;l<d;l++,i=mod(i+j,d)){const k=mod(i+j,d);a.push(i-mod(i+q+j,d),k-mod(k+q,d));}
 const f=[0];for(let t=1;t<d;t++)f.push(Math.min(path(a.slice(1),t),a[0]+path(a.slice(2,-1),t-1)));f.push(0);
 return f.slice(1).map((x,i)=>x-f[i]);
}
let checks=0,equalities=0;
for(let d=2;d<=18;d++)for(let j=1;j<d;j++)if(gcd(j,d)===1)for(let q=0;q<d;q++)for(let r=1;r<d;r++){
 const x=smith(d,j,q),y=smith(d,j,(q+r)%d),z=y.map((v,i)=>v+r);
 if(z.some((v,i)=>v<x[i]||v>x[i]+d||(i+r<d&&v>x[i+r])))throw Error('interlace');
 const l1=x.reduce((s,v,i)=>s+Math.abs(v-y[i]),0), ceiling=2*((r-1)*(d-r)+Math.max(d-2*r,0));
 if(l1>ceiling)throw Error([d,j,q,r,x,y,l1,ceiling]);
 if(l1===ceiling)equalities++;
 checks++;
}
console.log({checks,equalities});
```
