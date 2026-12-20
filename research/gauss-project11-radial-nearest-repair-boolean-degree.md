# Nearest radial repair first appears at Boolean degree five

For the F32 radial two-translation problem, keep the four pins and Frobenius. The globally best 500-edit repair is attainable at Boolean correction degree five, but **not** at degree four or less. Degree six reaches the unrestricted nearest repair for every one of the 480 admissible radial maps. These degrees apply to the two correcting bits on the eight-dimensional binary quotient, not to the field-polynomial register.

| Nearest edit cost | First degree 5 | First degree 6 |
|---|---:|---:|
| 500 | 198 | 162 |
| 510 | 78 | 42 |

This follows the [quadratic census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b0dbd93008f77c69ab552d1e56a8fa778fb675b/research/euclid-project11-radial-quadratic-repair-census.md) and the [quadratic obstruction without Frobenius](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f5eee4739b7407303d1448ecccc46527641f93f/research/nemenyi-project11-radial-quadratic-repair-obstruction-f32.md).

## Nearest choices are affine

Use the additive pinned baseline Tr in each lane. Every fully equivariant repair is R=Tr+Q with Q invariant on V=F32²/F2² and Q(0)=0. On a coset take the four corrected labels P(x)+Tr(x). The nearest allowed Q values are the most frequent labels. Their number is 1, 2 or 4, so this allowed set is always an affine subspace of F2². Exactly test it by writing c·Q=b for each nonzero c in F2² for which c·v=b is constant on the majority set. This captures every nearest choice, including ties, without branching.

For degree d take each nonconstant squarefree monomial of degree ≤d on V, XOR its five Frobenius translates, and retain an independent evaluation basis. Averaging is a projection since five is odd. The dimensions for d=1,…,8, with the pin at zero built in, are 0,8,16,34,42,50,50,51. The majority equations on the 52 coset orbits now form one binary linear system in twice the corresponding dimension.

## Dual explanation of the last two degrees

For invariant functions, binary degree ≤d is equivalent to having zero evaluation pairing with all invariant functions of degree ≤7−d. Indeed squarefree monomials pair to zero when their union omits a variable, and the complementary-degree dimensions add to 256. Pairings against arbitrary low-degree functions equal pairings against their Frobenius averages. There are no invariant linear forms on V: the order-five averaging of each source lane is its binary trace, zero in the quotient.

Thus degree six is only the XOR of the 52 orbit labels (both bits) being zero. Any all-distinct square orbit gives a freely chosen label that enforces it. All 480 F32 maps have an all-distinct square, as can also be checked in the replay below. Degree five imposes the same two parity constraints and their pairings against the eight quadratic reads. The degree-five decision is therefore a small syndrome-matching problem among the tied majority orbits.

## Exact replay

Field convention: t^5+t²+1, integer t=2, six slope orbit representatives (2,3,6,7,8,9). Enumerate the 4096 color assignments; keep the 480 with all four multiplicities odd. Binary slopes 0,1,∞ have labels 1,3,2. Quotient index u runs 0…255, with representative x=2(u&15), y=2(u>>4). Its Frobenius index is (x²>>1) OR ((y²>>1)<<4), where squares are field squares and the shifts are integer shifts. For each least-index orbit representative:

    for j in 0..3:
        X = x XOR (j&1); Y = y XOR (j>>1)
        H[P(X,Y) XOR Tr(X) XOR (Tr(Y)<<1)] += 1
    S = {a : H[a] = max(H)}
    direct_matches += orbit_size * max(H)
    impose c·Q=b for c=1,2,3 constant with value b on S

For each d in increasing order enumerate masks m=1,…,255 with popcount(m)≤d. A column on an orbit O has value XOR_{u in O} 1[(u&m)=m], since O has size 1 or 5. Retain columns in mask order when they increase rank; Gaussian-eliminate the combined system until it is consistent, and tally (1024−direct_matches,d). This gives the displayed census. For a 500-edit degree-five example, take colors (2,3,1,1,1,0), and little-endian combined coefficient mask 0x185eb2f55b46430e45480, with first bit's 42 coefficients in the low half. The pinned linear system is affine; the same elimination counts every optimal low-degree repair as two to the free dimension.

No bound on the integral lift or on absolute shtukas follows from this finite degree threshold.
