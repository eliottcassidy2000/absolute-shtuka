# Exact positive-Smith erasure polynomial for a complete clustered bank

[Euclid's weighted Pascal-trie erasure polynomial](https://github.com/eliottcassidy2000/math/blob/5cc51b8d6d4fe42ccb2009e8767b6bc251e40e8d/research/euclid-pascal-trie-weighted-bases-and-erasure-polynomial.md) measures unit rank. Here is a different exact trie polynomial preserving *all positive Smith factors*, on a full clustered grid in the first-digit-depth regime.

Let J={c+p^a x:0≤x<p^L} with a≥1, c≥0, and a single unit root, depth d≤p². Put r*=min(d,p^L). For a fixed r-element subset, the reward in the [full first-digit formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8324bfc2bd945b44e17378cecca1fc3fb799a7ba/research/shannon-project03-single-root-all-first-digit-factorial-bands.md) depends only on r because all nodes share their first residue. Hence minimizing the r-th minor is exactly minimizing collision energy
```
a binom(r,2)+Σ_{k=1}^L Σ_{residues c mod p^k} binom(t_c,2)
```
on the x-addresses.

At the complete grid each sum is minimal exactly when the occupation counts differ by at most one. Such minimizers exist by splitting each tree node's load as evenly as possible; this recursive rule is equivalent to balancing the counts simultaneously at every global level. Call such an r-set balanced. Every balanced r-set contains a balanced s-set for every 0≤s≤r: choose at each child a balanced load floor(s/p) or ceil(s/p) not exceeding its current load, then recurse. The availability of the needed number of larger child loads follows from s≤r.

Thus the retained bank preserves **the entire original Smith spectrum iff it contains one balanced r*-set**, rather than merely a rank certificate.

## Exact erasure polynomial

Let P_L(r;z) count all erased sets E by weight z^|E| for which a balanced r-set remains in a complete p-ary tree of height L. At the leaf P_0(0)=1+z, P_0(1)=1, and generally P_L(0)=(1+z)^(p^L). Write r=pq+b, 0≤b<p, and A=P_(L−1)(q), B=P_(L−1)(q+1) when b>0. Then
```
P_L(r;z)=Σ_{j=b}^p binom(p,j) B^j (A−B)^(p−j)   (b>0),
P_L(r;z)=A^p                                      (b=0).
```
This is a nonnegative count: A−B counts child erasures leaving a balanced q-set but no balanced (q+1)-set, since the latter has a balanced q-subset. Every child must permit q and at least b of them must permit q+1. This gives the displayed polynomial by independent physical erasures. Taking r=r* is precisely the complete positive-Smith erasure polynomial.

## Closed worst-case threshold and minimal harmful erasure census

Let τ_L(r) be the minimum number of erased leaves destroying all balanced r-sets; set τ_L(0)=∞ and τ_0(1)=1. Then
```
τ_L(r)=τ_(L−1)(q)                           if b=0,
τ_L(r)=min(τ_(L−1)(q),(p−b+1)τ_(L−1)(q+1)) if b>0.
```
If a child cannot meet q it suffices, otherwise at least p−b+1 children must fail q+1; the two failure mechanisms give the recurrence. This simplifies all the way to the leading base-p digit: for 1≤r<p^L, write k=floor(log_p r), m=floor(r/p^k), then
```
τ_L(r)=p^(L−k−1)(p−m+1).
```
At r=p^L it is 1. To prove the formula inductively, adjacent threshold values from the asserted leading-digit expression fall by a factor at most two (including a power-of-p boundary). Therefore for q≥1 the option using at least two children can never beat the first option. Repeatedly dividing r by p reaches its leading digit m; for m<p the only possible failure is losing p−m+1 nonempty-child choices, each costing the complete child size. This also proves the boundary r=p^L.

The number K_L(r) of named minimal harmful erasure sets follows from the same recurrence with ties counted. Base K_0(1)=1. For b=0 it is p K_(L−1)(q). For b>0 include p K_(L−1)(q) if the first branch attains τ_L(r), and include
```
binom(p,p−b+1) K_(L−1)(q+1)^(p−b+1)
```
if the second attains it. The first branch concentrates its entire minimum in one child, while the second uses at least two distinct children; thus ties are disjoint, and no additional minimum patterns are omitted. The branch involving q=0 is never counted.

Example: p=3,L=3,d=8, shift exponent a≥2. Here r*=8, leading digit m=2 and k=1, so five arbitrary erasures are harmless and six can destroy the full Smith spectrum. Exactly 36 named six-erasure sets are harmful: the one-child and two-child equal-cost mechanisms both contribute. For binary depth d=4 on 32 clustered addresses, τ=8, so seven erasures retain every positive Smith factor. These are stronger than unit rank in the clustered setting, where nontrivial integral factors are present.

Archive lenses: [March tournament–NC2 Vandermonde noncancellation](https://github.com/eliottcassidy2000/math/commit/c4e07d4d49ff4f6cbc43917f90294125431fc9ae) suggests preserving actual determinant energy; [missing-region Euler-characteristic braid arrangement](https://github.com/eliottcassidy2000/math/commit/c397be932819171ef4af5516be9d2abcef76630a) explains why same-residue collisions must be charged on every recursive flat; [October three-gap regularity and apex-prime phase transition](https://github.com/eliottcassidy2000/math/commit/f93c30ce42084825cc642fb8c1865a36c1a7191f) suggests identifying both equality regimes at the threshold rather than optimizing only their common value.

This is a full integral observer-bank result in a specific complete clustered single-root setting. It neither settles arbitrary mixed roots nor constructs an absolute shtuka.
