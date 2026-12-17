# One scalar digit saves a full orbit-degree block at every occupied residue

Fix any odd prime p≥5 and any **orbit degree t≥2 dividing p−1**, including composite t. At derivative depth r=t+1 there is a fixed monic integral product occupying any prescribed c≤p rational residue centers such that, if all padding factors must be full unramified degree-t packets, its exact padding costs are

    depth t+1:  c t (p^(t+1)+1) roots;
    depth t:    c t roots.

Even the old factors can all be full unramified degree-t packets. Thus one scalar digit saves **c t p^(t+1)** roots, one entire compatible degree-grid interval in each occupied cluster. This is an attainable jump, not a general upper bound for arbitrary old products. It extends the [quadratic-orbit example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6008db2cb1a4df9ccd3baa8bc93df3667b9b1085/sources/project11-quadratic-orbit-scalar-digit-full-cluster-saving.md); the [depth-four cubic-versus-split example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94ffe41c291186dc22d37c985524ddf2c7534a49/sources/project11-depth-four-cubic-orbit-versus-split-padding.md) goes in the complementary direction, using an allowed cubic to avoid a split obstruction.

## Construction

Let g generate F_p^×. Choose two distinct residues d₀=g, d₁=g^(-1). Each binomial X^t−d_i is irreducible mod p: in the affine Frobenius description x↦px+b, here p≡1 mod t and b=±1, so the return is a single t-cycle. Lift the d_i to integers. For a center z, use the full packets
`(U−zV)^t−p^t d_i V^t`.
Their first t−1 centered moments vanish identically. Their centered t-th moment is t p^t d_i; all later moments have the needed divisibility by p^(t+1).

In each chosen center take exactly n=p^(t+1)−1 old packets. Choose how many have parameter d₁ so that the sum of parameters is −1 mod p. This is always possible: as the number of d₁ packets runs from 0 to p−1, the sum changes by the nonzero increment d₁−d₀. The old cluster contains t n geometric roots.

For completeness the tests localize at residue centers. Dehomogenize the monic product and group the separate rational root residue factors (and any other coprime residue factors). Modulo p^r, the derivative congruence for the product implies the derivative congruence for each group by reducing modulo that monic factor; the other factors are units there, and the group derivative has smaller degree. Each group therefore has degree divisible by p^r, and the centered moment criterion is obtained by dividing its logarithmic derivative by its unit coefficient series. Conversely the separate congruences and degrees yield both homogeneous derivatives for the full product. For a full unramified orbit meeting one rational residue center, the entire orbit stays there since that residue is fixed by Frobenius.

## Exact costs

At depth t, one packet is enough: the new cluster degree t p^(t+1) is divisible by p^t, and the centered moments already meet that precision. No smaller number of new roots is permitted by the degree grid.

At depth t+1, a one-packet correction would need normalized moments of orders 1,…,t−1 zero modulo p and moment of order t equal to t modulo p. Since all 1,…,t are units, Newton's identities force the normalized residue polynomial to be **X^t−1**, split and separable over F_p. But full unramified Galois action is transitive on the t candidate roots. Since the normalizing affine map is rational at the local prime, reduction is equivariant, and a separable split residue polynomial gives t distinct fixed points, a contradiction. This excludes even unramified packets whose first reduction before normalizing happens to be collapsed into the given center.

The number of added packets must be 1 mod p^(t+1), since t is a unit. The next possibility is p^(t+1)+1 packets. With that many slots, choose parameters again from d₀,d₁ and make their sum +1 mod p. This restores the t-th moment and meets every other moment and degree test. Repeat independently at each center.

As a concrete new cubic instance at p=7, take 2400 old packets in each chosen center: 2399 of parameter 2 and one of parameter 3. Both parameters are noncubes and their sum with multiplicity is −1 mod 7. For the strong correction add 2400 parameter-2 packets and two parameter-5 packets; their sum is 1 mod 7. The exact root budget per center falls from **7,206 to 3** after one scalar digit. With seven occupied residues the saving is **50,421** roots. No appeal to root splitting over Q or to the terminal weighted witness is made.
