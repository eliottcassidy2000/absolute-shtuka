# Exact fault budgets for the orientation marks of a Chowla cube tensor

The [finite marked-tournament observer](heraclitus-chowla-ordered-cube-tournament-mark-two-banks-20261215.md) reads the products of root-edge signs on common, ordered cube addresses. This is the product input in the public [interval definition](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Paper/Interval.lean). Here all cube reads are trusted; only additional individual root-edge orientation reads can be erased or altered. The graph on nonroot vertices is kept fixed. The distinction between phase and scalar statistics also appears in [Deninger's discussion of primes and periodic orbits](https://arxiv.org/abs/2301.11643), but no dynamical realization is needed for this finite calculation. The [Chowla proof guide](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/PROOF.md) uses Dirichlet GRH for the global shift theorem; none of the assertions below uses it.

Let the cube order be s≥2. Put q equal to the largest power of two at most s and r=s−q, so 0≤r<q. To correct e arbitrary wrong pins and u flagged erasures in a fixed bank, require distance Δ=2e+u+1. If Δ≥2 and the interval has at least 2q ceil(Δ/2) addresses, the **exact** number of individual orientation pins is
```
qΔ                                      if Δ is even,
qΔ + q − 2^ceil(log₂(q−r))                if Δ is odd.
```
Distinct physical edges suffice at the stated interval length. If there are no faults the count is s, with no need for the longer interval hypothesis. This is an optimum for trusted tensors and fixed named orientation pins, not a bound on noisy tensor entries, pooled XORs, or unlabeled tournament recovery.

Examples: cube order 13 has q=8,r=5. It needs 13 pins without faults, 16 for one flagged erasure, 28 for one wrong pin, and 32 for one wrong pin plus one erasure. At cube order 15 the one-wrong-pin count is instead 31 although the erasure counts are unchanged.

## The tensor leaves a finite switching code

The ratio of two sign words with the same trusted ordered cube tensor is (−1)^g with g(n)=Σ_(j<s)b_j binom(n,j) mod 2. Necessity comes from consecutive equal step 1 and the triangular finite-difference recurrence; sufficiency is the degree drop under any integer additive difference. Hence the cube order s is the dimension of the unresolved switching space. By Lucas, work on the 2q binary addresses, and write codewords as (f,f+h) where f is arbitrary on the q lower addresses and h belongs to C(r), the span of the binary monomials with masks j<r. This also works for r=0: the two halves are equal. Every address outside the first 2q reads the corresponding residue, because all masks are less than 2q. The premise also holds if a smaller trustworthy tensor bank already has this kernel.

Give the two sides of address i multiplicities a_i and b_i. Codewords with h=0 show that a_i+b_i≥Δ for every i. For h≠0 the cheapest choice of f contributes exactly ∑_(i∈supp h) min(a_i,b_i), by choosing independently which side is marked. These two conditions are necessary and sufficient for distance Δ.

As r<q, the highest monomial (mask q−1) is absent from C(r), so every h∈C(r) has even total parity. In particular there are no singletons. For even Δ, set a_i=b_i=Δ/2, reaching the lower bound qΔ. For odd Δ=2h₀+1≥3, balance the initial reads as h₀ and h₀+1 at every address. Any h of weight at least three already costs at least Δ. A weight-two codeword needs one of its pair positions upgraded, meaning min(a_i,b_i)≥h₀+1, and every upgraded position costs at least one extra read. Thus the minimum extra cost is a vertex cover of the weight-two relation. Upgrading adds one read at the smaller side and meets the conditions.

## The exact weight-two classes

The coefficient at monomial mask u of the two-point indicator e_i+e_j is [i⊆u]+[j⊆u] mod 2 by Boolean-lattice inversion, where subset relation means containment of one-bit masks. Thus the pair belongs to C(r) exactly if these two containments agree for every u≥r. Let ℓ=ceil(log₂(q−r)). Any bit position t<ℓ can be isolated by u=q−1−2^t≥r, which distinguishes i and j if they differ there. Conversely each u≥r omits only bits among these ℓ positions, since an omitted bit of weight 2^ℓ or higher is greater than q−1−r. Agreement on the ℓ low bits therefore suffices. When r=0 the classes are singletons. In every case the weight-two relation is 2^ℓ disjoint cliques, so an exact cover costs q−2^ℓ. Take every address except one per clique. The construction uses at most ceil(Δ/2) pins at each of the 2q residues, which proves the physical length claim. With no faults use the first s coordinates, whose binomial evaluation matrix is triangular.

## Finite replay

The test enumerates every low-side codeword and every choice of upgraded addresses for 120 small (q,r,Δ) instances.

```js
function pc(x){let c=0;for(;x;x&=x-1)c++;return c;}
function forms(q,r){
 const masks=Array.from({length:r},(_,j)=>Array.from({length:q},(_,i)=>(i&j)===j?1<<i:0).reduce((a,b)=>a|b,0));
 const f=[0];for(const m of masks)f.push(...f.map(a=>a^m));return f.slice(1);
}
let checks=0;
for(const q of [1,2,4,8])for(let r=0;r<q;r++)for(let d=2;d<=9;d++){
 const fs=forms(q,r),h=d>>1,expected=q*d+(d%2?q-2**Math.ceil(Math.log2(q-r)):0);
 let best=Infinity;
 for(let B=0;B<1<<q;B++){
  const ok=fs.every(f=>h*pc(f)+pc(f&B)>=d);
  if(ok)best=Math.min(best,q*d+(d%2?1:2)*pc(B));
 }
 if(best!==expected)throw Error([q,r,d,best,expected]);checks++;
}
if(checks!==120)throw Error(checks);
```
