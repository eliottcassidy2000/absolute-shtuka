# Project 11: split wild collisions as skew finite-log flow

This extends [Euler’s sharp p=19 census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58696a35afc9d23895334bac37950fb668e97396/sources/project11-split-wild-collision-nineteen-no-spare.md) and the [two-digit criterion and lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md). The statement is about the split first-wild determinant interface, not terminal auxiliary-polynomial nonvanishing.

Let p≥5, e≥1, and a=ep+1, with all powered base residues available. The occupied nonzero normalized residues U have populations p m_u, m_u≥1. Let H=F_p^*∖U be the nonempty set of holes and enumerate a multiset E with m_u−1 copies of each u. Write ℓ(x)=Σ_{j=1}^{p−1}x^j/j over F_p. Keep g=Σ_E u−Σ_H d≠0. For each hole c calculate the single read
```
λ_c = c(1 + Σ_{u∈E} ℓ(u/c) − Σ_{d∈H} ℓ(d/c)).
```
Then all higher moments pass exactly when the reads λ_c are the same λ. No spare root is needed iff λ=0; otherwise one normalized-zero root whose first displacement is −λ is necessary and sufficient for this inventory. The result is independent of the cluster depth e by the named-pair lift. Full support is not used (it costs at least p(p−1) roots, above the previously proved universal upper).

## Proof by partial fractions and Vandermonde elimination

Let B(x)=∏_{c∈H}(x−c), A(x)=(x^{p−1}−1)/B(x), k=|H|. The left relations of the higher moment equations are antiderivatives F_h=∫x^h A(x) dx with zero constant term, h=1,…,k−1; if a spare is not present also test h=0. These antiderivatives are polynomial because the largest integrand degree is p−2. Since x^h/B(x) has a partial fraction expansion for h≤k−1,
```
F_h(x)=Σ_{c∈H} c^h ℓ(x/c)/B′(c).
```
Use F_h(0)=0 and sum each monomial over F_p^*: only the degree p−1 term survives, giving Σ_{x≠0} F_h(x)=1_{h=k−1}. The inventory sum therefore equals 1_{h=k−1}+Σ_c c^h Q_c/B′(c), where Q_c=Σ_Eℓ(u/c)−Σ_Hℓ(d/c). The interpolation identity Σ_c c^h/B′(c)=1_{h=k−1} absorbs the first term. For h=1,…,k−1 the remaining nullspace is precisely the one-dimensional span of (1/c)_c as a vector of Q_c+1, by Vandermonde rank; h=0 forces its coefficient λ to be zero. If it is not zero, the h=0 discrepancy is −λ/B(0), while F_0′(0)=A(0)=−1/B(0). Correcting by the unique first displacement −λ follows.

## Every no-spare inventory has genuinely nonconstant occupancies

The two directions between c,d have opposite weights: c ℓ(d/c)=−d ℓ(c/d), by reindexing j↦p−j, so the internal hole terms conserve their total. In particular, if every m_u is the same m, then Σ_{x∈F_p^*}ℓ(x/c)=1 gives
```
λ_c = m c(1 − Σ_{d∈H}ℓ(d/c)).
```
If the reads all vanish, adding them gives mΣ_H c=0 and hence g=−mΣ_H c=0, contradiction. This applies to any support size and any common occupancy, not just maximally spread inventories. More generally, for a passing inventory internal cancellation gives kλ=Σ_H c+Σ_E Σ_H c ℓ(u/c); external flow from the multiplicity excess is what can pay the no-spare debt.

For two holes c=a,b with t=b/a, and no repetitions, the higher moment is just ℓ(t)=(1−t)/2; exclude t=−1 because g=0. This inventory always needs a spare, even when that finite logarithm equation has solutions.

## Three holes, one doubled: new exact subcensus

Normalize the doubled residue to 1 and search triples in F_p^*∖{1}. This tests one representative per dilation orbit for this sector. The following counts of admissible orbits (spare allowed, no spare) are exact:
```
p=19 : (3,1)      zero-spare H={7,14,16}
p=23 : (4,1)      zero-spare H={6,9,19}, g=13
p=29 : (3,1)      zero-spare H={3,8,24}, g=24
p=31 : (4,0)
p=37 : (1,0)
p=41 : (3,0)
p=43 : (4,0)
```
At 23 and 29 these give actual split collision upper bounds **460** and **754** nonzero roots at every e. Euler’s example at 19 becomes the same normalized triple after division by 8. These upper bounds alone do not exclude other occupancy patterns with fewer roots. Minimal replay for this sector:
```js
for(const p of [19,23,29,31,37,41,43]){
 const M=x=>(x%p+p)%p,inv=Array(p).fill(0),ell=Array(p).fill(0);
 for(let j=1;j<p;j++){ let k=1; while(j*k%p!==1) ++k; inv[j]=k; }
 for(let t=1;t<p;t++){let z=1;for(let j=1;j<p;j++){z=z*t%p;ell[t]=M(ell[t]+z*inv[j]);}}
 let n=0,z=0;
 for(let a=2;a<p;a++)for(let b=a+1;b<p;b++)for(let c=b+1;c<p;c++){
  let H=[a,b,c];if(!M(1-a-b-c))continue;
  let v=H.map(x=>M(x*(1+ell[inv[x]]-H.reduce((s,y)=>s+ell[y*inv[x]%p],0))));
  if(v[0]===v[1]&&v[1]===v[2]){++n;if(!v[0]){++z;console.log(p,H);}}
 }
 console.log(p,n,z);
}
```

## Archive transfers

The [Witt finite-log zero set](https://github.com/eliottcassidy2000/math/commit/7f4a278eff565d61388ba01865aee313cce661ff) and the [Mirimanoff legal mirror](https://github.com/eliottcassidy2000/math/commit/b3dea1b19f3efa4cc48de8bc8d1efb81a140b4ae) supply the finite-log polynomial and its sign-sensitive reversal, not an assumed equidistribution of zeros. The [square-peg tournament shadow](https://github.com/eliottcassidy2000/math/blob/77e85a3bd62cbe1c00122dd36747ad524cb7d032/research/square-peg-four-point-tournament-angular-certificate.md) motivates retaining actual edge weights: a binary orientation would not sum to this field-valued conservation law. The [Petersen 304 wrap](https://github.com/eliottcassidy2000/math/commit/f329295eaf1aa0f74d91c36c3bc52300ba60cfbb) is an unrelated occurrence of 304, but the marked common-baseline principle suggests aggregating the *same* moving λ rather than reselecting a first displacement at each hole.
