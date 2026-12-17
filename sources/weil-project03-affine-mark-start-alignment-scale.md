# Affine tangent marks: the projective gate forgets the start scale

The [affine tangent gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8730d2425be368faf35b967ac98a540f7005bddf/sources/project03-affine-tangent-marks-projective-palette.md) tells whether the mark β=(uα+v)/B works on the primitive rational ray P/Q: it requires uP+vQ≡0 mod B. A [programmable projective palette](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b34118236e01d4687fc24f0fffe6f3cda2db25a1/sources/project03-programmable-two-sided-rational-denominator-spectra.md) decides many such yes/no questions at once. But neither records how close the starts of successful progressions can be.

## Exact start residue and a joint span

Work with a reduced P/Q, Q>0. For every mark that passes the gate there is a unique t mod B such that

    tP ≡ v,     tQ ≡ −u     (mod B).

Indeed choose integers A,C with AP+CQ=1. Then t=Av−Cu satisfies both congruences by the gate, and the same Bezout identity gives uniqueness. The start class on the ray is

    n ≡ (u+tQ)/B   (mod Q).

To check it, legality is nP≡(uP+vQ)/B mod Q. Multiplying by B gives (Bn−u)P≡vQ mod BQ. Reduction mod Q first shows Bn−u=tQ; then the equation reduces to tP≡v mod B, while integrality gives tQ≡−u mod B.

For finitely many marked starts n_i, take t_i in 0,…,B−1. The allowed normalized starting phases mod 1 are exactly

    t_i/B + u_i/(BQ)  (mod 1).

The least span between the first and last chosen n_i is therefore Q times one minus the largest circular gap between those phases. A lift of each point gives a real line interval; its image is either the whole circle or a containing arc. Lifting a shortest containing arc achieves the bound. Hence the leading span is Q times the shortest circular arc containing the discrete set {t_i/B}, with additive O(max_i |u_i|/B). This ignores no constraints on the common ray. If all the marks pass and c=Q²|α−P/Q|→0 on the favorable sign, pick a minimizing set of starts and translate them all by the same multiple of Q into [Q,3Q]. With step Q all these starts support length (√τ−o(1))/√c in the window nh(n)→τ: the accepted error at time m is (m−u_i/B)(α−P/Q) after removing the integer, and m≤(L+3)Q. This is a statement about starts on one marked ray, not arbitrary unrelated shifts or unrelated denominators.

## What the scale can change

Scaling the primitive residue (P,Q) by a unit w mod B leaves the individual gates unchanged, but multiplies all t_i by w^(−1). At modulus five, take the two marks 0 and α/5. Both pass precisely on the class [0:1]. Yet when Q≡1 mod 5 their minimum circular separation in start units is (Q−1)/5, whereas when Q≡2 mod 5 it is (2Q+1)/5 for Q>2. Indeed t≡−Q^(−1) is 4 or 2 respectively. These two cases can each recur with arbitrarily good convergents by the bounded-digit matrix steering and large-next-digit construction, steering the full primitive first column rather than merely its projective class. One may even prescribe the same projective limit [0:1] everywhere by steering the vector (0,w) at the growing moduli, with w a fixed profinite unit of the chosen mod-five residue.

Conversely, for a primitive mark (u,v) mod B, the corresponding t is a unit: otherwise both u and v vanish modulo some prime divisor of B. The single **oriented** start phase determines t and so recovers (P,Q)=(v/t,−u/t) mod B, including the unit scale that the projective palette discarded. An unsigned two-point separation need not recover orientation.

The exact unit quotient is a different marked lift from the atlas's [divisor-unit symmetry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md); both warn that testing a support condition can lose a unit. [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) suggests retaining coherent representatives, and [compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) separates a finite compatibility mark from the convergent compiler. None of this determines which scale occurs for the specific Lean rotation.
