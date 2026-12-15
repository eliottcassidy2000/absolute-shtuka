# Exact real quadratic energy at the minimal dyadic moment widths

The [prime-power unit-class cutoff](https://github.com/eliottcassidy2000/math/blob/653976dbf3c453896f19a975e8d90472189cc953/research/roth_unit_coset_zero_moments_all_primes_sharp_20261215.md) says 8 odd slots suffice to set the first two moments to zero 2-adically, and 16 to set the first three to zero. Here we keep those widths and ask a different question: how expensive are **integer approximants** under the ordinary positive square norm?

Let P_j=Σ x_i^j for odd integers.
- At width 8 with P_1=0 exactly, the set of values of P_2 is precisely the positive multiples of 8.
- At width 16 with P_1=P_3=0 exactly, the set of values of P_2 is precisely the positive multiples of 16.

Consequently for target precision 2^t the minimum squared Euclidean energy is **2^max(t,3)** at width 8 and **2^max(t,4)** at width 16. The same minima hold when only congruences on P_1 and P_3 are requested: for t below 3 or 4 the number of odd entries itself lower bounds the positive square sum, and for t beyond that the nonzero multiple of 2^t lower bounds it. The explicit packets below have exact zero odd moments as indicated. In particular the minimum log maximum coordinate is (t/2)log 2+O(1): at fixed width N every candidate has max |x_i|≥sqrt(2^t/N), and an energy minimizer has max |x_i|≤sqrt(2^t) once t≥log₂ N.

## Construction with eight entries

Odd squares are 1 mod 8, giving necessity. For integers a,b,c write
```
 H(a,b,c)=(a+b+c, a−b−c, −a+b−c, −a−b+c).
```
It has sum zero, squared norm 4(a²+b²+c²), and four odd entries if a+b+c is odd. To realize 8m use two such blocks, which amounts to representing S=2m as six squares with each triple having odd coordinate sum.

* If S≡2 mod 4, apply [Lagrange's four-square theorem](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/SumFourSquares.html#Nat.sum_four_squares). Exactly two of the four coordinates are odd. Put one odd into each triple and distribute the two even coordinates and the two zero pads.
* If S≡4 mod 8, write S=4u with u odd. Represent u by four squares and multiply the four coordinates by the ordinary order-four Hadamard matrix. The transformed four coordinates are all odd (their common parity is the coordinate sum of the original representation), and their squared norm is S. Split the transformed coordinates one versus three and pad the first triple by two zeros.
* If S≡0 mod 8, S≥8. Apply the previous construction to S−4 and replace one of the zero pads by 2. The parity is unchanged and the norm rises by 4.

This covers every positive multiple of 8 without negative multiplicities. Signs of coordinates are allowed, but **every slot contributes positively to P_2**. For instance (9,5,−5,−9,5,1,−3,−3) attains energy 256. An exact integer replay checked 512 energies through 4096.

## Sixteen entries and the sign distinction

For odd x, x³−x≡x²−1 mod 16: the difference is (x−1)(x²−1), which is divisible by 16. Thus P_2≡16+P_3−P_1≡0 mod 16. Conversely concatenate any eight-entry packet above and its negation; the odd moments cancel exactly and its energy doubles. This covers every positive multiple of 16. It is not pairing the eight entries themselves at width 8, which would force the energy to be 8 mod 16.

Fixed externally **signed weights** are a different model from negative coordinate values: with one plus and one minus on the same input, their square energies cancel. So the [signed dyadic width construction](https://github.com/eliottcassidy2000/math/blob/a6a143144dbdc91f9ef43e5ffe85b9f19d5fc933/research/roth-signed-fourth-dyadic-moment-mod32-sharp-nineteen.md) cannot by itself carry this positive infinity-norm argument. Conversely this exact benchmark does not establish a uniform height for the selected original Roth row or a global comparison. It is an elementary arithmetic control for the [absolute-shtuka docket's separation between local lift and infinity norm](https://github.com/eliottcassidy2000/each-problem/tree/main/absolute-shtuka).
