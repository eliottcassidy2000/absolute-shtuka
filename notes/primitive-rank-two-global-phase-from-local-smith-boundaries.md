# A marked rank-two frame glues from Smith lengths and one common phase

The [Witt reduction benchmark](witt-reduction-mixed-rank-boundary-and-smith-invariants.md) computes the exact local cost of a pair of lines, but the list of local costs need not reconstruct an integral frame. Here is an exact cross-prime rank-two sector: the remaining mark is one CRT phase, with a closed count and a sharp height test. This is about oriented primitive integral vectors, not a claim of a global shtuka.

Fix an oriented primitive anchor v₀=e₁ in an oriented rank-two integer lattice. We are given signed proposed determinants b_i=det(v₀,v_i)≠0 and D_ij=det(v_i,v_j). Let g=gcd_i |b_i| and choose one j. The determinant signs give a tournament when all determinants are nonzero; the signed magnitudes retain more than that tournament. Every b_i can be recovered in absolute value from its two-line Smith boundary at all finite primes; retain its actual sign separately.

## The global compatibility and its sole phase

Write v_i=(a_i,b_i). The determinant data force
```
b_j a_i = a_j b_i − D_ji,
b_j D_ik = b_i D_jk − b_k D_ji.
```
The second equations are necessary and, once the first equations have an integral solution, sufficient for the full determinant matrix. Solve the first equations as simultaneous linear congruences for a_j modulo |b_j|. If consistent, choose one solution a^0. All solutions for the whole first row are exactly
```
a_i = a_i^0 + (b_i/g) z,    z ∈ Z.
```
Indeed any two integral solutions differ by a common rational multiple of (b_i)_i; integrality of all coordinates is equivalent by Bézout to that multiple lying in (1/g)Z. Every oriented change of frame fixing e₁ is an integral shear a_i→a_i+t b_i, so z mod g is exactly the remaining oriented gluing phase. If all determinant signs are known, two root charts with this phase equal determine one common integral frame up to that shear. In particular g=1 leaves no phase ambiguity.

## How many reports can be made primitive at once?

Require gcd(a_i,b_i)=1 individually. For a prime ℓ dividing a b_i but not g, b_i/g is divisible by ℓ, so the primitive-vector test is independent of z. If it fails, there are no frames. For ℓ|g, a coordinate whose b_i/g is zero mod ℓ imposes the same fixed test; every other coordinate excludes exactly one value of z mod ℓ. Let r_ℓ be the number of distinct excluded values. When all fixed tests pass, the exact number of oriented classes is
```
product over ℓ | g of  ℓ^(v_ℓ(g)−1) · (ℓ−r_ℓ).
```
There is always a coordinate with b_i/g nonzero at each ℓ|g, so at least one value is excluded. Consequently the count is at most φ(g), sharp: take every b_i=g, with the initial first coordinates differing by multiples of g. All coordinates then give the same forbidden zero residue at each prime of g. The marked residue is only needed at primes of the **common gcd**, not at every prime of every determinant.

A sharp gluing failure uses g=3. Take the three first coordinates to be z,z+1,z+2 with second coordinate 3. Their signed determinants are fixed and nonzero, and each pair can be primitive together. All three cannot: their named exclusions exhaust F₃. This is a primitive-lattice version of the two-landing aliquot lesson, not a failure of CRT: independent yes/no local reports erased the *same* z that CRT should glue. For any prime q the analogous q-line family with b_i=q and offsets 0,…,q−1 has every proper subfamily primitive but not the full family.

## Exact height in that same frame

At a cap H, first reject if any |b_i|>H. Intersect all real intervals
```
−H ≤ a_i^0 + (b_i/g) z ≤ H .
```
A primitive realization exists in the anchored frame iff this single interval contains an integer z avoiding the named forbidden residues. This is an exact bounded-height test with CRT, not a replacement of height by congruence. For example the q=3 obstruction persists at every height, whereas in the φ(g) example each allowed class appears once the interval covers g consecutive integers. For a fixed phase z mod g, the same interval criterion gives the optimum shear and a certificate of its predecessor's failure.

The common-phase ledger is the additional mark in this rank-two sector. Local torsion profiles determine which precision carries the phase but do not choose it. In higher rank the remaining data are not expected to be one scalar; this calculation supplies a concrete case against which any claimed higher-rank gluing can be tested.
