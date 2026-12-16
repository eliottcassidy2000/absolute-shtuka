# A common exponent imposes an exact dyadic ramification gate

This combines the [four-coordinate common-exponent premise](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cf09d4e3e664cf47c9ee606dae8684203b95d97/sources/heraclitus-octavic-common-exponent-return-address-radical-20261216.md) with the [reciprocal quotient's four Newton valuations](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md). It is a local restriction in the generic descended octavic chart, not an assertion about all branches of the four-term theorem or a new Lean build.

In the generic chart X,Y,W are in the source field F, with W=2X/(X+1)²=(Y+1)²/Y and beta=W+2/W. At a finite prime outside the coefficient support S, all pairwise differences of the four coordinate valuations are multiples of the same exponent N. This is the all-coordinate consequence of the call at [original M02276:294–305](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L294-L305) with [the local lemma M06116:13–23](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23).

## Retain the register at primes over 2

At a dyadic prime outside S use the additive valuation with a local uniformizer of value one. Write e=v(2)>0, b=v(beta), and permit b=+infinity at beta=0. Common rescaling and sign changes leave every valuation difference unchanged. The four normalized valuations (subtracting their minimum) are therefore:

| Case | Four normalized values | Necessary conditions |
|---|---|---|
| b<0 | 0,0,e,e−4b | N divides e and 4b; b≡e mod 2 |
| 0≤b<e/2 | 0,0,e−2b,e−2b | N divides e−2b; b and e are even |
| b≥e/2 | 0,0,0,0 | 4 divides e |

The divisibility by N is read off directly. For the extra parity conditions, we may exchange W and 2/W, simultaneously exchanging X and Y, since their displayed two chart formulas are interchanged. In the first two cases choose v(W)=b. The third case always has v(W)=e/2 by the Newton polygon of W²−beta W+2=0.

- If b<0, then v(X)=0 since X+1/X=2/W−2 is integral. Thus b=e−2v(X+1), proving the first parity.
- For 0≤b≤e, both X and Y are units. Indeed both reciprocal-word sums 2/W−2 and W−2 are integral, which would be impossible for a nonunit reciprocal root. Hence b=2v(Y+1) is even, and so is e−b=2v(X+1).
- At b≥e/2, use the preceding identity with v(W)=e/2, giving 4|e.

These conditions are necessary for membership in the generic chart, not a sufficiency test for a number field or a power equation.

## Consequences

1. **Low ramification:** if e<N, the first two rows are impossible. Then e is divisible by four; v(W)=e/2 and the original four projective valuations are equal. For example, an unsupported unramified or merely quadratic-ramified dyadic prime excludes this generic common-exponent chart.
2. **Odd ramification:** for arbitrary e, an odd e outside S forces b<0 and N|e (hence N is odd too). Thus an odd ramification index not divisible by N is excluded even when e≥N.
3. **Global degree filter:** if no dyadic prime is in S and N>[F:Q], then every dyadic ramification index is divisible by four, so 4 divides [F:Q] by the degree formula. If [F:Q]<4 in this situation, there is no generic octavic chart. This is not an exclusion of degenerate charts.

## Independent quotient polynomial for the height premise

The two W-addresses 4 and 1/2 project to the single beta-address 9/2. The other natural marked pair is the branch locus of W↦W+2/W:
```
    beta−9/2 = (W−4)(2W−1)/(2W),
    beta²−8  = (W−2/W)².
```
Thus the separable cubic (2 beta−9)(beta²−8)=2 beta³−9 beta²−16 beta+72 gives a different radical substitution in the [original degree-three height premise, M03121:19–26](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M03121.lean#L19-L26). Away from S and 2, poles of beta have order at least M_N=2N/gcd(N,8), zeros of the linear factor have even order by the two square charts, and zeros of beta²−8 are even by the identity above. The latter two assertions remain true at the only odd collision prime, 7 (the resultant is 49). If a factor vanishes exactly, beta lies in the fixed set {9/2, ±2sqrt(2)} and the companion bounds its height directly, without applying the radical premise to a zero. For the other beta, the resulting radical is bounded by
```
    (3/2+1/M_N) h_1(beta) + W(S)
       + d(log 2 + (1/2)log 99),
```
where log 99 comes from the archimedean homogeneous coefficient sums 11 and 9, and the dyadic primes cost at most d log 2. Subtracting this slope from 17/9 costs at most 36/5 for M_N≥4. This direct quotient route is not a numerical improvement over the existing 36/7 coefficient on W(S); it uses the larger coefficient box 72 as well. Its point is the different branch data and the exact dyadic filter, not a claim about a better final Ackermann bound.
