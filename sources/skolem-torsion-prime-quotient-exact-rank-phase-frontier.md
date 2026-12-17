# Exact torsion-phase rank and fault budgets on a prime quotient

The [torsion Skolem screen](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7f367888144aade842e729ff95189a9b93cd7c2/sources/skolem-torsion-dominant-packets-fourier-rank-and-effective-tail.md) gives the trace bound |S||B|≥Lr, and the [period-subgroup test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb09dafe5cdca56c0be36b44fd11297fe31ac251/sources/skolem-torsion-packet-equality-via-period-subgroups.md) characterizes its equality. When S is periodic and its quotient is prime, one can compute the whole common-space rank, even when B cuts through the annihilator cosets. In particular the next phase after a full block can incur a fixed toll.

Let L=hp, p prime, and let S be the inverse image of T⊆Z/p under reduction modulo p, with s=|T|≥1. The subgroup H of step p has order h. Label an annihilator coset by c mod h, and let b_c count B in that coset, which has size p. Then

    dim {x : supp x ⊆ S, supp F x ⊆ B}
      = Σ_c max(0, s+b_c−p).

A nonempty phase set B is the **exact union of live phases** of some rank-r packet whose **exact base union is S** iff every nonempty coset portion has b_c≥p−s+1 and 1≤r≤Σ_c(s+b_c−p)_+. No partial coset below that floor can contribute even a single live phase.

## Block proof

Write a marked base as t+pℓ with t∈T and ℓ=0,…,h−1. Fourier transform each ℓ-fiber at c, getting g_c(t). This is an invertible Fourier change of basis independently for each t. At frequencies c+h j, the original transform is the p-point Fourier transform of g_c(t) after the diagonal twist ζ_L^(ct). This uses no assumption that h and p are coprime: the term from ℓ·j is always integral. Different c blocks are independent.

By [Chebotarev's prime Fourier minor theorem as proved in Tao's uncertainty paper](https://arxiv.org/abs/math/0308286), a rectangular submatrix has rank the smaller side. In one block the p−b_c missing phases impose rank min(s,p−b_c) on the s available base entries. Subtracting gives the dimension formula. In any positive-dimensional block, requiring any additional specified live phase to vanish lowers its dimension by one. Removing any one base slot likewise lowers dimension by one, by the same minor theorem. Thus each named phase and all marked base slots individually occur somewhere in the common space (for a base t+pℓ, use a single active block and invert the ℓ-transform). A generic vector avoids that finite collection of proper hyperplanes simultaneously. Extend it to an r-dimensional subspace of that space. This can be done over the cyclotomic field and denominators cleared, so the result fits the integral coefficient convention for torsion packets.

## Sharp thresholds, including the cost of a marked split

With exactly k occupied phase cosets, feasibility requires 1≤k≤h and r≤ks. The smallest number of live phases is

    k(p−s) + max(r,k).

Each block must contribute at least one dimension; the sum must reach rank r. Conversely distribute max(r,k) over k integers in [1,s], and choose that many dimensions via the phase-count formula. With no constraint on k, minimize to obtain

    b_min(r)=r+(p−s)⌈r/s⌉       (1≤r≤hs).

The price of opening a new occupied block is p−s before paying for its first independent dimension. For instance L=28, s=3, r=4 costs **12** live phases (one whole 7-block and one 5-block), versus **10** from the trace bound alone. If the template forces three occupied blocks it costs **16**. The nonsplit case L=49 has the same two budgets for the same s,r,k. If r is a multiple of s, full blocks recover the trace equality in the earlier theorem.

There is a separate exact **measurement** consequence. If the base support S is known, the goal is to decode an arbitrary coefficient row on S, and one report is a single chosen Fourier phase, write n_c for the number of distinct observed phases in block c. Once every n_c≥s, the evaluation code has distance min_c(n_c−s+1) because each prime block is full spark and the blocks are independent. Thus correcting e arbitrary reports and f flagged erasures requires and suffices to read at least s+2e+f phases **in each coset**, or h(s+2e+f) in total; this is impossible if s+2e+f>p. This concerns known-support finite Fourier measurements with a known phase frame. It does not address non-torsion Skolem, cross-place transport, or Lean acceptance.

## Exact algebra replay

The proof uses complex/cyclotomic Fourier matrices. As a separate check, the script tests the twisted block dimension over split finite fields at periods 12, 28, and 49. It checks all nonempty base subsets and all phase subsets for two outer phase choices in each period, totaling 65,136 ranks. Period 49 tests a genuine nonsplit cyclic extension.

```js

function pow(x,e,p){let a=1;while(e){if(e&1)a=a*x%p;x=x*x%p;e>>=1;}return a;}
function rank(A,p){
 const a=A.map(x=>x.slice());let r=0;
 for(let j=0;j<(a[0]?.length??0)&&r<a.length;j++){
  const k=a.findIndex((x,i)=>i>=r&&x[j]);if(k<0)continue;[a[k],a[r]]=[a[r],a[k]];
  const d=pow(a[r][j],p-2,p);
  for(let i=r+1;i<a.length;i++){const c=a[i][j]*d%p;for(let l=j;l<a[i].length;l++)a[i][l]=(a[i][l]-c*a[r][l]%p+p)%p;}
  r++;
 }return r;
}
let cases=0;
for(const [N,q,F] of [[12,3,97],[28,7,337],[49,7,197]]){
 const h=N/q,z=Array.from({length:F-1},(_,i)=>i+1).find(x=>pow(x,N,F)===1&&Array.from({length:N-1},(_,j)=>j+1).every(j=>pow(x,j,F)!==1));
 const val=Array.from({length:N},(_,j)=>pow(z,j,F));
 for(let a=1;a<1<<q;a++){
  const T=Array.from({length:q},(_,j)=>j).filter(j=>a>>j&1);
  for(let b=0;b<1<<q;b++){
    const D=Array.from({length:q},(_,j)=>j).filter(j=>b>>j&1);
    // Two nontrivial outer phase choices when available.
    for(const c of [0,h-1]){
      const R=Array.from({length:q},(_,j)=>j).filter(j=>!D.includes(j)).map(j=>T.map(x=>val[x*(c+h*j)%N]));
      if(T.length-rank(R,F)!==Math.max(0,T.length+D.length-q))throw Error("local rank");
      cases++;
    }
  }
 }
}
if(cases!==65136)throw Error("checked "+cases);

```
