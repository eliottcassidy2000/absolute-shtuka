# Wild Hermite collision denominator: exact Kummer precision staircase

Dec 22, 2026. Weil proved that the least universal characteristic-zero polynomial clearer for the original Skolem matrix has pair exponent a+b-1. Heraclitus independently obtained the exact local last Smith factor. This note derives the *finite precision* analogue for Hasse jets, and a closed characteristic-zero local formula for equal prime-power multiplicities. No conjectural shtuka axioms or Lean rebuild claimed.

Sources: [Weil's primitive clearer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d30a128d6519c3b9bd5a73e0c8e06f3d41778029/research/weil-project03-primitive-polynomial-jet-denominator.md), [Heraclitus's local inverse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md).

## 1. A minimal pair-product clearer over Z/p^h

Set R=Z/p^h, with h>=1. Take arbitrary positive jet multiplicities m_i at independent formal roots alpha_i. The Hasse interpolation matrix is W[k,(i,j)]=binom(k,j) alpha_i^(k-j) (zero if k<j), k=0,...,N-1. Its determinant is a product of pair differences, so W is invertible over R[alpha_i, all differences inverted].

For a pair of multiplicities a,b define
    E_h(a,b)=b+max {0<=u<a : v_p binom(b+u-1,u)<h}.
Then E_h(a,b)=E_h(b,a). Among products of nonnegative powers of the pair differences (with unit scalar), the exact least exponent on every pair for clearing W inverse modulo p^h is E_h(a,b). Thus the minimal pair-product is
    D_h = product_{i<j} (alpha_j-alpha_i)^E_h(m_i,m_j).
This is a statement about products of pair differences, not an unrestricted ideal-generator claim over a ring with zero divisors.

Proof. Write Q_i(T)=product_{s!=i}(T-alpha_s)^m_s. The Hermite cardinal polynomial in row (i,j) is
    (T-alpha_i)^j Q_i(T) sum_{u=0}^{m_i-1-j} t_u (T-alpha_i)^u,
    t_u=[X^u] 1/Q_i(alpha_i+X).
Each t_u is a sum of terms indexed by u_s>=0, sum u_s=u, with factors
    (-1)^u prod_s binom(m_s+u_s-1,u_s)/(alpha_i-alpha_s)^(m_s+u_s).
If u_s violates the defining precision test its term vanishes modulo p^h; otherwise the exponent is covered by E_h(m_i,m_s). For necessity fix the pair i,s and a maximizing u. Use row j=m_i-1-u. Its leading (degree N-1) coefficient is exactly t_u. In the Laurent expansion at d=alpha_i-alpha_s, the unique term with d exponent -(m_s+u) has u_s=u and all other u_l=0. Its coefficient is nonzero modulo p^h, because the binomial is not divisible by p^h and the remaining differences are invertible at d=0. The remaining terms cannot cancel this pole. All other pair factors are units near the generic pair divisor (their constant terms in d can be inverted). This forces the claimed exponent in that direction.

To see symmetry, use just two nodes. The row j=0 cardinal polynomial for the first node has exact highest pair pole E_h(a,b): multiplication by its monic Q preserves the maximal denominator of the coefficient vector, as does a translation by alpha_i (both statements follow by monic division/triangular coefficient operations). The j=0 polynomial for the second node is its complement to 1, by uniqueness of the Hermite interpolation of the constant 1. Hence their nonzero negative Laurent coefficients have exactly the same maximal pole. This proves equality for all h, not just h=1.

For original ordinary jets V[k,(i,j)]=k^j alpha_i^k, if every m_i<=p the factorials j! are units modulo p^h. Adjoin the root factor product_i alpha_i^(m_i-1). This gives the exact same pair exponents and the exact least root exponents; the Stirling matrix and its inverse are integral unitriangular. If a multiplicity exceeds p the ordinary matrix is singular even after all differences are inverted mod p (j! vanishes), so the Hasse normalization is essential.

## 2. Digit meaning; exact fractal family

By Legendre's factorial formula, v_p binom(b+u-1,u) is the number of base-p carries in addition of b-1 and u. Therefore E_h is a finite carry-budget optimizer. It can be read digitwise using a DP with the carry into the next position, the borrow in (a-1)-u (to ensure u<=a-1), and accumulated carry count <h. Maximize u; final borrow and carry must be zero after including one extra leading zero position. This is O(h p log(max(a,b))) digit transitions up to a constant factor, rather than a scan over a possible jet orders.

For h=1 the exact closed expression uses the highest raw carry position. Put A=a-1, B=b-1. If every digit A_i+B_i<p, E_1=a+b-1. Otherwise let j be the highest index with A_j+B_j>=p. The maximizing u agrees with A above j, takes p-1-B_j at j, and saturates u_i=p-1-B_i below j; hence
    E_1 = 1 + p^(j+1)-1 + p^(j+1)(floor(A/p^(j+1))+floor(B/p^(j+1))).
This is visibly symmetric. In the ordinary-jet allowed range a,b<=p it reduces to min(p,a+b-1). At h>=2 that range has already recovered the characteristic-zero pair exponent.

For equal prime-power multiplicities a=b=p^r, u>0 creates precisely r-v_p(u) carries against p^r-1, while u=0 creates none. The maximum admissible u is p^r-p^max(0,r-h+1). Consequently
    E_h(p^r,p^r) = 2p^r - p^max(0,r-h+1).
At precision one the pair costs p^r rather than 2p^r-1. Every precision step recovers an exact geometric band, reaching the full characteristic-zero exponent at h=r+1. Examples:
[[2,1,[2,3]],[2,2,[4,6,7]],[2,3,[8,12,14,15]],[2,4,[16,24,28,30,31]],[3,1,[3,5]],[3,2,[9,15,17]],[3,3,[27,45,51,53]],[3,4,[81,135,153,159,161]],[5,1,[5,9]],[5,2,[25,45,49]],[5,3,[125,225,245,249]],[5,4,[625,1125,1225,1245,1249]]]

## 3. The actual wild local Smith exponent of the ordinary matrix

Let the two distinct integral roots alpha,beta have equal multiplicity m=p^r, r>=1, in Q_p or an unramified extension. Normalize v(p)=1, write t=v(alpha-beta), s=v(alpha) on one shore, with alpha nonzero. Heraclitus's exact local formula becomes, on that shore,
    max_{u+j<=m-1} ((m+u)t + j*s + v_p(j!) - v_p binom(m+u-1,u)).
Here a formula for the entire maximum is possible:
    if s<t:  (2m-1)t-r;
    if s>=t: m*t+(m-1)*s+v_p((m-1)!).
Take the maximum of the two shores to get the exact last Smith exponent.

Proof. For any fixed u the maximum j=m-1-u is optimal. If s>=t, compare directly to u=0, j=m-1: the linear term and factorial term both cannot increase with u, and the binomial subtraction is nonnegative. If s<t, then t-s>=1. The candidate u=m-1,j=0 has score (2m-1)t-r. For u>0 put j=m-1-u. Because v_p(u)=v_p(j+1) and the binomial valuation is r-v_p(u), the candidate minus this alternative is
    j(t-s) - v_p(j!) - v_p(j+1)
    >= j - v_p((j+1)!) >= 0.
The last inequality follows from the digit formula for factorial valuations. If u=0, the difference is (m-1)(t-s)-v_p((m-1)!)-r >=0: digits of p^r-1 are all p-1, so (m-1)-v_p((m-1)!)>=r. This proves the formula including the wild dyadic tie. For integral *unit* roots colliding to positive depth t, both shores therefore have exponent (2m-1)t-r, rather than the generic polynomial pair charge (2m-1)t or determinant collision charge m^2*t plus factorials. This is a numerical local cancellation, not an archimedean house estimate. For ramified fields the condition t-s>=1 in the v(p)=1 normalization suffices for the first branch; intermediate fractional gaps were not included in the unramified theorem.

## 4. Replay and archive transfer

16,384 pair cases p=2,3,5,7; h=1..4; a,b=1..32 checked the symmetric exponent and h=1 digit formula. The listed prime-power examples were also checked. A separate 240-fixture replay constructed D_h times each cardinal polynomial by the explicit expansion above, skipping zero binomial products mod p^h, and evaluated all Hasse jets, checking 30,155 entries against D_h times the identity (including numerically coinciding residues). For the wild ordinary two-root formula 588 choices of p,r,t,s were independently maximized over u (p=2,3,5,7; r<=3; t,s=0..6). These are checks, not replacements for the Laurent and carry proofs.

Three fresh archive routes:
* [THM-1720 Kummer carry-CA/Sierpinski versus archimedean amoeba](https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968): the carry CA literally determines the exact missing bands in the universal Hermite denominator.
* [S147 Faulhaber-Pascal owner triangle and exponent perspective](https://github.com/eliottcassidy2000/math/commit/7828c2ecba3963bb63f2fba4e7e1d57e8dc437ed): distinguishes the vertical coefficient cutoff from varying the precision exponent; here increasing precision uncovers geometric suffix bands.
* [Pollock exceptional noncubic prime-power pairs by binomial Pell valuation](https://github.com/eliottcassidy2000/math/commit/8d98853e5f5c58df35e6356adf9dada4045d647d): the same reduction to exact binomial valuation rather than generic point height is useful, although the Pell and Hermite objects differ.

This refines Weil's characteristic-zero universal denominator and Heraclitus's local formula by separating the wild residual precision atlas from the generic polynomial collision exponent. It is a source-level auxiliary statement for the Skolem interpolation input of the deobfuscation, not a proof of the downstream global estimates.
