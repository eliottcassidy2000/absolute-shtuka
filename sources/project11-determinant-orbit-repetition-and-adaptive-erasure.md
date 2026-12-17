# Repeated determinant probes: optimal multiplicities and adaptive erasures

[Hadamard's fault rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/32044bbe8f06e8711542d4c3d7eb9a948e542d41/sources/project11-clustered-determinant-fault-tolerance-orbit-cover.md) gives the exact distinct-orbit budget. Combine it with the [all-depth clustered perturbation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/464e31e19545f669790b351a244edbd445f40451/sources/project11-clustered-probes-wild-cutoff-and-all-depths.md): repeated reports obey the same deletion criterion at arbitrary precision, and the optimal search has a short integer form. Marking erasures also yields an exact adaptive budget, often far smaller than repeating every orbit in a fixed bank.

Let w₁≥⋯≥w_q be the distinct available nonzero powered Frobenius orbit sizes in the permitted field, J the required number of addresses, d=2u+v for u false whole reports and v marked erasures. If q=0 and J>0 the task is impossible; if J=0 no reports are needed.

## Fixed bank with repetitions

Let m_i≥0 count reports on orbit i and n=Σm_i. Then the bank works exactly when
```
 n − max { Σ_(i∈S)m_i : Σ_(i∈S)w_i < J } > d.
```
The max is a zero-one knapsack of weight cap J−1. The adversary can retain every report on a deficient address set S, deleting exactly its complement. Conversely any deletion leaving insufficient addresses retains no more reports than this maximum. If deletion is below threshold, the genuine unramified-root invisible-slot hard pair gives identical values on the surviving addresses; that pair still works against arbitrary lifts or repeated conjugates.

**Canonical multiplicity search.** Among minimum banks there is one whose multiplicities are nonincreasing as orbit sizes decrease; within each equal-size group the multiplicities differ by at most one. For the first reduction, if a larger orbit has fewer reports than a smaller one, swap the multiplicities. Only sets containing the larger but not the smaller can become more valuable; substitute the smaller orbit in such a set to see its new profit was already admissible. For the second reduction, in one size group the contribution to knapsack with any prescribed number of items is the sum of that many largest multiplicities. Equalizing two entries that differ by at least two cannot increase any such partial sum. Balance each sorted size group, which keeps the ordering between groups. This reduces the exact minimum-report algorithm to enumerating sorted size-group totals and a budget-J knapsack, rather than enumerating evaluation fields, lifts, and whole report vectors. If Σw_i≥J then repeating every orbit d+1 times is a finite upper bound; otherwise even clean probes are insufficient.

For instance, use p=3, h=3, evaluation degree f=2. Cubing permutes the eight nonzero addresses; the orbit weights are (2,2,2,1,1). At two deletions the sharp fixed budgets for J=1,…,8 are **3,3,4,5,7,8,12,15**. For J=6, multiplicities (2,2,2,1,1) suffice; no all-distinct bank works. For J=8 every orbit is required and must have three copies. The all-depth construction places those thresholds in the actual clustered-root sector even when J≥p.

## Adaptive erasures: exact n₀+v

When u=0 let n₀ be the least number of distinct largest orbit weights whose sum reaches J. The optimal worst-case count is exactly **n₀+v**, provided addresses suffice. For the upper bound, query these n₀ orbits, reissuing an erased query immediately until it succeeds, then continue. For the matching lower bound the adversary marks the very first v queries erased and gives constant answers thereafter. If the algorithm uses fewer than n₀ un-erased reports, their distinct address union falls short of J, so the all-depth clustered hard pair follows the same deterministic transcript. At J=8 in the five-orbit example, two erasures require fifteen fixed reports but only seven adaptive ones. No analogous claim is made here for unflagged false reports with feedback.

Archive moves: the [Golay marked-clock adaptive separation](https://github.com/eliottcassidy2000/math/blob/aff5aa9b244f40c7801589e3603ec1895d9a6ff3/research/rule90-golay-overlap-parity-sharp-fixed-adaptive-phase-banks.md), [Paley physical-edge fault budgets](https://github.com/eliottcassidy2000/math/blob/e0705d8b6ee8c034606aa6cffe588f5f9c103ed1/research/paley-seven-sparse-physical-edge-sharp-period-noise-banks.md), and [the projective calibration suffix](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c430f6eb6aa0a5f48ad1662c213a9e8049c51e67/sources/project04-coherent-tower-finite-precision-scale-calibration.md). A physical report and the addresses it carries are deliberately distinct.

```js
const w=[2,2,2,1,1],answer=[3,3,4,5,7,8,12,15];
function good(m,n,J){
 for(let S=0;S<32;S++){
  let a=0,b=0;
  for(let i=0;i<5;i++)if(S>>i&1){a+=m[i];b+=w[i];}
  if(b<J && n-a<=2)return false;
 }
 return true;
}
for(let J=1;J<=8;J++)for(let n=1;n<=answer[J-1];n++){
 const m=[];
 function rec(i,left,cap){
  if(i===5)return !left&&good(m,n,J);
  for(let v=Math.min(left,cap);v>=0;v--){
   m[i]=v;if(rec(i+1,left-v,v))return true;
  }
  return false;
 }
 if(rec(0,n,n)!==(n===answer[J-1]))throw Error([J,n]);
}
```
