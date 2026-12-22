# Project 03: signed CRT Skolem interpolation, all marked Pascal determinants and exact factorial precision

Dec 22, 2026. Combines [Neményi's all-index relative Pascal valuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/921602d3e75b0f98295dea33be8d40b2d02ae16d/research/nemenyi-project03-signed-impulse-exact-pascal-valuation.md) with [our positive-root sharp zero-set construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d593263d55f917ba8b189dba4262a2543689e962/research/shannon-project03-positive-real-CRT-prescribed-sharp-Skolem-zero-sets.md). We can remove the real-root surcharge for a large class of marked zero patterns; the entire matrix determinant has an exact ternary valuation, even across the initial zero boundary.

## Theorem

Use Neményi's N=Rm, R=3^A+3, m=3^(f-1), F(T)=H^R G((T-1)/H), H=3^t, and let h_n=[z^n](z^N F(1/z)^m)^(-1), h_n=0 for n<0. Write v=v_3, and G descending coefficients g_1,...,g_R. Put delta=min(t+v(g_1)-1,2t-1).

For 0<=k<N let
    D_r=prod_(i=1)^r(N-i),   s_k=v(D_k),
    E_k=sum_(i=1)^k(k+1-i)v(N-i),
    W_k(x)=prod_(i=k+1)^(N-1)(x+i)/(N-1)!.

If delta>s_k, then for ANY distinct integer x_0,...,x_k>=-k,
    v(det(h_(x_i+l))_(0<=i,l<=k))
       = sum_i v(W_k(x_i))+E_k+sum_(i<j)v(x_j-x_i).
All these determinants are nonzero, regardless of the coefficient signs or real root configuration. Empty products have value one.

In the original trace-zero optimal charts v(g_1)>=1. For k<R, k<3^f and v(D_k)=v(k!), so t>=1+v_3(k!) suffices. In particular k=1 and k=2 pay *no* extra depth at t=1. This is a factorial staircase, not the quadratic determinant-exponent requirement E_k+1.

## Proof
Neményi's estimate, BEFORE including falling-factorial numerators, states that
    h_j/B_j = U(j)=1+sum_(i=1)^j d_i (j falling i),
    B_j=binom(N+j-1,j), d_i=H^i [z^i](1+g_1 z+...)^(-m)/(N rising i),
    v(d_i)>=delta.
For any finite marked bank choose the polynomial U containing all terms up to max(0,max_i x_i+k). It agrees at every nonnegative argument used here and is 1 coefficientwise modulo 3^delta. Define
    P_l(x)=(N+x rising l)(x+l+1 rising k-l).
The polynomial identity W_k(x) P_l(x)=binom(N+x+l-1, N-1) holds for all x (binomial as polynomial). For x>=-k and x+l<0, both the physical h and P_l are zero; W_k(x) is always nonzero. Hence h_(x+l)=W_k(x) P_l(x) U(x+l) on the whole marked domain, including negative indices.

Now the key is a UNIMODULAR column change BEFORE looking at the determinant. The forward differences in l obey
    Delta_l^r P_l(x)=(N-1 falling r)(N+x rising l)(x+l+r+1 rising k-l-r).
Induct by subtracting the adjacent product forms: their common factors leave N-r-1. In particular Delta_l^r P_l at l=0 equals D_r times the monic polynomial (x+r+1 rising k-r). Apply the same integral Pascal column operations to P_l(x) U(x+l); each transformed column equals that baseline plus a polynomial in 3^delta Z_3[x]. Divide column r by D_r. Since delta>s_k>=v(D_r), each resulting polynomial is congruent mod 3 to the corresponding monic degree k-r baseline. This also proves that the original baseline coefficient matrix has integral Smith factors D_0,...,D_k up to signs.

The determinant of evaluations of any polynomials in Z_3[x] at named variables x_0,...,x_k is divisible as a polynomial by the Vandermonde product V=prod_(i<j)(x_j-x_i). Indeed it vanishes on every equality hyperplane; monic linear divisors and the domain property give their product. Reduce the quotient mod 3: the above monic degree-reversed basis has quotient +/-1 exactly. Therefore the quotient is a unit at EVERY marked integral tuple, even when they coincide to arbitrarily high precision. Multiplying back the row factors and D_r gives the stated valuation. No independence assumption, no finite extrapolation, no need for real root positivity.

## Source zero sets with cheap real height

Choose k distinct nonnegative integers a_1,...,a_k. Let u have generating numerator z^(N-k-1) times a polynomial of degree <=k whose coefficient vector in REVERSE order is the signed maximal-cofactor vector of the k by (k+1) bank h_(a_i+l). The theorem guarantees that this bank has rank k and that every additional row x>=-k, x not among the a_i, gives a nonzero determinant. Thus the zeros of the recurrence on nonnegative integers are EXACTLY:
    0,...,N-k-2, and N-1+a_1,...,N-1+a_k.
There are N-1 distinct zeros; the initial k+1 slots after the forced prefix are nonzero unless selected. Divide the numerator by its gcd for a primitive receipt. Its exact 3-valuation at each other time follows by subtracting the valuation of this gcd from the determinant formula. If G is irreducible and k<R, the numerator degree after removing the monomial is <R, so no root of F can cancel Q and the minimal order is N. Optional mod-2 irreducibility is enough; Erdos's integral-anchor lemma establishes period one for all shifted integral roots H>=3 without needing S_R.

At k=1 this gives the simple closed law before primitive normalization for a pinned late zero a:
    v(h_a h_(x+1)-h_(a+1) h_x)
      = v(B_a)+v(B_x)+v(a-x)-v(a+1)-v(x+1), x>=0, x!=a.
The k=2 result is genuinely three-point, not recoverable by running independent one-point unit tests.

## Finite verification
For the original signed degree-54 fixture G coefficients [35,89,14,40,-90,0,1], exact integer replay checked 150 determinants across k=1..5, including x=-k and distinct irregular positive times, at depths t=1+E_k (a deliberately generous verification depth). Example k=1,t=1,x=(-1,7) yields v=3; k=2,t=1,x=(-2,6,16) yields v=5; k=3,t=2,x=(-3,5,15,27) yields v=5. The uniform proof is stronger: e.g. k=4,5 only need t=2, not 3,4. Both source coefficient and initial-value heights remain separate; the numerator can grow with chosen zero times. This proves controlled signed families, not arbitrary Skolem decidability or A/C.

## New archive mechanisms
- [S173 factorial hierarchy/OCF truncation](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd): falling-factorial truncation preserves the named finite order; here every normalized impulse is a finite falling-factorial polynomial on the queried bank.
- [Rule 90 Pascal population Smith staircase](https://github.com/eliottcassidy2000/math/commit/76c817d17036beee5c064c1c1226713dc863d0e6): Smith layers rather than determinant sum price the true repair; the exact D_r chain reduces the required precision from E_k+1 to v(D_k)+1.
- [Dedekind GRH score-board divided differences](https://github.com/eliottcassidy2000/math/commit/34507b5ab5c4fe3db40aad945b89a0c12566bdb4): the determinant quotient by the entire Vandermonde is the right comparison, retaining named coincidences rather than reading the pairwise signs alone.

The remaining challenge is to remove the prefix restriction for completely arbitrary zero times without paying the positive-real lift, or derive a comparable sharp valuation law for arbitrary column subsets (generalized Schur rather than straight Pascal).