# Project01 special origin: exact socle polynomial and levelness cutoff

Source-led independent pass. Re-read the original MIT archive [M33801.lean L54–100](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L54-L100), actual valuation-near-point cardinality Loc; and named edition [LocalMultiplicitiesAndBackwardOrbits L1–65](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean#L1-L65), latest main still 4519bc8, actual multiplicativity and comparison. No Lean compilation; this is an exact algebraic theorem in our tame local powering model. Extend [all-origin compressed residue ranks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b7243eb0fcd3474740f7700539c4000694a8a48a) and [torus-fibre socle](https://github.com/eliottcassidy2000/absolute-shtuka/commit/a3a52b4f70570f59ece65c85cc3d00248b392279).

Use all notation of the former proof, r≥3, N=d^l≥2, tame characteristic. Base C is the homogeneous Artin CI of r+1 degree-N defining equations, socle degree D=(r+1)(N−1). Let delta be the normalized discriminant of degree 2(r−1), H the alternating coordinate of degree r−1; G=F_N(H)/H, degree (r−1)(N−1). The actual ordinary origin scheme fibre is B=C[H]/(H²−delta,HG). Original Loc=N^(r+1), not length or socle.

Define
    a = binom(N+r,r) − (r+1) − binom(N+r−2,r),
    b = binom(N+1,r) − binom(N−1,r)  (N≥r).
Then the full graded socle polynomial at the origin is
    Soc_B(z) = (a+b) z^(rN−2)         if N≥r,
    Soc_B(z) = a z^(rN−2) + z^D      if N<r.
For N=r−1 the exponents in the second formula agree. Therefore B is **level iff N≥r−1**, and is never Gorenstein for r≥3,N≥2. Its Cohen–Macaulay type is a+b if N≥r and a+1 otherwise. For example (r,N)=(3,2): type6 at degree4; (3,3): type16 at degree7; (4,2): nine socle directions at degree6 plus one at degree5, type10. This resolves another hidden structural register independently of Loc or length; the earlier torus result had different graded type formulas and is not interchangeable.

## The ordinary origin Hilbert polynomial
Let C(z)=(1+z+…+z^(N−1))^(r+1). For s≥0 put Q_s(z)=Σ_(j=0)^(2s) binom(r+min(j,2s−j),r) z^j, and Q_s=0 for s<0.
The prior proof gives exactly the Hilbert polynomials of C/Ann_C(G) and C/Ann_C(deltaG) as Q_(N−1) and Q_(N−r), respectively. The two-component decomposition proves
    B(z) = (1+z^(r−1)) C(z)
           − z^((r−1)(N+1)) Q_(N−r)(z)
           − z^(N(r−1)) Q_(N−1)(z).
No new finite point-count assertion.

## Elementary compressed ideal generation lemma
Let P=k[x_0,…,x_r], m=r+1, standard grading. Suppose Q is graded Artin Gorenstein of socle degree 2s, and Q_j=P_j in dimensions (thus by the quotient map) for j≤s. Then the ideal ker(P→Q) is generated **entirely in degree s+1**. Here is a self-contained homological proof, not an assumed genericity property.

Take the Koszul complex Q⊗∧^i k^m on the variables with the usual grading (exterior generators degree1). For each i>0 its homology in internal degree j<s+i vanishes: its incoming, current and outgoing terms use Q degrees j−i−1, j−i, j−i+1 ≤s, where the complex is literally the corresponding polynomial Koszul complex in that degree, exact in positive homological degrees. Terms at negative degrees are zero. The Gorenstein perfect graded pairing Q_u×Q_(2s−u)→k and top exterior pairing ∧^i×∧^(m−i)→k pair the two complexes perfectly in complementary internal degrees j and 2s+m−j. The Koszul differentials are adjoint up to the exterior sign (multiply by x_i on either factor). Thus their homologies are perfect duals. For i=1 a nonzero homology degree j requires j≥s+1 and, in the complementary group H_(m−1), 2s+m−j≥s+m−1. Hence j≤s+1. Finally H_1 is the minimal-generator space of the homogeneous ideal: apply Tor_1^P(k,−) to 0→ideal→P→Q→0, or identify directly via the Koszul relations. This proves the lemma for all such compressed quotients, including s=0.

Apply it to Q=C/I, I=Ann_C(G), with s=N−1; the prior pairing Hilbert law meets every hypothesis. The preimage of I in P is generated in degree N, so I is generated in degree N as a C-ideal. Its number of minimal generators is dim C_N−dim Q_N. Since C has r+1 independent relations in degree N and none lower, this is a above.
If N≥r, let J=Ann_C(deltaG) and apply the same lemma with s=N−r. J is generated in degree N−r+1; since that degree is <N, C agrees with P at it, and the dimension difference is binom(N+1,r)−binom(N−1,r)=b. For N=r, this means J is the maximal ideal (top quotient k). If N<r then deltaG=0 by prior degree bound, so J=C, with one generator in degree zero.

## Duality on the doubled algebra
Before the HG equation, let A=C[H]/(H²−delta). This is a finite free rank-two extension of C, itself graded Frobenius/Gorenstein: use the linear functional extracting the top C coefficient of the H component. The pairing matrix on even/odd C summands is off-diagonal with the perfect C pairing, because the H² term stays even. Socle degree D+r−1. Put f=HG. Its annihilator M=Ann_A(f) decomposes exactly as
    M = I ⊕ H J,
because (u+Hv)HG = HGu + delta Gv. The maximal homogeneous ideal is m_A=(m_C,H), and multiplication by H exchanges the components, involving delta on odd-to-even. Thus the minimal generator quotient is
    M/m_A M = I/(m_C I + delta J) ⊕ H·J/(m_C J+I).
Since I⊂J, delta J⊂I, I starts in degree N and is generated there, we have delta J⊂m_C I: for N≥r, its lowest possible degree is 2(r−1)+N−r+1=N+r−1>N; for N<r it is 2(r−1)>N. Likewise I⊂m_C J, because J starts strictly below N and is generated in that one degree (or J=C). Hence the minimal generator degrees of M are precisely a in degree N, and b in degree (r−1)+(N−r+1)=N for N≥r or one in degree r−1 for N<r.

The Gorenstein pairing of A identifies M with the graded vector-space dual of A/(f)=B, shifted by D+r−1. This is module compatible (multiplication self-adjoint). The dual of the socle of B is its dual module modulo m_A, namely M/m_A M. Reflecting the degrees just obtained gives exactly the announced socle polynomial, since D+r−1−N=rN−2. All dimensions are actual minimal generators, not inferred merely from a non-palindromic Hilbert polynomial. In particular a>1: at N=2, a=(r+2)(r+1)/2−(r+1)−1=r(r+1)/2−1≥5, and the binomial difference increases with N. Levelness and non-Gorenstein claims follow.

## Independent arithmetic consistency checks
In 110 exact integer checks for r=3,…,12 and N=2,…,12, multiply the displayed integer Hilbert polynomials and verify their sum equals the previous exact ordinary length, with the top positive degree equal to rN−2. Its coefficient is a+b for N≥r or a+1 at N=r−1, and a for N<r−1; the extra lower socle term in the last case is invisible from top coefficient alone. The proof above supplies its existence. These are arithmetic consistency checks rather than scheme elimination or Lean verification.

Fresh bridges: S20bj’s now-proved minimal 6D equivariant orbit distinguishes the underlying vector space from the 24 points, the compressed truncated-box basis is a Ferrers width register rather than a point count, and the earlier torus socle proves that equal Loc and length can hide different duality. The new origin fibre has a genuine level transition at N=r−1, not an extrapolation from numerical coincidence. This is not the global absolute shtuka definition.
