# One marked prefix carry, with exact loss on every branch

In the [common-origin lattice model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e798bfc665e493981185b43a68d4a7ed8bcab7a0/sources/heraclitus-project-zeros-many-grid-sharp-rectangularity-test.md), two separately rounded branches must compare the **same** integral change of prefix. The prefix does not need to be stored in full. In the model below the complete response of all continuations is one finite cyclic carry, with exact modulus, constructive witness, and an independent finite modular replay.

## Set-up and theorem

A common prefix has indices 0 through r, integer weights w_i>0 and nested inverse widths q_i|q_(i+1). Rational weights can be scaled simultaneously to integers. Keep the base representative pinned and write Δu_i=m_i/q_i for an integral change of each physical grid representative, m_0=0. Its normalized row innovation is y_j=q_j(u_j−Σ_(i<j)w_i u_i/W_(j−1)), where W_j=Σ_(i≤j)w_i. Impose Δy_j∈Z within the prefix: the old innovation phases must agree, but the physical lifts need not. Put a_j=q_j/q_(j−1), F_j=q_j Σ_(i≤j)w_i Δu_i, and h_0=0. The **exact reachable subgroup** for F_j is h_j Z, with

    h_j = gcd(w_j, a_j lcm(h_(j−1), W_(j−1)/gcd(W_(j−1),a_j))).

Use lcm(0,k)=0. At the named branching point let W=W_r and h=h_r. For any later width q=λq_r, preserving the same anchored prefix and holding its subsequent *normalized innovations* unchanged induces physical stride displacement λF_r/W. It is integral exactly when the phase λF_r/W mod 1 vanishes. For a bank of multiplier reads λ₁,…,λ_s the least exact carry alphabet (for F_r=h k) has size

    B = lcm_i [ W/gcd(W, λ_i h) ].

The register is k mod B. For any nested arm only the first observed multiplier matters for *joint* recoverability of all its later phases; the individual later phases may have smaller orders. Dropping an arm forgets exactly B/B' states per class, where B' is the retained lcm. If all reads start strictly later, take λ_i at each actual first read; do not invent the omitted early phase. For an uninterrupted dyadic arm read at a delay of L rungs its own alphabet is N/gcd(N,2^L), N=W/gcd(W,h). After v₂(N) rungs its remaining odd register rotates by doubling with exact order ord_(N_odd)(2) as a permutation. For N_odd=1 the phase is trivial.

## Proof and marked witness

Because F_j=a_j F_(j−1)+w_j m_j, the old row innovation changes by m_j−a_j F_(j−1)/W_(j−1). It remains integral exactly when F_(j−1) is a multiple of W_(j−1)/gcd(W_(j−1),a_j). Intersect the previously reachable subgroup with that subgroup and then add w_j Z. This gives the stated gcd-lcm recurrence including the anchored base. Conversely every element of the resulting subgroup can be expressed as this sum by Bézout, and unwinding builds one single integral prefix. Thus no independent sign or lift choices were granted to the branches.

Holding subsequent y's fixed leaves the change of representative equal to the old change of weighted mean: immediately after the prefix it is F_r/(q_r W), and adding a point with that exact same displacement does not alter the mean displacement. Multiplying by each q gives the claimed stride displacement. Two integers k differing by less than one full congruence class cannot merge unless W|λ_i h(k−k') for every observed i. The least positive period is exactly B. Every residue in that quotient occurs because h Z was proved reachable. The recurrence is an exact dictionary for differences of marked representatives, not a promise that a prescribed difference has small height or occurs among nearest lifts.

## Two charts

- With 21 equal-weight prefix atoms (r=20), h=1. A branch multiplying the inverse width by 3 reads only a seven-state carry; another multiplying by 7 reads only three states. Together they need all 21. For example, F_r=7 is invisible to the first branch and visible to the second. No change of the already placed prefix is needed to inspect the second phase.
- With dyadically nested widths starting q₀=1 and weights (1,2,3,4,5,6), the reachable generators after the successive added rows are (2,3,2,5,6). Thus W=21 but the attainable carry already has only seven states. Multiplying by 3 preserves all seven; multiplying by 7 forgets them entirely. Here the limiting register comes from actual integer prefix compatibility, not merely from the total mass.

The overlap with the [same-physical-word tests](https://github.com/eliottcassidy2000/math/blob/9e5ea9fe950aaf8fb4631700fb47a7c74bb7ebd1/research/riemann-gilbreath-tight-spacing-runs-and-density.md) is the named prefix rather than the shape of the windows. For reconstruction, this extends the [two-row nearest-lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59e62877bf29c9590e9aa3a4da61196c6656bbdb/sources/project-zeros-paired-lattice-rounding-exact-gain.md) and [three-row loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb3f50bb1b63261d88bb0f1519aece04a0f34aac/sources/project-zeros-five-layer-three-row-exact-dyadic-loss.md) calculations in a different direction: it finds the exact information to retain before optimizing, not a new loss bound. The actual [Lean rounding step](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105) supplies the L² loss estimate, not the common nested integer chart assumed here. Neither an integral height bound nor cross-prime descent is inferred.

## Exact independent replay

The finite checkpoint modulus at row j−1 is a multiple of both the checkpoint modulus at j and W_(j−1). Thus the direct propagation never discards any information needed to test the next row. The check compares all reachable residue classes, not just their number.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a? a/gcd(a,b)*b : 0;
function compare(w,a,N){
 const r=w.length-1,W=w.map((_,j)=>w.slice(0,j+1).reduce((x,y)=>x+y,0));
 const M=Array(r+1);M[r]=N;
 for(let j=r;j>0;j--)M[j-1]=lcm(M[j],W[j-1]);
 let R=new Set([0]),h=0;
 for(let j=1;j<=r;j++){
  const P=new Set(),s=a[j-1],z=w[j],m=M[j];
  for(const x of R)if((s*x)%W[j-1]===0)
   for(let k=0;k<m/gcd(z,m);k++)P.add((s*x+z*k)%m);
  R=P;h=gcd(z,s*lcm(h,W[j-1]/gcd(W[j-1],s)));
  const g=gcd(h,m);
  if(R.size!==m/g||[...R].some(x=>x%g))throw Error("residue subgroup");
 }
 return h;
}
let cases=0;
for(let x=1;x<=4;x++)for(let y=1;y<=4;y++)for(let z=1;z<=4;z++)
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(const n of [6,7,11]){
 compare([x,y,z],[a,b],n);cases++;
}
if(cases!==3072||compare([1,2,3,4,5,6],[2,2,2,2,2],21)!==6)throw Error("coverage");
```
