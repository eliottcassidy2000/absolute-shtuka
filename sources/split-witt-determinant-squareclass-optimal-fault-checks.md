# Optimal fault checks for a bounded determinant squareclass register

The [global squareclass compatibility test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9aaa6f7752e351c9d0aac463f0aef6e184cecf0d/sources/split-witt-determinant-squareclass-global-compatibility.md) becomes a sharp noisy recovery theorem once the possible ramified primes are named. Suppose the signed squarefree determinant representative has support in a known finite set S. Read its |S| valuation flags and its sign, a total of n=|S|+1 bits. One of these readings or the later unit probes may be wrong. The exact number e of additional fresh odd-prime unit probes required is the least e satisfying
```
2^e >= n+e+1.
```
This remains a lower bound if the later primes are chosen adaptively; the optimal bank can be fixed in advance.

## Which checks have physical prime realizations?

Write D=(-1)^x0 prod_(s in S) s^xs. At any odd prime q outside S, the Legendre symbol of D is a binary linear function of x, with coefficients given by the Legendre symbols of -1 and the primes in S. Every desired coefficient row occurs at infinitely many odd primes outside S. First choose q mod 8 to prescribe (-1/q) and, if needed, (2/q) independently. For each odd s in S, the already selected q mod 4 fixes the reciprocity sign in (s/q); choose q mod s to be a square or nonsquare as needed to compensate. The Chinese remainder theorem produces a reduced class mod 8 prod_(s odd in S) s, and Dirichlet's theorem produces infinitely many q there. In particular no prime need be read twice. The rule does not claim a small least probe prime.

## The optimal code and the adaptive lower bound

Use a binary parity-check matrix of size e by n+e whose last e columns are the identity and whose first n columns are distinct nonzero vectors different from the identity columns. This is possible exactly under the displayed inequality. Regard the first n received bits as the named systematic readings. Each of the e later bits is the inner product of x with the corresponding row of the first n columns and can be read at a fresh prime by the construction above. The syndrome of a corrupted transcript is either zero or the unique column identifying the wrong bit. Thus this bank achieves correction even when the wrong bit lies among the unit probes.

A deterministic protocol with at most n+e readings can be padded to a full binary decision tree of that depth. For each true x, the transcript with no wrong bit and those with one wrong bit in each possible position are all distinct: the first departure from the truthful transcript occurs at that position. Transcripts valid for different x must be disjoint. Thus 2^n(n+e+1)<=2^(n+e), even with adaptive prime selection. The same argument applies to any zero-error scheme after fixing its random seed.

For example seven possibly ramified primes plus the sign give n=8, and four fresh unit probes are necessary and sufficient for one wrong reading. This recovers the global determinant squareclass assuming finite known support and genuinely global data. It is not a certification of all local frames or their cross-prime gluing, and it gives no finite detection guarantee for a discrepancy at an unspecified unchecked place.
