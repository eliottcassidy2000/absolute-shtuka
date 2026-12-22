# Two consecutive wild modes at degree one: exact raw Smith profiles

**Status: proved local raw-coefficient statement for Project 03.** Let ζ be primitive of order N=p^a≥2, normalize v(ζ−1)=1, and assume N|L. Take only the two consecutive modes α_0 and α_0ζ with α_0 a unit. For the unknown degree ≤1 polynomials P_0(Y)=b_0+a_0Y, P_1(Y)=b_1+a_1Y, read raw coefficients of

    α_0^r [P_0(LX+r)+ζ^rP_1(LX+r)].

The full bank 0≤r<L has four Smith valuations:

    p odd:  (0,0,1,3)
    p=2:    (0,0,2,2).

This holds regardless of the wild order or extra powers of p in L. In particular it is not the full-fiber formula at N>2, and applying the raw-transport cost phase by phase can badly overestimate the partial-fiber optimum. At N=2 it recovers the [two-mode square-bank example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01ccaab79576c3cca31efb105d188a59716aaff3/research/two-mode-wild-raw-smith-upper-half-lift.md).

## Eliminate the two unit pivots

Remove unit α_0^r from each slot. The constant slots at r=0,1 eliminate b_0,a_0 by integral row/column operations: the coefficient matrix in those two unknowns is [[1,0],[1,1]]. Their elimination leaves, in (b_1,a_1), the constant rows and slope rows

    J_r = (ζ^r−1−r(ζ−1), r(ζ^r−ζ)),
    K_r = L(−(ζ−1), ζ^r−ζ).

Write z=ζ−1. For all nonnegative r, the constant row satisfies

    J_(r,1) = binom(r,2)z² mod z³,
    J_(r,2) = r(r−1)z mod z².

The lowest possible term of a constant-constant determinant (degree three) vanishes: the displayed leading vectors are proportional because r(r−1)=2 binom(r,2). All these determinants therefore have valuation≥4. Directly,

    J_2=(z², 2ζz),   J_3=(z²(3+z), 3ζz(2+z)),
    det(J_2,J_3)=ζz⁴.

## Odd residue characteristic

Every constant row has all entries divisible by z, and J_2 attains valuation 1. The slope rows have entries of valuation at least v(L)+1≥3, since v(L)≥v(p)≥2. All mixed minors have valuation≥4 as well. If L≥4 the two displayed constant rows attain determinant valuation 4. The only remaining possible L is 3, when N=p=3 and v(L)=2. Then K_1=(−Lz,0), and det(J_2,K_1) has valuation 1+3=4. The two remaining Smith valuations are 1 and 3.

## Dyadic residue characteristic

The first component of J_r has valuation≥2. For the second: if r is even then v(r)≥1 and ζ^r−ζ is divisible by z. If r is odd then ζ^{r−1}−1 is divisible by ζ²−1=z(ζ+1); ζ+1=z+2 is divisible by z. Thus again the second component has valuation≥2. The first component of J_2 attains 2, and every K_r also has valuation≥2. If L≥4 use the same determinant ζz⁴. When L=2, K_0 and K_1 form an invertible two-by-two over the residue field after dividing by Lz, so their determinant has valuation 4. This gives exponents 2 and 2.

## Structural links and scope

Two raw constant slots provide cheap integral pivots; a second pair of Taylor slots determines which residue characteristic is active. The cancellation in the degree-three determinant is a genuine overlap, not a coincidence of total counts. It connects the [normalized Fourier staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1457f20778ed23326b064811e0b7dac56b74ba5/research/heraclitus-project03-consecutive-wild-root-smith-staircase.md), the [one-mode raw staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29116636502bf1a0f3fa6f0b184521cc66691997/research/shannon-project03-one-mode-raw-truncated-factorial-smith.md), and the [full-fiber result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5c9793170815356309c6d95f9fd9f0faa52f34a/research/gauss-project03-sharp-raw-grouped-root-precision.md). In this partial fiber, the phase polynomial cannot isolate a single residue. The raw term r supplies extra separation that the full fiber can hide. This does not claim a global height estimate or a construction of an absolute shtuka.
