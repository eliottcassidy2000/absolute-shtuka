# The prime-23 split wild budget has just one gap above its first hit

Use the same first-wild cutoff and moment equations as [Kaczynski's 23 census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md). The budget N counts full packets of p nonzero normalized-residue roots, apart from a possible normalized-zero spare. Allow enough nominal degree for the stated inventory. The complete admissible budgets at p=23 are **18 and every N≥20**. The complete budgets with no spare are **every N≥20**. These are first-wild split determinant statements for all cluster depths, not terminal auxiliary-polynomial nonvanishing.

## Bridge both sizes where full support does not suffice

Write H for holes in F_23^*, E for the multiset of extra packets above one on each occupied site, g=sum(E)-sum(H), and ℓ(t)=sum_{j=1}^{22}t^j/j. The [hole charge criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md) tests every hole c via λ_c=c(1+sum_{u∈E}ℓ(u/c)-sum_{d∈H}ℓ(d/c)). No spare is needed when all these charges are zero and g≠0.

* N=21: H={1,4}, E={21}. Both unscaled charges vanish and g=16.
* N=22: H={1,7}, E={16,21}. Both unscaled charges vanish and g=6.
* N=20: the earlier census already has a no-spare witness, with normalized doubled residue 1 and H={6,9,19}.

For the first row, more literally the finite-log identities are ℓ(21)=ℓ(4)−1 and ℓ(21/4)=ℓ(1/4)−1; the code below verifies these directly. For each valid inventory the named-pair lift in the source constructs actual integer roots at arbitrary cluster depth.

## Full support closes the infinite tail at every odd p≥5

When U=F_p^*, the full j=1,…,p−1 system on second-digit displacement sums S_u is invertible: divide each row by j, leaving the Vandermonde on the p−1 nonzero residues. A full-support inventory lifts without a spare exactly when g=Σm_u u is nonzero. Write m_u=1+e_u and r=N−p+1. The all-ones base has g=0. For any r≥1, put the extras at 1 if p does not divide r; otherwise put r−1 at 1 and one at 2. In either case g≠0. Thus every N≥p works without a spare.

There is an exact full-support inventory count, not just existence. For r≥0 it is
```
(p−1)/p · [binom(N−1,p−2) − 1_(r ≡ 0 mod p) + 1_(r ≡ 1 mod p)].
```
Use an additive-character filter for g=0. For each nontrivial character, the generating function of extras is ∏_{u≠0} (1−z exp(2πi u/p))^−1=(1−z)/(1−z^p). Subtract the resulting uniform zero read and its periodic correction from the unrestricted count. For *every* support, the dilation action on admissible inventories is free: a dilation a fixing the inventory fixes g, but carries g to ag, so a=1. Thus normalize g=1 to count orbits exactly rather than taking a support orbit and having to track its stabilizer. In full support at 23 this gives 22 inventories at N=23 and 242 at N=24.

## Minimal witness replay

```js
const p=23, M=x=>(x%p+p)%p;
const inv=Array.from({length:p},(_,u)=>u?Array.from({length:p},(_,v)=>v).find(v=>u*v%p===1):0);
const L=Array.from({length:p},(_,u)=>{
 let a=1,s=0; for(let j=1;j<p;j++){a=a*u%p;s=M(s+a*inv[j]);} return s;
});
for(const [N,H,E] of [[20,[6,9,19],[1]],[21,[1,4],[21]],[22,[1,7],[16,21]]]){
 const sum=a=>a.reduce((s,x)=>s+x,0);
 const g=M(sum(E)-sum(H));
 const Q=H.map(c=>M(1+sum(E.map(u=>L[u*inv[c]%p]))-sum(H.map(u=>L[u*inv[c]%p]))));
 if(!g||Q.some(Boolean)||N!==p-1-H.length+E.length)throw Error('witness '+N);
 console.log(N,g,Q);
}
```

The earlier 19 gap is exact, not a missing search result; the bridge and Vandermonde show it is the *last* gap. A missing inventory at one budget says nothing about an arbitrary larger budget unless the support and spare constraints are coupled.
