# Unequal conductor depths: an internal Smith exponent can move, but one tied seam still suffices

The [common split-conductor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/44f8a31627f91581f1235a12f3d939993d5bb992/sources/project04-split-conductor-smith-two-extremes-one-seam.md) changes only the extreme Smith exponents. For a split star with different conductor depths on its arms, that conclusion fails, yet the one-extra-read limit survives. The archive's [nonunit Ferrers axes](https://github.com/eliottcassidy2000/math/commit/a2bc682bc6988ba3ae95d300cec6213e05a0e892) likewise keep named depths after stripping units; the separate depths matter here.

Let O be a DVR with uniformizer π and let c_i≥0 for i>0. The comparison order consists of x with x_i≡x_0 mod π^(c_i). Multiplication by a tuple Q in this order has diagonal entries Q_i and one additional column with d_i=(Q_i−Q_0)/π^(c_i), in the basis (1,…,1), π^(c_i)e_i. Write a_i=v(Q_i). All Q_i are assumed nonzero. For a proper minor size k, let x be the kth smallest nonanchor valuation, and S the sum of the first k−1. The kth determinantal valuation is exactly

    S + min(x,a_0, min_{i>0}[ v(d_i)+max(0,x−a_i) ]).

Every nonzero minor either is diagonal or uses one off-diagonal entry and k−1 diagonal entries away from 0 and i; the latter size has precisely the penalty max(0,x−a_i). The full valuation is Σ a_i. Successive differences yield the Smith exponents without any uniform-depth assumption.

## Minimal extra information after scalar reads

Conditional on preserving every a_i under integral specialization, all arms with a_i≠a_0 have their divided-difference valuation forced: min(a_i,a_0)−c_i. For tied arms put μ=min_{i:a_i=a_0,i>0}v(d_i), with minimum of an empty set +∞. The entire unknown part of every proper determinantal valuation is **the same scalar μ**, entering as μ+max(0,x−a_0). If it never strictly wins against the scalar and unequal-arm alternatives then the branch reads alone suffice. If it strictly wins at any proper k, the necessary and sufficient extra test is that at least one old minimizing tied seam preserve its valuation. Indeed every term can only rise, so any loss at those minima strictly raises a prefix where they were strictly needed; preserving one keeps all prefixes. A single chosen minimizing seam supplies a sufficient residue-polynomial test.

## Small counterexample and a specialization witness

For c=(1,2), Q=(π²,π,π⁴), the branch exponents are (1,2,4) and the glued exponents are (0,1,6): the middle exponent moves, not just the extremes.

For the same depths and Q=(π²,π,π²(1+T)), the generic glued profile is (0,1,4). At T=0 all three scalar branch valuations stay fixed at (2,1,2). The previously minimizing tied seam disappears; the glued profile becomes (0,2,3). Here the *smallest* glued exponent stays fixed, because the unequal arm already pays for it. Looking only at the smallest exponent or at branch valuations misses the change.

This is an explicit local Smith comparison, not a construction of an absolute shtuka.

## Minor replay

```js

const p=3n;
function v(x){if(x===0n)return Infinity;let a=0;while(x%p===0n){x/=p;a++;}return a;}
function det(A){if(!A.length)return 1n;let d=0n;for(let j=0;j<A.length;j++)d+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(row=>row.filter((_,k)=>j!==k)));return d;}
function subsets(n,k){let a=[];function f(s,b){if(k===b.length){a.push(b);return;}for(let j=s;j<n;j++)f(j+1,b.concat(j));}f(0,[]);return a;}
let g=17, checked=0;
function rand(n){g=(1664525*g+1013904223)>>>0;return g%n;}
for(let r=2;r<=5;r++)for(let rep=0;rep<400;rep++){
 const q0=BigInt(rand(600)-300)||1n,c=Array.from({length:r-1},()=>rand(5)), pi=c.map(h=>p**BigInt(h));
 const q=[q0,...pi.map(z=>{let t=q0+z*BigInt(rand(120)-60);return t||z;})];
 const A=q.map((a,i)=>q.map((_,j)=>i===j?a:j===0?(a-q0)/pi[i-1]:0n));
 const a=q.slice(1).map(v).sort((x,y)=>x-y);
 for(let k=1;k<=r;k++){
  let x=Infinity,R=subsets(r,k);
  for(const I of R)for(const J of R)x=Math.min(x,v(det(I.map(i=>J.map(j=>A[i][j])))));
  let z=q.map(v).reduce((t,h)=>t+h,0);
  if(k<r){const y=a[k-1],S=a.slice(0,k-1).reduce((t,h)=>t+h,0);
   z=S+Math.min(y,v(q0),...q.slice(1).map((s,i)=>v(s-q0)-c[i]+Math.max(0,y-v(s))));
  }
  if(x!==z)throw Error('minor check');
  checked++;
 }
}
if(checked!==5600)throw Error('count');

```
