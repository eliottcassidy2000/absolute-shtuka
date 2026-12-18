# Exact gcd-size presentation for a local gluing seam

The [primitive remainder compressor](https://github.com/eliottcassidy2000/math/blob/084fe644370fd8cc2e530d2243d701eec0bfe2c1/research/absolute-shtuka-primitive-remainder-reduces-smith-rank.md) uses the degree d of the visible primitive remainder. The optimal matrix size is instead **e = deg gcd(P̄,Ū)**, where U=(Q mod P)/π^c is the primitive remainder and c is its coefficient content valuation. In particular, d can grow without bound with e=1. This is a local interpolation calculation, not a construction of the absolute shtuka.

## A minimal single multiplication matrix

Work over a complete DVR R, with residue field k. Assume the original monic P,Q have nonzero resultant. Put G=gcd(P̄,Ū), chosen monic. Write P̄=GA, Ū=GB, so gcd(A,B)=1. Choose a,b∈k[T] with aA+bB=1, and lift all four polynomials to R[T], with tildes denoting arbitrary fixed lifts. Set

    F = ã P + b̃ U,
    J = −B̃ P + Ã U.

The generator-change matrix has determinant 1 modulo π, hence is invertible over the restricted series ring R⟨T⟩ (a geometric series in the coefficientwise π-adic error suffices). Thus (P,U)=(F,J) in that ring. We have F̄=G and J̄=0. Prepare F as a unit times a monic W of degree e by the [same digit-by-digit division](https://github.com/eliottcassidy2000/math/blob/084fe644370fd8cc2e530d2243d701eec0bfe2c1/research/absolute-shtuka-primitive-remainder-reduces-smith-rank.md). Then

    R[T]/(P,U) ≅ R⟨T⟩/(F,J) ≅ (R[T]/W)/(J mod W).

The comparison with the first polynomial quotient follows from restricted monic division by P. Therefore a **single** e×e multiplication matrix, by J mod W, presents the full primitive cokernel. All its entries are divisible by π. No smaller square matrix over R can present this module: modulo π it needs e generators, since that reduction is k[T]/G. To obtain the original n Smith exponents, add n−e unit slots and add c to each exponent.

The construction is constructive at any declared finite precision since generator change, preparation, and remainder computation are all valid modulo π^j. It can also be iterated as a smaller-stage algorithm: remove the content of J mod W, then repeat on W and the resulting primitive remainder. If there is another stage, the positive length falls by at least the number of active slots. The quotient is canonical even though Bezout representatives and matrix coordinates are choices. Frobenius transport of charts transports the quotient when it preserves P,U; there is no claim that independently chosen Bezout lifts respect that transport automatically.

## Saving precision once the determinant is independently known

Write L′=v(Res(P,Q))−nc for the sum of the remaining primitive exponents. If only one slot survives, it is exactly L′. Otherwise the [truncated-matrix Smith fiber](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f49f655e82ede8207b17a0e8bde533a086ebbb98/notes/truncated-gluing-matrix-exact-smith-fiber.md) shows that precision floor(L′/2) is sufficient for the compressed matrix, not L′+1: visible exponents are fixed and there can be at most one unit of undistributed length if two or more slots remain hidden. A first residue test is still needed to construct the compression. This is a matrix precision statement **with** the determinant read, not a universal bound on address digits without it. If computing U from P,Q, allow the initial c-digit loss in division by π^c.

## Arbitrarily large genuine root charts, one remaining slot

For n≥2 choose a prime p>2n and a≥1. Take

    P-roots: 0,1,…,n−1,
    Q-roots: p^a,n,n+1,…,2n−2.

Only the root label 0 is common modulo p. Thus e=1. Yet Q̄−P̄ has degree n−1: its coefficient in that degree is −(n−1)²≠0 mod p. All cross differences are units except 0−p^a, so the entire primitive group is R/π^a. For n=5,p=11,a=4 the former 4×4 primitive presentation reduces to a single entry of valuation four. This calculation uses actual marked root polynomials, rather than arbitrary lifted matrices.

## Provenance and archive moves

- [The archive's independent Smith-stage ledger](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) records which digits survive a residue-tree join. It motivated separating the exact number of primitive slots from the visible degree of a polynomial.
- [The linked-overlap archive](https://github.com/eliottcassidy2000/math/commit/b6d53120c83e1f7f53a43bb85e5c206e6a77a03a) requires both local charts in the same marked coordinate. The Bezout generator change is unimodular over the shared ring, not separate elimination in unrelated charts.
- [The ramified Frobenius comparison](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) keeps an integral matrix before diagonalizing. Here it motivates making the statement on the quotient functor before discussing optional presentation choices. The pinned [Project Zeros M12300 declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean) explicitly keep marked point sets under rewriting and Frobenius; they do not identify their object with this polynomial seam.
