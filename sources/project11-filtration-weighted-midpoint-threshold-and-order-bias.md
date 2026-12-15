# A strict majority is needed for weighted Project 11 averaging to retain an associator direction

**Scope:** exact consequence in the finite-dimensional subspace-lattice specialization of the released filtration metric. This is not a claim about a weighted step in the released arithmetic proof or the construction of a common object across places.

## Source and model

The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/d9c7d2b9141067d372fb4c5f52c47ebe68e6afc6/RationalAbc/LocalEstimate/FiltrationOperations.lean) calls attention to the bracket order. In the original Lean, [M79233](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79233.lean) declares w706848 and v812981, the lower and minimality inequalities for the least meet-at-sum filtration. [M99878](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M99878.lean) w541394 identifies the box sum with twice the metric midpoint, using the source's uniquely characterized interpolation v767560.w626702. [M68411](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M68411.lean) w561736 computes squared distance as the joint step-grade difference integral.

Use the three bracketed sums X_A,X_B,X_C and common midpoint M from [Heraclitus’s exact triple defect](https://github.com/eliottcassidy2000/absolute-shtuka/blob/796b78139a2b1e3b7a0233578bf3a27824b81a0d/sources/heraclitus-project11-filtration-associator-and-common-midpoint-20261215.md). Their common pieces agree outside W/D. Inside W/D they have grade 2 on R_i/D and grade 1 on its quotient, while M is scalar grade 3/2. Distinct R_i/D are complementary, each of dimension δ. Put ρ=√(δ/2), so all pairwise distances are 2ρ and M is their common midpoint. The case δ=0 is trivial.

## Intrinsic weighted minimizer: exact formula

Let nonnegative weights w_A,w_B,w_C sum to one. Minimize J(Y)=Σ_i w_i d(Y,X_i)^2 over all filtrations, not just bracketed or split competitors.

* If every w_i≤1/2, then M is the unique minimizer and J(M)=ρ². Write the objective as the sum of the three pair averages with coefficients 1−2w_k for the pair omitting k. These coefficients are nonnegative and sum to one. Each positively weighted pair average is at least ρ² by the triangle inequality and convexity of squaring, with equality only at its unique midpoint M.
* If p=w_i>1/2, the unique minimizer is on [M,X_i] at normalized radius s=2p−1. Indeed for t=d(Y,X_i), the two other distances are at least max(0,2ρ−t). The resulting scalar lower bound p t²+(1−p)max(0,2ρ−t)² is minimized at t=2ρ(1−p), uniquely. The point on [M,X_i] at that distance achieves equality since [X_i,M] lies on both geodesics to the other leaves. When p<1, equality for any other positive weight places Y on its unique geodesic to X_i and pins its position. For p=1 the minimizer is X_i. The optimal squared loss is 4ρ² p(1−p).

For p>1/2 the two moving grades are 1+p on R_i/D and 2−p on its quotient. This can be read from pairwise adapted bases and the joint metric. The grade≥3/2 carrier is W until a strict majority exists, then R_i. A read at integer grade 2 still sees just D for every p<1. At fixed p>1/2 the three possible outputs are 2ρ(2p−1) apart, so metric error strictly less than ρ(2p−1) permits worst-case identification of the named direction by nearest output. At equality the common midpoint is compatible with all three. No unmarked grade list tells which direction prevailed.

## Why chained weighted midpoints mislead

First interpolate X_i,X_j using relative weights w_i/(w_i+w_j), then interpolate the result to X_k with weight w_k. Zero-weight steps may be dropped. The first point is on the heavier of i,j's rays at radius ρ·|w_i−w_j|/(w_i+w_j). The second geodesic goes through M to X_k (the relevant subsegments are portions of a geodesic between endpoints), so the signed radius towards k is
```
ρ·(w_k − |w_i−w_j|).
```
A negative sign lies on the heavier initial ray. If a strict majority is in the first pair, this equals the intrinsic answer; if the majority comes last, the binary update overshoots by 2ρ·min(w_i,w_j). For three equal weights the intrinsic output is M, whereas the chained output moves one third of the way toward the last bracket, giving grades 5/3 and 4/3 and raising the objective by ρ²/3=δ/6. The binary recipe therefore produces a visible carrier even with no weighted majority at all.

For Dujella’s equal-count 53/59/73 bank the source fixture has δ=1, so equal-weight chained averaging manufactures one of the three distinct grade≥3/2 directions at squared loss penalty 1/6. This doesn't alter the arithmetic intersection of place kernels. Whether a specific source consumer needs a named carrier rather than a dimension bound is the next audit. No weighted-averaging call site has been inferred from the unweighted Lean theorems.

## Archive transfers

- [September weighted midpoints in a planar path network](https://github.com/eliottcassidy2000/math/blob/e0d07ab7d54bbbcd884f38d9a74421beccfcf058/05-knowledge/results/nc2_weighted_midpoint_overnight_hexagon_sep05.md): retain which individual paths meet the decorated midpoint; scalar path counts lose this observer. Its total positivity is a separate planar-network fact, not a filtration inequality.
- [Hurwitz finite-address closure](https://github.com/eliottcassidy2000/math/blob/e0d07ab7d54bbbcd884f38d9a74421beccfcf058/07-reflections/lrc14-hurwitz-finite-address-branch-closure-spine-codex-s252.md): a legal scheduler output is not necessarily the terminal marked atom. In this model the scheduling bias is explicitly the signed radius above, not an arithmetic exit certificate.
- [June tournament vote dictionary](https://github.com/eliottcassidy2000/math/blob/e0d07ab7d54bbbcd884f38d9a74421beccfcf058/07-reflections/fkn-arrow-and-the-tournament-as-a-vote.md): the strict majority is of weights on whole bracketings, not of individual pairwise arc votes. Pairwise majority can cycle; it cannot be used to recover our intrinsic weighted flag.

## Replay

The F2 plane has three line choices. For weight denominator 24 and grades on the grid from 1 to 2, verify 325 weighted instances against all 316,875 candidate flags, count 363 suboptimal orders, and check the strict-majority-first identity. This checks the finite model; the proof above is not grid-dependent.

~~~js
const D=24, labels=[1,2,3], T=2*D, bases=labels.map(j=>[j,D,2*D]);
const m=[1,3*D/2,3*D/2];
function d2(a,b){
 return a[0]===b[0] ? (a[1]-b[1])**2+(a[2]-b[2])**2 : (a[1]-b[2])**2+(a[2]-b[1])**2;
}
function F(x,w){return bases.reduce((z,b,j)=>z+w[j]*d2(x,b),0);}
function ray(i,s){return [i+1,(3*D-s)/2,(3*D+s)/2];}
let cases=0, tests=0, bias=0;
for(let i=0;i<=D;i++)for(let j=0;j<=D-i;j++){
 const w=[i,j,D-i-j], p=Math.max(...w), I=w.indexOf(p);
 const answer=p*2>D ? ray(I,2*p-D) : m;
 const cost=F(answer,w);
 if(cost!==(2*p>D?2*D*p*(D-p):D**3/2))throw Error('cost');
 for(const h of labels)for(let l=D;l<=T;l++)for(let u=l;u<=T;u++){
  const x=[h,l,u], c=F(x,w);
  if(c<cost||c===cost&&d2(answer,x)!==0)throw Error('best flag');
  tests++;
 }
 for(let k=0;k<3;k++){
  const other=[0,1,2].filter(t=>t!==k).sort((a,b)=>w[b]-w[a]);
  const a=w[k]-Math.abs(w[other[0]]-w[other[1]]);
  const iter=a>=0?ray(k,a):ray(other[0],-a);
  if(F(iter,w)<cost)throw Error('binary update');
  if(p*2>D && k!==I && d2(iter,answer)!==0)throw Error('heavy first');
  if(F(iter,w)>cost)bias++;
 }
 cases++;
}
console.log({cases,tests,bias});
~~~
