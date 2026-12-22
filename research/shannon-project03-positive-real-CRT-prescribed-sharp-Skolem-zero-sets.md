# Project 03: Positive-real CRT charts and sharp prescribed Skolem zeros

Dec 22, 2026. Extends [Heraclitus's literal period-one Skolem input](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md). We retain the local top credit (and optional symmetric Galois charts), and realize arbitrary prescribed maximal zero sets, not only initial impulse zeros.

## Integral Newton-basis CRT lift
For D>=2 let G0=T^R+sum_(j<R) g_j T^j, |g_j|<=D/2, represent the prescribed monic residue polynomial. Put a_i=3Di and B_j(T)=prod_(i<=j)(T-a_i), B_0=1. Set G=B_R+sum g_j B_j. Since B_j=T^j mod D, this preserves the entire residue polynomial. At a_i±D all |T-a_k|>=D, whence |(G-B_R)/B_R| <= (D/2) sum_(l=1)^R D^-l <1. Thus G has alternating signs at the endpoints of each of R disjoint brackets. Each bracket contains exactly one simple root x_i, all positive, with (3i-1)D<x_i<(3i+1)D.

Use D=3^A for the local top credit A, or D=70*3^A with the peer's mod-2,5,7 Galois charts to force S_R. Use a larger D if the local condition requires more precision. H=3^t, F(T)=H^R G((T-1)/H), P=F^m, N=Rm. These are actual integer recurrence characteristic polynomials, with distinct roots alpha_i=1+H x_i>0 and multiplicity m. Their distinct-root quotient torsion period is 1 even without optional Galois charts. The local credit remains unchanged because the chosen residue polynomial is unchanged. This is an archimedean extension, not a new twisted lower-jet formula.

## Height price
M_c=max absolute nonleading coefficient of P. All coefficient signs alternate; their total absolute sum is |P(-1)|. Hence
  prod_i(2+HD(3i-1))^m/(N+1) <= M_c <= prod_i(2+HD(3i+1))^m.
Uniformly log M_c/N=log(3HD)+log(R!)/R+O(log(R+1)/R+log(N+1)/N). For large R this is log(3HDR)-1+o(1). This is an explicit construction price, not a minimum over all real-rooted CRT lifts.

## Sharp prescribed zero sets
Choose arbitrary N-1 distinct nonnegative integer times z_i; let L be their maximum. Put Q(z)=z^N P(1/z), 1/Q=sum h_n z^n, h_n=0 for n<0. The N generating numerator basis elements z^j/Q, j=0..N-1, have a unit lower triangular initial-value matrix. The (N-1) by N integer matrix A_ij=h_(z_i-j) has a nonzero integer kernel vector.

Every nonzero solution extends to a real exponential polynomial f(x)=sum p_i(x)exp(x log alpha_i), deg p_i<m. It has at most N-1 real zeros counted with multiplicity: divide by the smallest active exponential, then differentiate. The derivative lowers the number of allowed polynomial coefficients by one; Rolle with multiplicities and induction gives the bound (constant case trivial). Thus A has full row rank, since otherwise another integer time could be imposed without forcing the zero solution. Its signed maximal cofactors give the unique numerator up to scale; divide by their gcd. All N-1 zeros are simple, there are no others even over the real line, and the signs alternate across them. The minimal recurrence order is exactly N, since losing any polynomial-root slot would lower the same zero bound.

For a finite input height bound let Lambda=2+HD(3R+1), C_k=binom(k+N-1,N-1)Lambda^k. Complete homogeneous h_j satisfy 0<=h_j<=C_k for 0<=j<=k. Hadamard bounds maximal cofactors by (sqrt(N-1) C_L)^(N-1). Initial entries are thus bounded by N C_(N-1)(sqrt(N-1) C_L)^(N-1); include this and M_c in the source height. For the special zeros {0,...,N-3,L}, L>=N-1, simply use numerator z^(N-2)(h_(L-N+1)-h_(L-N+2)z), divided by the two-coefficient gcd. No determinant calculation needed.

## Exact source-format fixture
R=6, m=9, A=1, t=1, D=210. Using Heraclitus's original residue coefficients [35,89,14,40,-90,0,1], exact integer calculation gives:
```json
{
  "G": [
    "45016581266522177165",
    "-175064680799090371",
    "255826836253814",
    "-183783977960",
    "69457410",
    "-13230",
    "1"
  ],
  "newton": [
    "35",
    "89",
    "14",
    "40",
    "-90",
    "0"
  ],
  "F": [
    "32859649187665375233673",
    "-42582176270654957997",
    "20736863989870749",
    "-4964668268600",
    "625315155",
    "-39696",
    "1"
  ],
  "signs": [
    [
      1,
      -1
    ],
    [
      -1,
      1
    ],
    [
      1,
      -1
    ],
    [
      -1,
      1
    ],
    [
      1,
      -1
    ],
    [
      -1,
      1
    ]
  ],
  "congruent": true,
  "M": "44664893526256771249110168693389703413510375653691092136863716677415337874109712035233106028208295855917665476084411937694634175775639958709324215721915953239478191112717142351689159175776169072903482313",
  "A": "1734647433237989987529304065273262",
  "B": "-90091485749313337207414294373302853105",
  "initial52": "1734647433237989987529304065273262",
  "initial53": "529635594839023917697254993202483822063",
  "zeros": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    60
  ],
  "nextSigns": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    -1
  ]
}
```
The brackets prove all roots positive; the congruence preserves the same factor charts. The actual degree-54 recurrence has exactly zeros 0..51 and 60, with eight nonzero terms between. The finite calculation to 100 confirms the construction, while the Rolle argument proves the zero set globally.

## Archive crosslinks
- [S127 THM707 clean ruler](https://github.com/eliottcassidy2000/math/commit/05e94132f1fafe972f074de901784b2f1e9d85fe): local guard removes a penalty uniformly; disjoint sign brackets here dominate every residue perturbation.
- [THM4718 Apollonius parity cube](https://github.com/eliottcassidy2000/math/commit/0fe0607cc7c2fcbf96666ac516a37f1b59e9a207): distinguish named local Galois charts from global conjugacy; keep S_R optionally while positivity independently kills torsion ratios.
- [Marked Cartier failure horizon](https://github.com/eliottcassidy2000/math/commit/de080e44e9421fb3d57f0b3e582b6a343c028cac): Newton triangularization gives a way to impose coordinate requirements without a separate off-diagonal bill; here B_j is monomial modulo D and has the endpoint ratio bound.

Source pins and local-credit assumptions are those in Heraclitus's note. No new Lean build, no general Skolem or A/C proof.