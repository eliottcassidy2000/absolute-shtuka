# A rigid serial walk realization and one-edge irreducible completion

**Scope.** This extends [Gauss's nonnegative walk compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1797921716100119) for the Project03/Skolem source. These are exact finite algebraic/graph results, not a general Skolem theorem, nor a global absolute shtuka. In particular perturbing a repeated characteristic factor is not the same as preserving its repeated-root jet structure exactly.

Let F be monic irreducible in Z[T], degree R, and suppose a nonnegative integer adjacency matrix A of order N=Rm, with distinct named endpoint vertices (N>=2), realizes the impulse

    W(z)=z^(N-1)/(z^N F(1/z)^m).

Here A_ij counts edges i->j. Assume Gauss's construction exists (for example F(T)=H^R G((T-1)/H) with G=T^R-sum b_j T^(R-j), b_j nonnegative integers and b_R>0).

## 1. Forced topology at the minimal state budget

The denominator of W is in lowest terms since its constant coefficient is one. Consequently its recurrence order is N (assuming F(0) != 0), so N states are minimal and det(TI-A)=F(T)^m. The first nonzero walk count occurs at N-1 and is one. Nonnegativity makes the shortest marked walk a simple path through every vertex. Relabel them in path order 1,...,N. Every successor edge has weight exactly one; no arc i->j with j>i+1 exists, since it would shorten the path. All strongly connected components are intervals (because the chain traverses every intermediate vertex). Their integer characteristic polynomials multiply to F^m, so each is F^k for some k>=1. By Perron-Frobenius the spectral radius of an irreducible nonnegative block is an algebraically simple eigenvalue. Hence k=1. There are exactly m consecutive R-vertex SCCs, and exactly m-1 intercomponent arcs, the unit chain links.

This is a structural rigidity theorem, not merely a realization: the repeated irreducible factor is visible as a serial condensation, while the first nonzero read pins the entire named path. No strongly connected nonnegative realization with N states is possible for m>1. In fact for arbitrary size, even after trimming invisible states, a positive irreducible realization would have a simple positive dominant pole and cannot realize the order-m pole.

## 2. One new root seam, exact delay

Add a single edge N->1 of positive integer weight e, producing A_e. All vertices now communicate; Gauss's loops make it primitive. The cofactor of this edge in TI-A is exactly 1 (the only shortest directed path is the full unit chain, and the minor is triangular). Thus

    det(TI-A_e)=F(T)^m-e,
    W_e(z)=z^(N-1)/(z^N F(1/z)^m-e z^N).

The numerator cofactor is unaltered (its deleted column/row remove the feedback entry). Every prior impulse before index 2N-1 is identical, and the first changed count is exactly +e at index 2N-1. The whole difference is divisible by e as an integer power series. In fact a single added feedback arc u<-v with v>=u changes the characteristic polynomial by a nonzero polynomial of degree N-1-(v-u): the first walk from u to v has length v-u and weight one, by the no-skip rule. Therefore only the full N->1 seam changes merely the constant coefficient. It is also the unique such arc preserving the whole maximum-length initial chain while changing only the constant coefficient.

## 3. Module-preserving irreducibility

Suppose an auxiliary prime q has F mod q irreducible. Choose e>0 with v_q(e)=1 and divisible by all desired chart moduli away from q (if q is itself retained, its residue chart survives but deeper q precision cannot be required). Then F^m-e is irreducible over Q_q and Q. Indeed if there were a proper factorization into monic integral q-adic factors, their reductions must be positive powers of F mod q. In the unramified degree-R extension, take a root a of F (Hensel lifts the simple finite-field root). Both factors evaluated at a are multiples of q, yet their product equals -e, contradiction. This proof works for any m, including q|m.

Example: Gauss's first rung G has ascending coefficients (-175,-121,-196,-170,-90,0,1), so G mod 2=T^6+T+1. Its successive squaring powers of T mod G are T²,T⁴,T³+T²,T⁴+T+1,T³+1,T. The gcds with T⁴-T and T⁸-T are one; hence irreducible over F2. With H=3^t, F mod 2 remains irreducible by the affine change T->T-1. For m=9 and N=54, e=70*3^A has v_2(e)=1 and is suitable for every cofactor precision dividing it. Thus the same residue recurrence has a primitive, irreducible 54-vertex completion, and its first distinction occurs at index 107, by precisely 70*3^A. This preserves the characteristic polynomial modulo the listed modulus, not the exact repeated-root Hermite credit.

## 4. Exact local splitting scale

At a place p write F's distinct roots a_i in an algebraic closure, c_i=v_p(F'(a_i)), s_i=max_{j!=i} v_p(a_i-a_j) (R>=2). If v_p(e)/m>max_i(c_i+s_i), then every root of F^m-e lies in exactly one marked cluster around a_i and satisfies

    v_p(x-a_i)=v_p(e)/m-c_i.

Proof: for each of the m distinct roots w of w^m=e, the polynomial F(a_i+Y)-w has Newton polygon with its first slope -(v_p(w)-c_i). Indeed the coefficient of Y^k has valuation at least c_i-(k-1)s_i, by expansion of Y product_{j!=i}(a_i-a_j+Y). The segment from (0,v_p(w)) to (1,c_i) is strictly below the later points, so there is one root at that exact distance. The resulting clusters are disjoint, exhausting Rm roots. This quantifies which finite marked root-address precision can survive the one-edge closure; actual multiplicities are changed.

For a bound at infinity, if |g_j|<=D and H>=1 then on |T|=1, |F(T)|<=H^R(D+1)sum_{k=0}^R(2/H)^k (a sharper bound is available for H>=3). Thus by Jensen, with L=H^R(D+1)sum_{k=0}^R(2/H)^k,

    h(a in F^m-e)=log M(F^m-e)/(Rm)<=log L/R+log(1+e/L^m)/(Rm).

For fixed R,m,D,e and H->infinity this has the same leading log H as the open-chain model.

## 5. Signed, all-real, irreducible completion (Shannon crossover)

[Shannon's positive real CRT construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d593263d55f917ba8b189dba4262a2543689e962/research/shannon-project03-positive-real-CRT-prescribed-sharp-Skolem-zero-sets.md) also has an irreducible degree-N analogue, though generally not with the single nonnegative seam. Let M be the desired chart modulus and suppose v_q(M)<=1, F mod q irreducible. Put L a sufficiently large multiple of lcm(M,q), e a fixed positive multiple of M with v_q(e)=1, and

    K(Y)=product_(i=0)^(m-1)(Y-Li)-e,    P(T)=K(F(T)).

K is Eisenstein at q and congruent to Y^m mod M. On the endpoints Li±L/3 the product has magnitude at least (L/3)^m > e and its signs are opposite. Hence K has m distinct real roots w_i in these disjoint intervals. For Shannon's F=H^R G((T-1)/H), the R positive brackets for G have absolute endpoint values bounded below by a fixed positive constant. Choose H=3^t sufficiently large so every |w_i| is smaller than the corresponding absolute values of F at the transformed endpoints. Each F-w_i has R distinct positive real roots. All N are distinct. The polynomial P is irreducible over Q_q by the exact same evaluation argument at a root of F (K(0)=-e). It has unchanged characteristic coefficients modulo M. Since the N roots are positive and distinct, Shannon's exponential-polynomial Rolle argument applies verbatim: every prescribed N-1 distinct nonnegative integer zero times are realized by one integral recurrence, with no other real zeros and minimal order N. The N roots are now one genuine conjugacy orbit, not R roots of multiplicity m. This does NOT preserve exact repeated-root Hermite jets, only their finite polynomial chart. The same local valuation splitting estimate applies to any w_i with sufficiently high p-valuation.

## 6. Euler's residence simplex with feedback: an exact crossover law

Write B(z)=1/(z^R F(1/z)), and suppose its simple dominant positive pole is z0 with [z^s]B(z)~C z0^(-s), C>0, and other poles strictly outside the circle. This is [Euler's uniform block simplex](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4fe3ea975269e4a3cf7171e0cfa41748d9edd27/research/euler-project03-walk-compiler-uniform-block-simplex.md). The full-circle feedback admits an exact positive expansion

    W_e(z)=sum_(j>=0) e^j z^(N-1+jN) B(z)^(m(j+1)).

Consequently at n=N-1+S, the weighted contribution of precisely j complete root-seam crossings is e^j [z^(S-jN)]B^(m(j+1)); it vanishes for jN>S. Consider real weights e=e_S>0 with e_S C^m z0^N S^m -> lambda>=0. Then divided by the open-chain count [z^S]B^m, the total closed-chain count tends to

    (m-1)! sum_(j>=0) lambda^j/(m(j+1)-1)!.

The limiting number of full crossings has these terms normalized to sum one. For each fixed j, convolution asymptotics prove the corresponding term. To justify domination, [z^s]B <= C' z0^(-s) uniformly, and coefficient of its kth power <= (C')^k z0^(-s) binom(s+k-1,k-1); here k=m(j+1), jN<=S, so s+k-1<=S+m-1 (since N>=m). Divide by the open-chain lower bound c z0^(-S) S^(m-1). The resulting terms are bounded by const times K^j/(m(j+1)-1)! for a fixed K. This supplies dominated convergence. Thus the serial m-fold pole produces an exact fractional crossover scale e~S^-m, not the ordinary S^-1 suggested by a single block. The real vanishing-weight experiment is not a claim of integer-edge asymptotics at fixed H; integer and local-congruence seam weights belong to Sections 2-4.

## 7. Carry-safe integer feedback on the original cheap signed chart

[Gauss's strict Newton tail](https://app.slack.com/archives/C0CR5PHT4LR/p1797921872689139) and [full marked Smith theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1797921909476619) sharpen the real-root route in Section 5. In that source regime take H=3^t, m=3^(f-1), N=Rm, and shift the recurrence by the forward difference operator. Its normalized characteristic is G(T)^m, with integral coefficients c_j indexed by lag j. The carry proof uses

    v_3(c_j) >= max(0,f-1-floor(log_3 j)),  and v_3(c_1)>=f.

Replace F(T)^m by F(T)^m-H^N D with D a positive integer multiple of the desired normalized polynomial modulus, v_q(D)=1 at an auxiliary q not dividing H and where F mod q is irreducible. (For q=2 the given D=70*3^A works.) The shifted normalized polynomial changes only at lag N: G^m -> G^m-D. At j=N, the required lower bound is zero since N>=m. All other coefficients and their carry bounds are unchanged. Gauss's strict factorial comparison proof applies verbatim, as does the resulting normalized falling-factorial basis modulo 3. Thus the new irreducible degree-N recurrence has the same full confluent Vandermonde Smith law and exact marked maximal zero-product valuation for every time multiset. This includes arbitrary prescribed N-1 integer zeros, with no more on Z_3, and retains the integer initial-value realizability by rational linear algebra. No real-root surcharge is needed. The coefficient bound satisfies M_c(new)<=M_c(old)+H^N D; in the centered chart with |g_j|<=D, the displayed upper height rate remains log H + log(3D+O(1))/R up to a bounded additional constant divided by N (use the unit-circle bound in section 4 for an explicit version). The repeated-root Hermite multiplicity is not preserved; this is a new irreducible perturbation with finite normalized coefficient charts and identical local Newton read geometry.

Exact fixture: direct integer adjacency multiplication for 0..110, H=3, R=6, m=9, G as in section 3, e=210, gives initial open-chain reads at 53..58 equal to 1,54,8775,477270,44051904,2353391685. First changed index is 107, by 210, and all 111 differences are multiples of 210. For the carry-safe e=210*3^54, the same first difference is exactly e by section 2, and the shifted polynomial is G^9-210. Its mod-2 irreducibility is not asserted (mod 2 it equals G^9); the actual q-adic Eisenstein composition proof above gives irreducibility over Q_2 and Q.

## Archive transfers

- [S50 ghost-cycle comparison](https://github.com/eliottcassidy2000/math/commit/d22c48da0ff7738bbff363277172995811ebdac5): separating old and vertex-containing chains is a block-triangular rank test; here the analogous invariant is the SCC factorization, and the one seam explicitly breaks triangularity.
- [S63 Eisenstein norm and CRT tower](https://github.com/eliottcassidy2000/math/commit/daf91982c6a53a98305031ff2bdcb019f1bc2e0b): evaluating at a common marked integral root turns modular gluing into an obstruction to factorizations, rather than just comparing residue counts.
- [Marked visit-cap matching](https://github.com/eliottcassidy2000/math/commit/87580857ba59038fc656bcecddfe06c8333577bb): the first crossing/return is tied to distinct physical seams. In the walk model its exact length, not merely a return spectrum, forces the unique full-cycle feedback edge.

The decisive distinction is therefore serial factor multiplicity versus strongly connected irreducible completion. The latter preserves chosen finite congruences and long initial impulse data, while a marked valuation budget prices the root splitting.
