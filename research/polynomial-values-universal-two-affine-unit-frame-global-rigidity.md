# Global rigidity of two auxiliary affine coordinates in the Polynomial Values unit frame

The [coupled unit-frame construction and bounded search](https://github.com/eliottcassidy2000/absolute-shtuka/blob/08213f7c56485521a0faa85ff7990cdb5c234c55/research/heraclitus-polynomial-values-coupled-unit-tangent-frame-sharp.md) exhausts the problem globally: **there are no genuinely coupled universal pairs of any larger coefficient height.** After normalizing the auxiliary constant terms to +1, every pair is one of the eight signed permutation frames or one of the sixteen signed/permuted copies of the displayed coupled frame of height 4. This is about the finite-place unit-basis selector from the cited Lean passage, not the imported height estimate.

## Exact criterion in two variables

Keep x,y, and add f=1+ax+by and g=1+cx+dy. Write A for their two-by-two gradient matrix. At the origin, both f,g have to be units at all primes and the gradients must be independent modulo each prime. Thus before normalization the constants are ±1, and det(A)=±1.

Consider y=0, x nonzero modulo p. The coordinate x must have at least one usable partner: f if b is a unit and 1+ax is nonzero, or g if d is a unit and 1+cx is nonzero. If p divides a−c, unimodularity implies a and c are nonzero modulo p, so putting x=−1/a makes both f,g zero. This forces a−c=±1; if the difference is zero the same argument works at any prime. Similarly b−d=±1. If p divides b, then d is a unit, and the restricted g must never be zero for any nonzero x: equivalently p divides c. Interchanging rows and then x,y gives the exact prime-support conditions
`supp(b)=supp(c), supp(a)=supp(d)`,
where supp(0) is the set of all primes. Conversely, these conditions and the two unit differences suffice. If on one axis just one transverse coefficient is a unit, the corresponding linear coefficient along the axis vanishes and the auxiliary value is 1. If both are transverse units, their two affine values cannot both vanish because their linear coefficients differ by a unit. Off the axes use x,y, and at the origin use f,g.

## Collapse to adjacent powers of two

Change the signs of x,y independently so that a−c=b−d=1. Then c=a−1, d=b−1 and det(A)=b−a. Swapping columns if necessary gives b=a+1, so the matrix is
`[[a,a+1],[a−1,a]]`.
Only the equality of prime support of a−1 and a+1 remains. They differ by two. If either is zero the other cannot have all prime divisors; otherwise their common prime support is contained in {2}. If a is even, both are odd and must be ±1, forcing a=0. If a is odd, both absolute values are positive powers of two, and the only pair two apart is 2 and 4. Thus a=±3. The case a=0 gives the signed permutation orbit; a=±3 give the same coupled orbit represented by [[2,3],[3,4]] under row/column permutations and column sign changes. This proves the classification and sharp height without an alphabet cap.

The argument also gives an explicit obstruction to any other matrix: a prime dividing the determinant, a prime dividing one of the coefficient differences, or one witnessing the unequal opposite prime supports. The failing residue point is respectively the origin or a one-variable axis root. This explains why verifying the source selector is separate from knowing a global geometric or height theorem. No change to the original Lean files was made.
