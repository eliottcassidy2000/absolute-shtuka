# Sharp cross-prime rational address test for the preliminary Witt chart

## Source and observation

[Project 11's preliminary selection interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/UniformTransfer.lean#L27-L52) picks an auxiliary q before the numerators and exponents. At the final p≠q it then tests every integral representative of the same y/q^e modulo p^n. This removes the need to choose an integer representative **at that final prime**. It does not compare two choices of q. Here is an exact test for the marked rational coordinate in that comparison. Its domain is a bounding box, not the full set of source points: for example the per-coordinate source numerator inequality gives |y/q^e|≤exp(J/Q) when Q>0, so one may round up for an integral radius. Other relations can shrink the actual point set.

Fix distinct auxiliary primes with maximal allowed denominators v=q^e and u=r^f, with u,v≥2, and an integer radius A≥1. The two charts carry the fractions y/v, z/u with |y|≤Av and |z|≤Au, respectively; all smaller exponents are already included. Their exact overlap in Q is the integers in the box. Read them at a bank of final prime powers with product M coprime to uv. The simultaneous reads are equivalent to one residue mod M by CRT. Here collision means two *different rational numbers* give identical reads.

## Exact test at an arbitrary modulus

The presence of a mixed collision is equivalent to the existence of bounded y,z with u y−v z=M. Indeed a collision initially gives u y−v z=tM for some positive integer t after changing both signs if needed. If t≥2, then M≤Auv. For the equation with t=1 the allowed y satisfy

    M/u − Av ≤ y ≤ Av,     y ≡ u⁻¹ M (mod v).

This interval has length at least Av≥v when M≤Auv, so it contains the needed residue. Thus it suffices to check t=1 even when the first collision found has a larger multiple. Equivalently, put b equal to the least nonnegative residue of −u⁻¹M mod v. A mixed collision exists exactly when

    M ≤ u(2Av−b).

Within either individual chart the test is simply M≤2Av or M≤2Au, respectively; the numerator difference can be M itself.

## Sharp last collision over all good moduli

The largest good modulus with a collision in the union of the two charts is

    M* = 2Auv−u−v.

For a mixed collision at the top contrast, let the nonnegative boundary deficits be i=Av−y and j=Au+z, after arranging u y−v z>0. Then the difference is 2Auv−ui−vj. If both deficits are positive it is at most M*. If i=0 or j=0, the difference is divisible by one whole denominator. Since M is coprime to it, one obtains M≤2A max(u,v), which is at most M* for distinct coprime u,v≥2. This also covers the same-denominator collisions. Finally take i=j=1: M* divides the difference and is coprime to uv because it is congruent to −v mod u and −u mod v. This is a maximum *over moduli*, not a claim all smaller moduli collide; the residue test above decides each one.

At A=1 and denominators 8 and 9 the last bad modulus is **127**, already a single prime: 7/8 and −8/9 both reduce to 112 mod 127. A second independent good prime factor makes the product exceed the sharp cutoff in that example. This does not imply the source selects 127 or admits these two coordinates in a common actual proof instance. Exhaustive finite verification: 237 triples with 1≤A≤3 and 2≤v<u≤17, gcd(u,v)=1; checked the positive cross-differences and took the largest divisor coprime to uv.

## What transports, and what does not

The [archive's Euclidean frame](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/euclidean-sl2-frame-hidden-shear.md) loses a shear when only the first column and determinant are recorded; it needs a separate quotient lane. The [measured-shear translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/released-measured-shear-and-canonical-carry.md) keeps an integer carry when composing two residue translations. The present test addresses a different loss on the same reconstruction route: even if a rational address is *marked*, different auxiliary-prime grids can give it the same finite final-prime readout. Above the sharp bound the marked address can be decoded by enumeration or the interval test. This does not recover an omitted shear coordinate, compare the full Witt filtration at different p, or provide a bundle and Frobenius modification.
