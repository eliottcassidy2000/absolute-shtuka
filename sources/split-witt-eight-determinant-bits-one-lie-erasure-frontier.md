# One lie in eight determinant flags: exact budgets through five erasures

Use the same native bits and independently realizable parity replies as in the [two-lie analysis](https://github.com/eliottcassidy2000/math/blob/fc1397a3d0058a35323e76e4df240c6644da26f1/research/split-witt-determinant-two-lies-flagged-erasures.md). With one erroneous report and e flagged erasures anywhere, the optimal *extra* query budgets are:

| e | Adaptive | Fixed linear |
|---:|---:|---:|
| 0 | 4 | 4 |
| 1 | 5 | 5 |
| 2 | 6 | 8 |
| 3 | 7 | 9 |
| 4 | 8 | 11 |
| 5 | 9 | 12 |

The adaptive formula 4+e holds for every e, not just the table. In particular two erasures increase the fixed budget by three from the preceding row, whereas feedback still pays one.

For the clean-erasure baseline e=0, fix a native transcript. One candidate agrees at all eight native bits and still permits one lie in the q auxiliary replies. It has q+1 distinct length-q transcripts (pad the decision tree to depth q). The eight candidates differing at one native bit each permit one further transcript, with no remaining lies. They must be disjoint, so 2^q>=q+9, which fails for q=3. Four checks suffice using a systematic shortening of a binary Hamming code. Explicitly, for a four-row parity-check matrix use the eight distinct nonzero non-unit columns 3,5,6,7,9,10,11,12 on the native bits and the four unit columns on the additional bits. No dependence of one or two columns is possible. Every required parity can be supplied by a fresh physical prime. For arbitrary e the flagged-erasure replay and erase-first lower bound of the two-lie analysis give 4+e exactly.

The fixed linear requirements are minimum distance 3+e in a binary systematic code of dimension eight. The Hamming ball bound gives length at least twelve for distance three, and length thirteen at distance four follows by parity extension (puncturing shows it cannot be shorter). For e>=2 the required distances 5,6,7,8 coincide with the first four distances already settled in the two-lie analysis; those exact minimum lengths are 16,17,19,20. The same explicit systematic parity masks, shortened quadratic-residue code, and puncturing obstructions apply verbatim. This is a report count, not a bound on the primes needed to realize each parity.

If the erased physical native flag was a valuation, its singleton parity can be asked at a different prime. The protocol does not re-read that physical flag or claim to recover the full projective matrix.
