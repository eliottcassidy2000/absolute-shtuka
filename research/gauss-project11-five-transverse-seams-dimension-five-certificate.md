# Dimension five closes: five transverse binary seams are rigid from n=5

The [uniform theorem for n≥6](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e317afcf2f6744de3e6dee106917bc5d07e1458/research/gauss-project11-five-transverse-seams-rigid-from-six.md) left n=5. Here an exhaustive binary rank certificate gives degree-five pinned scalar patch dimension exactly four for every five transverse seams in F2¹⁰. Thus n=4 really is the last exceptional dimension.

## Two normalized cases

Normalize three ordered seams to axes and diagonal, the fourth to graph A, and the fifth to graph B. Transversality is invertibility of A,A+I,B,B+I,B+A. An A with no eigenvalue 0 or 1 in dimension five is either irreducible quintic or the direct sum of an irreducible quadratic and cubic. No other factor degrees can sum to five without a degree-one factor.

The six quintic conjugacy types form one orbit under the coordinate changes A↦A+I and A↦A^{-1} permuting the three normalized seams. Indeed the six Möbius maps form S3; if a nonidentity map of order r=2 or 3 fixes an exact-degree-five Frobenius orbit it takes a root to its 2^j power. Commuting with Frobenius and iterating r times gives 5|rj, hence j=0. Such a Möbius map cannot fix an element of degree five. The two quadratic-plus-cubic types are interchanged by reciprocal, since the cubic polys are reciprocal and the quadratic is self-reciprocal. Thus only two representative A are needed.

## Exact data

The columns below encode vectors by their five binary coordinate bits.

| A columns | Order | Rank on first four seams | B orbits tested after transversality | Named admissible B | Rank with fifth seam |
|---|---:|---:|---:|---:|---:|
| 2,4,8,16,5 | 31 | 121 | 26,074 | 807,424 | 151 always |
| 2,3,8,16,12 | 21 | 121 | 38,442 | 807,168 | 151 always |

Restrict all squarefree monomials of degree ≤4 in ten binary variables to the 155 punctured seam sites. This is the complementary-degree dual to degree-five Boolean functions, so the supported pinned space has dimension 155−151=4, already accounted for by whole-seam shifts. In the named normalization the total number of admissible (A,B) is 2,331,338,342,400: the six quintic classes each have size |GL5(2)|/31, and the two mixed classes have size |GL5(2)|/21.

## Replay

Encode B by five consecutive five-bit columns, loop from 0 to 2^25−1, and mark each full orbit under B↦ABA^{-1}. This suffices since conjugation by A fixes the first four seams and preserves degree. Count 1,082,432 and 1,598,080 orbits respectively before filtering. For each representative use ordinary binary matrix elimination to test invertibility of B,B+I,B+A. For every surviving orbit proceed as follows:

    e(s,t) = vector of 1[(u&mask)=mask] over masks of weight <=4,
             where u=s OR (t<<5)
    P = span of e(x,0), e(0,x), e(x,x), e(x,Ax), x=1,...,31
    Q = the 31 vectors e(x,Bx), reduced modulo the fixed pivot basis P
    count orbit_size at patch dimension 155 - rank(P) - rank(Q)

Both rows have rank(Q)=30 on every surviving orbit. For fast conjugation one can pretabulate the separate contribution of each of the five columns of B to ABA^{-1}; these tables are XORed when marking an orbit. No random sampling is used.
