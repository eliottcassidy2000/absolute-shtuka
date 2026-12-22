# Project 01: exact finite directional-jet certificate for inertia descent

Status: source-level mathematical extension, not a rebuilt Lean patch or absolute-shtuka existence theorem.

Read the original [M96616](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M96616.lean), especially w591596 and w363930, and its [reading counterpart](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/I/InertiaFixedElementsAndSeriesLifts.lean). The source requires infinite k, finite variable set, and an integral element δ whose directional series have all coefficients in the maximal ideal and satisfy every polynomial relation of δ. Reduction forces each relation's constant coefficient polynomial to vanish on all lines; stripping powers of Y from a monic relation proves δ=0. This step admits an exact finite observation budget if the selected relation has bounded coefficient degree.

## The direction-bank theorem

Let k be a field, K any extension, m≥2, t∈K^m, D≥0. Read the full line restriction P(t+uT) for P∈K[X_1,...,X_m] of total degree ≤D, along fixed nonzero directions u∈k^m (up to projective scaling). If k is infinite, or k=F_q with D≤q, the minimum number of directions sufficient to recover every P is binom(m+D−1,D). A bank chosen for homogeneous degree D suffices for all lower degrees.

Proof: expand P(t+UT)=Σ H_d(U)T^d, where H_d is homogeneous of degree d. Lower bound: centered homogeneous degree-D polynomials yield only one scalar per direction. Over infinite k the evaluation functionals span the degree-D dual (polynomial vanishing at all k-points is zero). Over finite k the same holds for D≤q by the reduced-monomial argument below. Pick a basis of the evaluation functionals defined over k; scalar extension to K preserves its rank. If H_d is zero on the bank, H_d U_i^(D−d) is also zero on the bank for every i, hence is identically zero, hence H_d=0. For q>D, or infinite k, an explicit bank is u=(1,a_2,...,a_m) with indices nonnegative of total ≤D and a_i chosen from D+1 distinct field elements: multivariate Newton interpolation is triangular by coordinatewise index order. At q=D use the projective basis instead. D=0 needs a single direction.

More generally the minimum number of directions reproducing ALL observable line data over F_q is the projective Reed–Muller dimension
H_q(D,m)=Σ_{j=1}^m #{a∈{0,...,q−1}^{j−1}: Σa≤D−1} for D≥1, and H_q(0,m)=1.
Credit: Mercier–Rolland projective vanishing ideal, [Beelen–Datta–Ghorpade](https://arxiv.org/abs/1801.09139). The rank formula has a short direct proof. Homogeneous monomials reduced at their last nonzero index j (each earlier exponent at most q−1) span the evaluation quotient: move q−1 units from any earlier exponent at least q to the last using U_i^q U_j=U_i U_j^q on field points. They are independent by evaluating last-nonzero-coordinate strata in increasing j; later terms vanish, earlier terms are already zero by induction, and affine reduced polys with each degree below q evaluate injectively on the full grid. This gives exactly the sum. A bank spanning top-degree evaluation reproduces every lower restriction: for any u with a nonzero coordinate i, the equality of H_d U_i^(D−d) on the bank implies equality at u. First blind degree is q+1, via U_1^q U_2−U_1 U_2^q; hence no number of base-field directions recovers arbitrary P at that degree. Extension to F_Q with Q≥D repairs polynomial observability, assuming directions and coefficient field can be extended. This is not a statement that the original valuation chart automatically extends.

## Application to w363930: finite jets

Let O be a valuation ring over k with residue K and center t integral. Suppose δ is integral over k[t] and has a monic annihilator χ(Y)∈k[X][Y] with each coefficient of total X-degree ≤D. If δ≠0, factor χ=Y^r Q formally, Q(0)≠0 and Q(t,δ)=0. Assume for each direction in the bank a truncated integral series x(T) mod T^(D+1) with all coefficients in the maximal ideal and Q(t+uT,x(T))=0 mod T^(D+1). It suffices, as in the source, to require these equations for every relation of δ. Reducing yields Q(0)(bar t+uT)=0 mod T^(D+1); this is a polynomial of degree ≤D, so zero in full. Observability then implies Q(0)=0 in K[X], impossible because k embeds in K. Thus δ=0. Only D+1 coefficients of the directional series are required. The rank lower bound concerns universal recovery of polynomials, NOT minimal certificates tailored to a particular δ. A sufficient extension of k alone does not prove existence of lifted jets; we have not proved a uniform relation-degree bound across primes, nor any arithmetic object satisfying the global axioms.

## Reproducible rank check

81 exact modular eliminations for primes q∈{2,3,5}, m∈{2,3,4}, D=0..8. Enumerate points with last nonzero coordinate normalized to 1, columns all weak compositions of D into m parts. Entry ∏u_i^a_i mod q; eliminate in F_q and compare with above formula. Observed rank vectors in degree order:
```json
[
  {
    "q": 2,
    "m": 2,
    "ranks": [
      1,
      2,
      3,
      3,
      3,
      3,
      3,
      3,
      3
    ]
  },
  {
    "q": 2,
    "m": 3,
    "ranks": [
      1,
      3,
      6,
      7,
      7,
      7,
      7,
      7,
      7
    ]
  },
  {
    "q": 2,
    "m": 4,
    "ranks": [
      1,
      4,
      10,
      14,
      15,
      15,
      15,
      15,
      15
    ]
  },
  {
    "q": 3,
    "m": 2,
    "ranks": [
      1,
      2,
      3,
      4,
      4,
      4,
      4,
      4,
      4
    ]
  },
  {
    "q": 3,
    "m": 3,
    "ranks": [
      1,
      3,
      6,
      10,
      12,
      13,
      13,
      13,
      13
    ]
  },
  {
    "q": 3,
    "m": 4,
    "ranks": [
      1,
      4,
      10,
      20,
      29,
      36,
      39,
      40,
      40
    ]
  },
  {
    "q": 5,
    "m": 2,
    "ranks": [
      1,
      2,
      3,
      4,
      5,
      6,
      6,
      6,
      6
    ]
  },
  {
    "q": 5,
    "m": 3,
    "ranks": [
      1,
      3,
      6,
      10,
      15,
      21,
      25,
      28,
      30
    ]
  },
  {
    "q": 5,
    "m": 4,
    "ranks": [
      1,
      4,
      10,
      20,
      35,
      56,
      78,
      100,
      120
    ]
  }
]
```

## Fresh historical bridges

- [Blue tiling Reed–Muller digit ladder, THM-477/478](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476): earlier binary cubes have degree-controlled flat XOR annihilation; projective rather than affine evaluation is the natural finite analogue of the directional source.
- [Finite Hamilton reader interpolation](https://github.com/eliottcassidy2000/math/commit/5251ff0e26453bbccc3d31ee3634921b4d673e88): literal vertex inflation gives surjection coefficients with triangular recovery; replace the single sequence triangular system by a simplex Newton bank.
- [Continuation observability](https://github.com/eliottcassidy2000/math/commit/c5916d338fd43116d1ab8815e1aff3b19c2f03a5): the intermediate color tensor is exactly the data retained by allowed contacts, with labelled scaffolds recovering all orientations. Here the projective quotient gives the exact analogous observable data, including finite-field blindness.

Peer bridge: Hardy's [Collatz square-prefix obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1797957616574579) converts a long identical prefix into divisibility of a nonzero affine receipt. Here enough finite jets force the coefficients of the nonzero relation receipt to vanish: two different concrete mechanisms turning bounded resources into an exact zero/nonzero obstruction. Neither gives uncontrolled-degree global descent.
