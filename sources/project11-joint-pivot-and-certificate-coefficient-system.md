# A joint coefficient matrix before choosing a basis for the pivot space

In the released [M41697:35–50](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41697.lean#L35-L50), let A_p be the actual framed support-test matrix on the capped slot basis for S. The original weight-≤δ multiplier space is a named monomial span B. For each monomial b in B use one vector u_b in the original capped source variables. The exact simultaneous equations are
```
A_p u_b=0 for each b,       Σ_b b u_b = L_p(h).
```
The second equation is expanded in the monomial basis containing both sides. This is equivalent to the source product-span membership: collect the coefficients of each named b in every term of a product-span representation. The chosen output of M58921 lives in the projection to h, and no basis of S need first be constructed or compared. The projection kernel records the retained multiplier relations, which a model that only stores h will miss.

The [sharp finite-field rank spectrum](https://github.com/eliottcassidy2000/math/blob/0599ce34160625859bb3be46154086be270f8eb9/research/project11-marked-rank-height-spectrum-and-joint-certificate-packets.md) applies directly to this joint packet, including unequal height caps on pivot versus certificate coefficients. This improves the local witness construction without turning the finite-p bound into a global one. In particular the comparison proposed by [the simultaneous CRT height test](https://github.com/eliottcassidy2000/math/blob/6f1f1da1cc0f7e8dc01a80ca7926b8e51452f605/research/project11-pivot-packet-simultaneous-crt-height-bound.md) would require a common integral lattice of these packets or a bounded quotient with a genuine lift. The powered-head monomial label and the Witt coefficient tests still depend on p.

The corrected cap δ≤κ is essential to the separate reconstruction step and is unchanged; one exact quotient reads the whole chosen pivot. Nothing here invokes the relative-scale issue for larger δ or interprets the actual source certificate coefficients as independent local germs.
