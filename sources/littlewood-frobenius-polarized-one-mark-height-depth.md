# A marked polarized pencil needs heights, not only return lengths

The [polarized graph-pencil calculation](frobenius-polarized-pencils-sharp-jordan-depth.md) recovers the unmarked Frobenius type from full Jordan columns. Now add **one named vector** v. Assume the Frobenius-invariant unmarked type is already known. Even the exact annihilator polynomial of v need not descend the triple. The missing register is the height of each successive nilpotent return of v in its named primary space.

On the λ-primary space let N=A−λ and let v_λ be the primary projection of v. Define
```
h_λ(j) = max{ h : N^j v_λ ∈ im N^h }, with height infinity for zero.
```
These are accessible by augmented ranks: adjoining the column N^j v_λ to N^h does not raise rank precisely when the indicated membership holds. In the alternating setting of the preceding note (including B(x,Ax)=0 in characteristic two), the full marked triple descends to the finite base field in a symplectic frame iff its halved Jordan type and all its height sequences are constant along coefficient-Frobenius orbits of λ. This is a local pencil statement, not the cross-prime gluing assertion.

## Why this is enough

Each doubled length-l Jordan pair is hyperbolic over R_l=K[t]/(t^l) with the alternating pairing obtained by applying the coefficient-of-t^(l−1) functional to the ordinary determinant pairing over R_l. The mark in a pair has coordinates (a,b). An SL_2(R_l) change clears one coordinate and reduces the other to t^r: divide by the common maximal power of t and use the fact that the remaining vector has a unit coordinate. Such a change is symplectic and commutes with t. Doing this in every pair moves the entire mark into the carrier half U of U⊕U*. Every module automorphism on U then extends to its contragredient on U*, preserving the pairing.

A nonzero monomial coordinate t^r of length l has lifetime b=l−r. A module homomorphism can send a coordinate (r,b) to (r',b') iff r≤r' and b≥b'. This follows by writing the image of a cyclic generator and enforcing both its annihilator and the target valuation. Hence coordinates dominated in that order can be cleared by triangular transvections; keep one of equal coordinates and then keep only the antichain. In the remaining list, increasing r means increasing b. For j<b_max,
```
h_λ(j)−j = min{ r : (r,b) survives and b>j }.
```
The successive plateaux recover every surviving (r,b), including the last lifetime, and therefore the canonical marked type. This is the finite-module height mechanism behind the [enhanced nilpotent orbits](https://arxiv.org/abs/0712.1079) and the [degeneration order for elements](https://arxiv.org/abs/1005.5222); the displayed ranks make it directly testable here. Conversely heights are unchanged by every ambient commuting automorphism. For descent, use the companion of g^l over the base field for each Frobenius orbit polynomial g, and insert g^r in its marked summands. After splitting the primary field, g^r is t^r times a unit on every corresponding summand. Doubling with the dual gives the required finite-field symplectic model explicitly.

## Sharp finite cutoff with a known annihilator

Suppose all the unmarked Jordan data, the mark's exact annihilator polynomial, and the first k marked heights (j=0,…,k−1) are Frobenius invariant. The smallest ambient dimension in which a hidden marked failure can still occur is **12(k+1)** for every k≥0.

For k=0 take two conjugate eigenvalues of degree two, with carrier lengths 1 and 2 at each. Mark the length-one generator on one side and the length-two socle on the other; both lifetimes are one, but the heights are 0 and 1. For k≥1 put carrier lengths k,k+1,k+2 at each of two conjugate eigenvalues. On the first primary half mark the generator of length k+1. On the other mark the sum of the length-k generator and t times the length-(k+2) generator. Both lifetimes are k+1; the heights agree for j<k and differ at j=k. Double each carrier with its dual, with zero mark on the dual half. This works in every characteristic, including F_4 over F_2.

For sharpness let j≥k be the first failing index comparing two conjugate primary sequences of common lifetime ell (fixed by the annihilator). Thus ell≥j+1. Write r1<r2 for the two values of h(j)−j. One side contains a marked summand of length at least r1+j+1, whose lifetime is at most ell. The other side has a summand of lifetime ell, whose valuation is at least r2, hence strictly longer than that first summand. If j≥1 there is also a shorter summand: the second side's valuation minimum at j−1 equals the first side's, which is at most r1. Such a summand has lifetime exactly j, as it does not achieve the higher minimum r2 at j. Its length is at least j and less than the first long summand. Because the unmarked partitions agree, all three distinct lengths occur in each of the two carrier halves. Their total is at least j+(j+1)+(j+2)=3j+3. At j=0 the two long summands alone have total at least 1+2. An eigenvalue orbit containing a mismatch has at least two primary spaces and polarization doubles each carrier, giving 12(k+1). The equality construction attains it.
