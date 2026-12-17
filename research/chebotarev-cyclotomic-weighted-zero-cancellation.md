# A cyclotomic test for which marked Frobenius classes see a common zero

The [cyclic Hecke band ledger](https://github.com/eliottcassidy2000/math/blob/bd0df79a94419a08df62921cd4c1b2be06e31086/research/erh-nonsplit-chebotarev-hard-window-cyclic-hecke-band.md) expresses the logarithmic singularity for the class of a generator c of H as a weighted sum of Hecke multiplicities. At prime-power order the cancellation has a simple exact test. This is a finite diagnostic on divisors, not a claim that any particular off-line zero exists.

Let m=|H|, E=L^H, z=|C_G(c)| and ζ be a primitive mth root of unity. Label the characters of H by χ_j(c)=ζ^j. At a point ρ with Re ρ>1/2, ρ≠1, put a_j=ord_ρ L_E(s,χ_j)≥0 and let A(X)=Σ_(0≤j<m) a_j X^j. The coefficient of log(s−ρ) for the class of c^k, with gcd(k,m)=1, is A(ζ^(-k))/z. The normalizer may identify several generators, but does not alter the formula. The total a_j is d=ord_ρ ζ_L(s), by the abelian factorization.

## All primitive generators see the same vanishing decision

All values A(ζ^(-k)) with gcd(k,m)=1 are Galois conjugates. Hence *either every primitive generator sees the zero, or none does*. The latter holds exactly when Φ_m divides A in ℤ[X]. When d>0 and the value is nonzero, the algebraic norm also gives

    d^(1−φ(m)) / z ≤ |A(ζ^(-k))/z| ≤ d/z.

Indeed every conjugate has magnitude at most d and their product is a nonzero integer. If ρ is real, conjugation of the Hecke factors gives a_j=a_(−j mod m); the coefficients lie in the real cyclotomic subfield and the exponent φ(m) can be replaced by max(1,φ(m)/2).

In particular a simple zero of ζ_L is visible to *every* Frobenius class, not just to the identity class: for each cyclic chart exactly one a_j is one, so the modulus of the class coefficient is 1/z. This is a statement about logarithmic singularities, not hard-window sign when the zero is nonreal. At a real simple zero the coefficient is actually ±1/z, since the unique character is self-conjugate; if c has odd order it must be +1/z.

## The prime-power block test

Suppose m=ℓ^r and put u=ℓ^(r−1). Since Φ_m(X)=Σ_(i=0,…,ℓ−1)X^(iu) and deg A<m, divisibility holds exactly when

    a_j = a_(j+u) = … = a_(j+(ℓ−1)u)  for every 0≤j<u.

In fact the quotient then has degree at most u−1, and multiplication has no overlapping monomials between the blocks. Thus cancellation forces ℓ|d, and if d is a positive multiple of ℓ this is sharp as an algebraic multiplicity pattern (one nonzero block). When the order is 11 the entire vector must be constant; the five inverse classes cannot lose the singularity one at a time. When the order is 121 there are 11 independent block tests rather than 121 equalities. The collapse reads multiplicity in opposite directions to the earlier marked-generator decoder: the decoder distinguishes the generator as a label, while the vanishing decision forgets its label and retains only the cyclotomic divisor.

At composite orders with several distinct primes, the simple divisibility obstruction on d cannot be carried over. For order 6, the nonnegative polynomial (1+X³)+(1+X²+X⁴) vanishes at a primitive generator with total multiplicity 5, coprime to 6. The same example illustrates why total multiplicity alone is less informative than the marked cyclic ledger. These synthetic multiplicities are not asserted to occur for a number field.
