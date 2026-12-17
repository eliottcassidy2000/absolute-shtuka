# One scalar digit can replace an entire padding block, in every residue cluster

Take the [split-product monic padding model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26a1209e9e8ac9a4f689f5c5a074f0fba199c1a9/sources/project11-split-product-exact-padding-degree-short-overlap.md) and allow a scalar as well. By the [Witt shift toll](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md), multiplying by p reduces the required derivative depth by exactly one. Write B_r(F,p) for the least number of additional monic integral split factors for derivative depth r; allow repetition. Let c be the number of occupied root residues of the fixed product modulo p.

**Sharp bounds for one prime.**
```
0 <= B_3 - B_2 <= c p³   (p >= 5),
0 <= B_2 - B_1 <= c p²   (all p).
```
Each upper bound is attained for every c between 1 and p. In particular a single scalar digit at the mod-p^4 shift boundary can save **p^4 factors** if all p residue classes are occupied. The one-digit statement concerns multiplication by p, not extra precision or a larger modulus.

For r=3, work one cluster at a time. Let b∈[0,p³−1] be the least degree correction to make that cluster's cardinality divisible by p³. If its depth-three moment test succeeds at b, the saving is at most b<p³. If it fails, the cubic-depth minimum is b+p³ and b∈{0,1,2}. For b=1 or 2 the depth-two minimum is exactly b, because the correction count is the same modulo p² and one slot can cancel the linear moment. For b=0 the depth-two minimum is nonnegative, giving the same bound. This uses actual splitting of the derivative requirement between residue clusters, not additivity of trace valuation for individual roots.

To attain the bound, use c distinct residues z mod p. In each, put p³−3 roots at z and one each at z−p,z+p. There are p³−1 roots in the cluster. A single new centered coordinate can restore the degree and the sum, but then it is zero mod p and cannot cancel the second moment 2 mod p. Thus each cluster costs p³+1 roots at depth three and exactly one at depth two. This gives (p³+1)c versus c, for every p≥5, not just the displayed 5-adic example.

For r=2, if the degree correction b∈[0,p²−1] succeeds, the difference is at most b. If it fails, b=0, the next correction costs p², and depth one needs zero extra roots. Attain this case in each chosen residue z by p²−1 roots at z and one at z+p: size p², reduced centered sum 1 mod p. Hence c p² versus zero.

**Multiple primes and height.** These are sharp savings at a single prime, before slot alignment. With remaining prime marks fixed the global count is still the least CRT degree above all local minima, but introducing the scalar can also change the CRT modulus. No global p^4 bound, root-height bound, or terminal nonvanishing statement is implicit.

A useful comparison with [the scalar-versus-frame-height frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b7c18cf0a9676474ecbe845f69a8442a47ef13be/sources/project11-common-witt-basis-sharp-archimedean-height.md): an extra scalar digit can buy a whole degree block here rather than a shorter projective frame. The bounded-degree proof prices a genuinely different resource while using the same derivative criterion.

## All derivative depths 3 ≤ r ≤ p

The same **sharp bound B_r−B_(r−1)≤c p^r** holds throughout this range, without a roots-of-unity condition. The shallow formulas above remain sharper for deciding the exact minimum at small b.

For one cluster put h=r−1. Any desired h moments can be supplied by exactly b new offsets as soon as b≥hp. Choose h distinct nonzero residues t_1,…,t_h. Start with one occurrence of each. The invertible weighted Vandermonde (t_i^j)_(1≤j,i≤h) lets us choose another 0,…,p−1 copies of each to meet the h target moments modulo p. Fill the remaining offsets with zeros. Keep one movable occurrence of each t_i. Their moment-map Jacobian (j t_i^(j−1)) is invertible modulo p, since h<p; solving these linear digit equations at successive powers of p lifts the h moments to any designated finite precision. Thus failure at the first degree correction b can occur only for b<hp≤p^(r−1). The next correction b+p^r necessarily works. If the first failed, the shallower padding is at least b, because its degree correction modulo p^(r−1) has the same least representative b. If the first worked, the saving is already <p^r. Sum across residue clusters.

For equality, choose one residue z and take p^r−1 roots there. For normalized offsets j=0,…,h use signed multiplicities (-1)^(h−j) binom(h,j), reduced separately to representatives in [0,p^(r−1)−1]; fill the remaining slots with zeros. There is room because there are h+1=r≤p types. The finite-difference identity makes all positive moments of orders below h vanish to their required precision, while the h-th moment is h! mod p, nonzero. At depth r−1 a single zero offset repairs the degree. At depth r a single added offset would have to vanish mod p to preserve the first moment, so cannot repair the h-th one. The next correction, p^r+1, passes by the argument above. Translating this family into each of c occupied residue classes attains c p^r. For c=p, the exact one-digit saving is p^(r+1).
