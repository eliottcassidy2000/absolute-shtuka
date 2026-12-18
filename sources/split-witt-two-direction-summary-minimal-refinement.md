# Exact repair of the affine two-direction summary

The [two-direction deficit](https://github.com/eliottcassidy2000/abstract-structures/blob/028cb67211be2d20d80b5a6172f2849126396125/abstract-concepts/witt-affine-coset-sector-two-direction-deficit.md) can be repaired with an explicit smallest linear register. The right coordinates are the parity of each physical pair in the translation matching, not the internal orientation of the pair.

Let d=2^k and let A be the extended Hamming shore (even parity and coordinate-label XOR zero). For directions a,b put δ=a+b≠0. Partition the physical coordinates into the d/2 pairs {x,x+δ}. Choose one representative from each pair, and write r_{[x]} for its two-bit parity in the center word. On A, r ranges exactly over the extended Hamming code on the quotient of coordinate labels by δ:
```
Σ r=0,  Σ r_[x]·[x]=0 in F₂^k/<δ>.
```
Indeed the displayed equations follow by projection from the shore conditions. Conversely any such r admits an initial assignment inside pairs; its full XOR is then either zero or δ and is made zero by flipping both bits in any one pair if needed. The kernel consists exactly of even numbers of whole-pair toggles (each contributes δ), which is the switching subgroup in the [full two-direction law](https://github.com/eliottcassidy2000/math/blob/7666e47414e41f82b86c735db06467a62d8a4397/research/split-witt-saturated-contact-direction-minimum-distance.md). Thus r distinguishes exactly the named switching components and nothing within them. Its linear information content is d/2−k bits.

Suppose a declared affine menu has direction subspace U of rank a and contains a,b, and put L=d/2^a. The two-direction summary keeps coset parity and the U-internal XOR modulo δ, as in the deficit note. These are **already linear functions of r**: depend only on the parity of each physical pair within the coset and its quotient label. The quotient summary has dimension aL−k, obtained from L groups contributing a bits each (one parity and a−1 XOR bits), with the same k global constraints (one parity and k−1 quotient XOR bits). Thus exactly
```
d/2 − a L = L(2^(a−1)−a)
```
additional linear bits suffice and are necessary. Necessity holds even for nonlinear fixed compression in the worst case within a fixed summary class: a collision of two different switching components lets a legal two-direction register distinguish them.

Here is a local sparse choice of the added bits. In each coset of U choose an affine basis of its image in U/<δ>. Retain r at every pair label **outside** that affine basis. The coset parity and coset quotient XOR then solve uniquely for the omitted affine-basis entries, because the columns (1,label) there form an invertible a-by-a binary matrix. This obtains the stated count without needing to see the full center word or to pick unrelated global coordinates.

At d=16 with an eight-direction menu there are two cosets, each with four physical pairs. Three pair labels form an affine basis; recording just the remaining parity on each coset restores **all 16 switch components**. The old summary gave four components and its 16 switches; the repaired register gives 65,536 switches. These are named orientations relative to a fixed linear shore, not isomorphism-class or arithmetic gluing counts.
