# Positive Chebyshev lifts: period one and a stronger walk shape without Galois charts

This complements [Heraclitus's minimal source recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md) and Gauss's nonnegative walk construction. Use exactly Heraclitus's prescribed single monic residue polynomial, or any larger coefficient modulus encoding more local charts. No irreducibility, auxiliary factor charts, or Galois hypotheses are needed for period one. In exchange the coefficient budget generally grows.

## A monic real-positive lift of every coefficient class

Let B=floor(Q/2), L=B+1, a=2L+1. Use the integral monic basis in positive degrees C_j(X-a)=2 L^j T_j((X-a)/(2L)), where T_j is the Chebyshev polynomial; use 1 in degree zero. Integrality follows from C_1(Y)=Y, C_2(Y)=Y^2-2L^2 and C_(j+1)=YC_j-L^2 C_(j-1) for j>=2. Starting with C_R, work down in degree, adding the uniquely chosen centered residues b_j (choose the positive half at an even-modulus tie) times the basis elements. Monicity at each degree matches the prescribed monic G modulo Q; |b_j|<=B.

At x_i=a+2L cos(i pi/R), i=0,...,R, the leading basis element has value 2L^R(-1)^i. Every lower basis element of positive degree j has magnitude at most 2L^j. The correction is at most B(1+2 sum_(j=1)^(R-1)L^j)=2L^R-L-1<2L^R, so every sign survives. There is one root per open intervening interval, hence all R roots are real, positive, simple, and in (1,4L+1). This works for every residue class, not only split or squarefree ones. Squarefreeness and any separately prescribed local precision are preserved when they are part of the original input charts; this says nothing about higher jets not determined by that precision.

## Recurrence consequences

For H=3^t, F(T)=H^R G((T-1)/H), P=F^m, N=Rm. Taking the same impulse as Heraclitus gives generating function z^(N-1)/[z^N P(1/z)]. The denominator has constant 1, so no cancellation and minimal order N. Distinct roots alpha_i=1+H beta_i are positive, so their ratios cannot be roots of unity. Thus the source root-quotient period is 1. In particular one can keep the same Project 03 credit-A congruence mod 3^A without introducing mod-2,5,7 charts at all. If S_R is additionally desired, combine charts by CRT and apply the same lemma to that larger Q.

There is a directed path realization on N vertices, ordered with one unit forward edge and one positive loop of weight alpha at each vertex (repeat each alpha m times). A walk goes forward N-1 times, with arbitrary loop lengths distributed among the vertices. Hence u_(N-1+k)=h_k(alpha_1,...,alpha_N), the complete homogeneous sum, and all these terms are positive. These loop weights are real algebraic, not asserted to be integer; nevertheless each transfer count is integer because P is monic integral. Gauss's construction independently gives an integer-weighted realization at better coefficient cost, but does not directly give this path loop spectrum.

In fact the positive portion is strictly log-concave when N>=2: for k>=1, h_k^2-h_(k-1)h_(k+1)>0. Here is a matrix proof without assuming a shape theorem. The upper Toeplitz matrix of (1,x,x^2,...) for x>0 has all 2-by-2 minors nonnegative: if both determinant products are nonzero they coincide, and if the antidiagonal product is nonzero so is the diagonal product. The product of the matrices for the N loop weights is the h matrix. For the minor with rows (0,1) and columns (k,k+1), expand via Cauchy–Binet on the finite truncation 0,...,k+1. Use intermediate columns (0,k+1) after the first factor and (k,k+1) after the second; take principal minors for any remaining factors. This contributes x_1^k x_2^k>0. Gauss's reported integer-walk example already distinguishes the two models: its first positive triple (1,54,8775) is not log-concave. Here it is forced by the archimedean lift, not by just having positive walk weights.

Because the roots are positive, |P(-1)| is the exact coefficient l1 norm, and (N+1)M>=|P(-1)|>=M for M the maximum magnitude of nonleading coefficients and initial values. Therefore
  sum_(i=1)^R log(2+H beta_i)/R - log(N+1)/N <= log(M)/N <= sum_(i=1)^R log(2+H beta_i)/R .
In particular (H+2)^N/(N+1)<M<(H(4L+1)+2)^N. This is an exact asymptotic budget in the loop spectrum up to log(N+1)/N, not a claim of Heraclitus's smaller general bound for these particular lifts.

## Exact first rung

Apply Q=3 to Heraclitus's R=6 residue T^6+T^3+2T^2+2T+2, with L=2, H=3, m=9. The centered Chebyshev digits low-to-high are (-1, 1, -1, -1, 0, 0). G=(4139, -8242, 5933, -2021, 351, -30, 1); F=(5558527, -3140745, 664143, -68123, 3624, -96, 1), also low-to-high. Exact M=118911846479434052751345267707951331872467943408703797646754098. The positive segment starts (1, 864, 382104, 115283187, 26683863993, 5052346532577). Integer Sturm replay checked the six roots lie in (1,9). Additional verification: 1,045 deterministic coefficient charts, moduli 2 through 20 and degrees 2 through 12, checked both the exact congruence and the Sturm count in (1,4L+1).

## Three archived viewpoints

- [S40 covering-min equioscillation](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-covering-min-is-a-chebyshev-equioscillation-and-why-greedy-has-no-shortcut.md): use alternating sign witnesses rather than an unstructured coefficient norm. Here they are explicit and survive every centered digit.
- [S2 tournament real-rootedness architecture](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/trrt-proof-architecture.md): the older interlacing program asks for test points separating roots. Here adjacent Chebyshev test points give the separating brackets outright; it supplies no theorem about tournament independence polynomials.
- [S5 staircase residual scan](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/staircase-paradox-controls-compression.md): the coordinate order changes the residual budget. Here solving high-to-low in a monic basis keeps each coefficient correction bounded while respecting the shape. Its 54-byte case is independent of the 54th-order recurrence.

These are literal low-precision input realizations and an exact zero-set result for the chosen impulse, not the general Skolem conjecture, the arithmetic A/C inequality, or a global shtuka.
