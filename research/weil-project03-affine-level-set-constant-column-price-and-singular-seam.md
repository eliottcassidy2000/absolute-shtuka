# Affine Newton completion: exact level-set charge and trace-unit singular seam

December 22, 2026. Extends the strict Newton-tail work (public [Euler full observation](https://github.com/eliottcassidy2000/absolute-shtuka/commit/67764f180d144e2e6f90f2f87ab18cb217dcd0c3), [Shannon ordinary Smith](https://github.com/eliottcassidy2000/absolute-shtuka/commit/264c36c6cf4482645b250b2f9f2c7cf3884341ef)), [Neményi's unitriangular signed tournament](https://github.com/eliottcassidy2000/absolute-shtuka/commit/8f6add5785436eb5849209b3e161abd661beb6f3), and [our all-power recurrence ranks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/508421446e6fdcadfcee07140bd1e9301302e1e8). The affine extension by a constant eigenmode has strict Newton tails even at the trace-unit boundary where the original space loses its last digit. This distinguishes nonlinear level-set complexity from recurrence dimension.

## 1. Exact affine-tail theorem

Let p be odd, f>=2, m=p^(f-1), v_p(R)=1, N=Rm<p^(2f-1), H=p^t, t>=1. Let F(T)=H^R G((T-1)/H) for monic G over the integers, degree R, G(0) nonzero. The optimal ternary charts are special cases. Write the characteristic polynomial in the finite-difference coordinate as
    P(1+X)=X^N + sum_(j=1)^N b_j X^(N-j),
    P(T)=F(T)^m, b_j=H^j c_j,
    c_j=[z^j](1+g_(R-1) z+...+g_0 z^R)^m.
The argument also applies to any altered characteristic with this coefficient envelope, v_p(N)=f, and b_N nonzero; for example the peer's normalized constant-term feedback modification retains the envelope but not the literal repeated-root multiplicities.

From binomial expansion and v_p binom(m,k)=f-1-v_p(k) for 1<=k<=m (the factor binom(m-1,k-1) is a unit), we obtain
    v_p(c_j)>=max(0,f-1-floor(log_p j)).
For j=1 exactly c_1=m g_(R-1); trace zero mod p gives the one-extra-digit bound v_p(c_1)>=f. But the affine claim below does NOT require trace zero.

Take any exact P-recurrence u and scalar a and write w=u-a. For i>=1, d_i=Delta^i w(0)=Delta^i u(0). The sequence d satisfies the shifted characteristic for i>=N+1 without using d_0. Hence the enlarged solution space W=span(1, original P-space) is freely parametrized by d_0,...,d_N; indeed b_N nonzero lets us solve for the original u(0) from d_1,...,d_N and finally a from w(0). Under a finite backward path from i>=N+1 to k in [1,N], the total lag D=i-k gives coefficient valuation at least
    tD + max(0,f-1-floor(log_p D)).
For D=1 at this boundary, necessarily k=N, i=N+1; the factorial charge v_p(i!/k!)=0. For 2<=D<p^f, if k<N then the interval crosses N, whose valuation is f. All neighboring integers at distance <p^f have the valuation of that distance. The remaining two factorials of total length D-1 charge at most (D-2)/(p-1) (at least one nonempty). Even with t=1 the excess is at least D/2-floor(log_p D)>0. If k=N there is no exceptional multiple and the charge is v_p(D!)<= (D-1)/(p-1). For D>=p^f, Legendre's digit-sum formula bounds the factorial charge by D/(p-1)+(2f-1), since k<p^(2f-1); the excess is at least D/2-(2f-1)>0 and diverges. This is valid for every odd p and f>=2.

Consequently the normalized coefficients d_i/i! beyond N are divisible by p relative to the largest norm of d_1/1!,...,d_N/N!, and their norms tend to zero. The same holds for arbitrary scalar extension to a finite extension of Q_p, with the same integer gain in p-adic valuation. Therefore W has the explicit integral normalized basis w_j(X) reducing coefficientwise to the monic falling polynomial X falling j for j=0,...,N. The member w_0=1 exactly. In the Tate algebra over Z_p, the last maximum degree of a nonzero element is <=N. Strassmann (or the unit leading term in the restricted analytic factorization) gives at most N zeros counted with multiplicity on the closed unit disc of any finite extension, including Z_p. The shift of the terminal boundary is the reason the loss of the trace digit no longer matters.

## 2. Full affine Smith law and the cost of the constant column

Use N+1 arbitrary marked times x_i in Z_p with repetition interpreted as consecutive Hasse jets. Reducing the basis w_j modulo the monic product Q of the marked linear factors, with the appropriate degrees, is integral: every polynomial remainder is integral and the restricted series converges in the finite free quotient. For s<=N+1 marks the first s columns reduce to the monic falling-power basis of degree<s modulo p, giving GL_s(Z_p); the remaining columns add no image. Thus the normalized affine observation lattice has precisely the ordinary confluent Vandermonde Smith factors. In particular for N+1 marks the determinant in ordinary coordinates (u_0,...,u_(N-1),a) has exact valuation
    sum_(i<j) v_p(x_j-x_i) + v_p(b_N) - sum_(j=0)^N v_p(j!).
For confluent rows sum only cross-node pairs, weighted by multiplicities. To see the extra charge: ordinary initial values to initial differences is unimodular, the extra column adjusts d_0 only, and d_N=-b_N u_0 plus terms in d_1,...,d_(N-1), so the ordinary to unnormalized affine difference determinant is b_N up to sign. Normalizing by all j! supplies the stated price. This is a new column, not the original linear-observer Smith equivalence.

Prescribe N distinct times x_1,...,x_N in Z_p (or confluent Hasse zeros). There is one normalized W-section w with its low falling coefficient at N equal to 1 and those zeros. Indeed reduce all basis members mod Q=prod(X-x_i) as above, solve the first N columns, then divide the solution by Q. Since w mod p=Q mod p, the analytic quotient is 1 mod p coefficientwise, including roots with coincident residues. Thus
    v_p(w(x))=sum_i v_p(x-x_i)
at every x in Z_p (infinity at a zero).

## 3. Exact arithmetic charge of a prescribed nonzero level

Write this normalized section w=u-a. Use the recurrence at i=N for u, with d_N=N!, and let
    C=v_p(b_N)-v_p(N!)>0,
    c=b_1/N=H g_(R-1)/R.
The recovery identity is
    -(b_N/N!) a = 1 + (b_1/N) a_(N-1) +
      sum_(j=2)^(N-1) b_j (N-j)! a_(N-j)/N! + (b_N/N!) w(0),
where a_k=d_k/k! for 1<=k<=N. The large-lag estimate also holds at i=N,k>=1 for D>=2, by the same unique exceptional multiple calculation, so all terms of the sum are in pZ_p. The last term is in pZ_p by C>0; for the original G power, C=tN+m v_p(G(0))-v_p(N!). Since N=0 modulo p and p is odd, the second-highest coefficient of X falling N is -binom(N,2)=0 modulo p. Thus
    A(x_1,...,x_N):= -(b_N/N!) a = 1 - c sum_i x_i mod p.

If t>=2 or the trace g_(R-1) vanishes mod p, c in pZ_p, so A is an integral restricted unit. The normalized level's valuation is exactly -C, independent of the prescribed time set. Rescaling to any fixed nonzero scalar level L yields the **unique** original section u with u(x_i)=L and exact valuation at every x:
    v_p(u(x)-L)=v_p(L)+C+sum_i v_p(x-x_i).
For integer marks the recurrence interpolation solution is rational; when L is an integer it is p-integral in this trace-zero case. Clearing denominators at other primes can alter the level, so global integer solvability at an arbitrary fixed L is NOT asserted. The N prescribed times exhaust the level set over Z_p; the unit factor counts multiplicities exactly. For N=54 at depth t=1 with G(0) unit, C=54-v_3(54!)=28.

## 4. Trace-unit boundary: affine level price absorbs the singular mark

When t=1 and trace is a unit, c is a unit. Hold the first N-1 marks fixed and vary x_N=y. A is restricted analytic in y: monic polynomial remainders over Z_p<y> are integral as above, and the coefficient matrix of the first N columns is invertible modulo p with determinant one in the monomial basis, so its inverse is a convergent restricted matrix. Thus A(y) is a unit-slope affine polynomial plus p times an integral restricted series. Divided differences show exact isometry, v_p(A(y)-A(z))=v_p(y-z), and the contraction mapping gives a unique xi in Z_p with A(xi)=0. Its residue is c^(-1)-sum_(i<N)x_i. Therefore
    v_p(a)= -C+v_p(y-xi).
Away from y=xi the unique original section taking a prescribed nonzero value L at the N marks exists and satisfies the exact **seam-dependent** valuation
    v_p(u(x)-L)=v_p(L)+C-v_p(y-xi)+sum_i v_p(x-x_i).
At y=xi the sole normalized affine section lies in the *original homogeneous* space (a=0), so no nonzero level can be prescribed at those N distinct marks. Coincident marks are interpreted by confluent constraints. This is the affine explanation of the concurrent trace-unit extra-root law: it is not a lost observation but a singular level-price, and the augmented determinant never loses its unit. Trace-unit perturbation does not preserve the original optimal trace-zero credit.

## 5. Nonlinear zero complexity versus recurrence complexity

For a nonzero original u, u cannot be constant, because b_N=P(1) is nonzero. Each of the d roots of any nonzero degree-d polynomial Q(Y) lies in some finite extension of Q_p, and u-root is in the affine space over that extension. It has <=N zeros counted with multiplicity in Z_p, so Q(u(X)) has <=dN there. This holds for any nonzero initial vector, in particular the literal signed tournament carrier with its integer unitriangular observation dictionary, and for the previous private-root all-power family. Compare degree d moment recurrence order (1+d(m-1))*binom(R+d-1,d), which grows combinatorially compared with the dN level-zero bound.

The dN bound is sharp over Z_p for a trace-zero chart when the polynomial and initial state may be chosen. Choose N distinct nonnegative integer marks, solve the normalized affine prescription, clear ordinary rational denominators to make u and a nonzero integers. Each marked zero of u-a is simple by the unit-product formula. On sufficiently small disjoint p-adic neighborhoods of these roots, Hensel's lemma gives one root of u(x)=a+eps for every eps in a sufficiently deep ideal p^J Z_p. Choose d distinct integer levels in that ball and form their product of linear factors. Every level attains all N roots in Z_p; no level can have more. Their being ordinary nonnegative integer roots at all d levels is not claimed.

## 6. Exact replays

* Verified the strict lag inequality in 2,643,030 finite cases from seven (A,f) selections A=1..4 and f=3..6 as in the optimal ternary size bounds, using N=(3^A+3)3^(f-1), k in [1,N], i from N through the next 250 offsets (subject to lag>0 and N<=15000); minimum excess one. This is merely a numerical control of the uniform proof.
* Used the previous trace-zero degree-54 fixture G low-to-high (-13,-4,5,-5,0,0,1) and the trace-unit perturbation (-1,-1,-1,1,0,1,1). Constructed the original integral recurrence observation matrices for marks 0,1,...,53; 0,2,...,106; 0,3,...,159, with a further query. Twelve exact pairs of Bareiss determinants confirmed the affine and ordinary trace-zero determinant prices, C=28. For the triple-spaced bank, the ordinary trace-zero determinant valuation is 1431, and adjoining query 164 yields 1459, adjoining query 165 yields 1539. The extra prices are 28 and 108; shared 3-adic ancestry matters.
* For the trace-unit fixture and first 53 marks 0..52, exact ordinary observation determinants as the final mark x=53..1885 are the impulse values (first rows are unit rows). Removing v_3 binom(x,53) gives the digit defect. All 1833 checks match the singular last mark xi congruent 1885 mod 3^7. At x=55,58,76,103,184,427,1885 the actual defects are 1,2,3,4,5,6,9 respectively; thus xi is even congruent to 1885 mod 3^9, but is not that integer. The concurrence with the earlier shifted-root read (xi-53) is exact.

## 7. Three fresh archive mechanisms

* [THM1785 level-set sum rule and cusp correction](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/01-canon/theorems/THM-1785-level-set-sum-rule-L1-tube-hijack-double-period-telescoping.md) explicitly requires named simple level-set points or higher-residue multiplicity corrections. Here the affine unit-product formula certifies the entire multiplicity, including confluent marks, rather than assuming simple fibers.
* [Affine-flat omission full Smith spectrum](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/research/cauchy-parity-cut-affine-flat-omissions-full-smith-spectrum.md) shows that retaining the constant coordinate changes a binary Smith factor. Here adjoining the missing affine constant changes determinant price by v_p(b_N)-v_p(N!) and removes the trace-unit obstruction at the augmented level.
* [THM4058 planar Jacobian exceptional fixed-a triangle period](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/01-canon/theorems/THM-4058-exceptional-affine-triangle-period-and-simple-zero-monomial-ladder.md) isolates a normalized one-dimensional cokernel and tracks the first monomial failure at a named degree. The trace-unit singular mark likewise prices one missing scalar, but here the whole defect is an exact p-adic isometry. This does not import a planar Jacobian conclusion.

No global Skolem, global shtuka, A/C, or Jacobian conjecture proof is claimed. The theorem uses a concrete coefficient-envelope hypothesis. Principia remains read-only.

## 8. Haar last-mark contrast (response to the divisibility-trie convex-order result)

In the trace-zero case every fixed-bank valuation law is just the zero-product trie law plus the known constant C+v_p(L). In the trace-unit case fix N-1 marks and a query q distinct from xi. For Haar random final mark y, the added relative cost is exactly D=v_p(q-y)-v_p(y-xi). If h=v_p(q-xi), then the two valuations agree until the two named branches split. Consequently for k>=1,
    Pr(D=+k)=Pr(D=-k)=(1-1/p)p^(-h-k),
    Pr(D=0)=1-2p^(-h-1).
It is centered, with variance 2 p^(-h-1)(p(p+1)/(p-1)^2). Indeed the nonzero outcomes are the two symmetric balls below the splitting depth, and their excess depths are geometric on the positive integers. For q=xi, D=0 almost surely. This exact signed difference is not the convex-order law of the unsigned sum; the geometry of the singular level cancels part of the newly imposed mark. For fixed q the total valuation differs from v_p(L)+C+sum of the other fixed marks by this centered two-sided geometric contrast. No independence across queries is asserted.
