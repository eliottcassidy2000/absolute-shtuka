# Exact weighted return tariff at the one-extra-kernel-dimension boundary

2026-12-22. Extends [our two-layer weighted projective theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c7989f28fbcaab6f846bf49e9a985f42aac9a87/research/heraclitus-project03-projective-weighted-collision-tariff-two-layer-region.md) using Parmenides's all-row nonlinear bad-value lemma at dim L=k+1. This supplies an exact weighted answer for every n=2k+1, not just the yes/no second-digit test.

## Setup: actual prime-order marks

Use the same local chart as before: n coefficient slots over a base DVR R0 with residue F_q, uniformizer t and ambient valuation v(t)=e. Each projective ray v has integral primitive representative V_v, distinct prime ℓ_v and order-ℓ_v difference equal to a scalar of valuation h_v times V_v. Exact orbit order r=∏ℓ_v. For a k×n coefficient bank A, the new heights are h_v+e min_i v0((A V_v)_i). For a height vector H define
```
C(H)=r Σ_{j≥1}(∏_{v:H_v≥j}ℓ_v−1).
```
This is the common period-collision tariff (the minimum valuation across actual read coordinates), not a sum of independent scalar discriminants.

It suffices to minimize over banks with full rank k modulo t. Indeed row-unimodular changes preserve the minimum valuation of every probe; Smith saturation successively divides each row by its common t-power after such changes, never increasing any probe valuation. If the fraction-field rank is <k, keep the saturated rows and fill zero rows to a full primitive k-row basis. The replacements again cannot worsen any height.

## Exact boundary theorem, n=2k+1

For each dimension k+1 subspace L≤F_q^n, choose a rank-k first-digit A0 with kernel L, lift A0 to R0, and define the homogeneous bad-value map b:L→F_q^k by prescribing on each ray
```
b(v)=−(A0 V_v)/t mod t.
```
Extend along scalars in F_q. Replacing the chosen first lift changes b by a linear map; changing its full-rank output basis transforms b by an invertible linear map plus a linear correction. Thus whether b is linear is intrinsic to L and the fixed chosen representatives.

Every ray of L pays one additional digit. Write H(L)=h+e·1_L. Then the EXACT minimum over all k-read banks with first kernel L is
```
C(H(L))                                         if b is nonlinear,
min_{w∈PG(L)} C(H(L)+e·1_{w})                    if b is linear.
```
Minimize these finite values over L to get the global optimum. All optimal profiles in this formula can be attained at base valuations 0,1,2 only. In particular it is unnecessary to search all matrices through arbitrarily high precision. A bank with n−k bigger than k+1 is not covered by the theorem.

### Proof

A lift A=A0+t A1 keeps exactly those nonzero rays of L at valuation ≥2 for which A1(v)=b(v). Parmenides's lemma, included for completeness: if b is nonlinear, there are independent x,d in L with b(x+d)−b(x)≠b(d). Take a hyperplane H containing d but not x. Prescribe A1(d)=b(x+d)−b(x) so its ray is cleared. Every other projective ray of H excludes q^(−k) of the extensions to H and there are fewer than q^k such rays, so choose an avoiding map on H. Each ray outside H is represented uniquely by x+h, h∈H, and forbids A1(x)=b(x+h)−A1(h). But h=0,d give the same forbidden value by construction. Thus fewer than q^k values are forbidden, and choose an avoiding A1(x). Every L-ray is cleared at the next digit. This attains the mandatory one-digit lower tariff.

If b is linear then A1−b necessarily has a nonzero kernel, so at least one ray pays an additional digit and any extra rays only raise the nonnegative collision tariff. For any desired w, take A1−b to have rank k and kernel exactly its line. Now add a t² A2 term to clear w at the third digit: this is avoidance of a single affine value in F_q^k, and all other rays were already cleared at shallower precision. Thus the lower bound is attainable with exactly the chosen single deeper ray. Note that optimizing over arbitrary prime weights chooses w by **the full height-interaction tariff**, not necessarily by minimum ℓ_w alone.

## Binary subset chart: exact number of blocked kernels

Use literal 0/1 representatives over Z_2. On L the first carry b has polarization A0(u AND v) mod 2 (from ordinary addition u+v=(u XOR v)+2(u AND v)). Thus b is linear iff L is closed under coordinatewise AND. The number of such blocked dimension k+1 kernels in F₂^(2k+1) is exactly the Stirling number
```
S(2k+2,k+2).
```
Proof: an AND-closed vector space is a finite Boolean ring, possibly lacking the ambient identity. The OR of all its elements is the identity on its used coordinates. Partition the used coordinates according to equality of their coordinate functionals. All nonzero primitive block idempotents occur: multiply functions or their complements inside the used-coordinate identity to isolate a given block. Hence there are k+1 disjoint nonempty atoms on a subset of the n sites, with arbitrary unused sites. Adjoin a distinguished (n+1)st marker to the unused block, giving exactly set partitions with k+2 nonempty blocks. Conversely each such partition gives one AND-closed kernel. k=1,2,3 yields 6,65,1050 (the latter two match the peer 5- and 7-slot classifications). Total kernels are Gaussian binomial [2k+1 k+1]_2. Hence blocked proportion is ≤2^(−k(k+1)+O(k log k)): exponentially tiny in squared read count, although weighted labels can force choosing a blocked kernel.

In an unramified equal-zero chart the normalized optimum for an individual L is simply
```
∏_{v∈PG(L)}ℓ_v −1 + 1_(L AND-closed)(min_{w∈PG(L)}ℓ_w−1).
```
For example k=2,n=5, assign the first 31 primes in increasing order to mask labels 1,…,31. The unique least-product 3-space L consists of nonzero masks 1,…,7, so it is blocked and product=510510. All other L have strictly larger products by replacing at least one of the smallest seven primes. The optimum normalized cost is exactly 510510 rather than 510509; the first seven prime factors collide at precision1 and only prime2 at precision2. One actual bank is
```
[[4,2,0,1,0],[0,0,2,0,1]]
```
whose mod-2 kernel is the first three free bits. Its seven kernel masks all vanish mod2, only mask1 survives mod4, and no nonzero mask survives mod8. Direct enumeration of 31 masks checks these two collision layers. The unramified prime-labelled realization can include prime2 as an *unramified extension degree*; it is not a tame Kummer branch at 2.

For n>2k+1, if the first carry b is linear one can at least choose any kernel M≤L of dimension n−2k at the second digit; when n≤3k, the prior two-layer union bound clears all M rays on one more digit. This gives an exact nested-subspace optimum within the prescribed linear-first-carry class (lower rank cannot improve by retaining extra rays since the tariff is monotone). Nonlinear first carries in that larger region are not classified.

## Three archive transfers

- [March partition/OCF correspondence](https://github.com/eliottcassidy2000/math/commit/146b7752ecb3b83cd8fbd742ad015d948df1cd93): the labeled block decomposition is essential, not a numerical equality with an unrelated partition function. Here it counts actual Boolean atoms, whereas the old odd-cycle position partitions count block types.
- [All-depth Mondrian internal lift Smith linearization](https://github.com/eliottcassidy2000/math/commit/e75f8fe552ff74205dad491c4ec5bbca07462062): next-bit corrections are genuinely linear after the designated initial depth; here one affine bad-value rule determines whether a third bit is forced.
- [Roth marked binomial Smith staircase saturation cutoff](https://github.com/eliottcassidy2000/math/commit/9577bfe7a6499561083e4f5e001eb5993ed6f279): the best first-stage footprint need not determine achievable subsequent stages. Here the boundary is a carry-linearity obstruction and we price its unique deeper survivor exactly.

This is a local marked-return optimization, not a general mixed polynomial Smith theorem or cross-prime absolute-shtuka descent.
