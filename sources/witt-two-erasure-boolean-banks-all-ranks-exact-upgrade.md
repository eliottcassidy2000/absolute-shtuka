# Two-erasure Boolean banks in every rank: exact integral size and upgrade penalty

The [rank-four integral Griesmer bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b35f7fb83c9d1d8a67b0b44868e458de830f454/sources/hardy-witt-boolean-rank-four-integral-griesmer-and-upgrade-obstruction.md) shows an optimal one-erasure bank can fail to extend to an optimal two-erasure bank. At two erasures the all-rank answer has a simpler form than Griesmer, with an exact criterion for when that upgrade costs an extra name. This concerns fresh recombination in a stipulated integral frame; it does not extract one from Lean.

Let r≥1 and allow the nonzero Boolean columns in Z^r, with repeats counting as separate names. A bank must still span Z^r after any two named deletions. Then:

| Requirement | Exact number of columns |
|---|---:|
| No preexisting bank | r+m, with m the least integer satisfying 2^m−m−1≥r |
| Preserve the canonical optimal one-erasure bank [I_r,1] | r+1+ceil(log2(r+1)) |

The upgrade lower bound applies even to any optimal binary one-erasure bank. Its integral upper construction is for the canonical Boolean bank (or its unimodular transport when those transported columns are permitted).

## A parity-check lower bound, an integer upper bound

Over F_2, let the final r×(r+m) generator have rank r. Robustness means its row code has distance at least three: any nonzero row word must be supported on at least three names. A parity check then has r+m distinct nonzero columns in F_2^m, since a zero column or a repeated pair would produce a codeword of weight one or two. Hence r+m≤2^m−1. At r=5 this forces nine names, whereas the binary Griesmer bound alone gives eight.

For the integral construction write [I_r,A]. Pick the rows of A to be any r different m-bit signatures of weight at least two. If an erased pair contains two auxiliary columns, the identity survives. If it contains one identity column and one auxiliary, the missing identity coordinate still has a one in a surviving auxiliary. If two identity columns disappear, their two rows in A are distinct and nonzero over F_2, so they have an odd 2×2 minor. A 2×2 Boolean determinant is 0 or ±1, so the minor is actually unimodular. Combine it with the other identity columns to get an r×r determinant ±1. This proves the sharp size simultaneously at **every** prime, without a determinant-size bound in rank r.

## Exact price of preserving the one-erasure bank

Any optimal binary one-erasure bank has length r+1 and every r of its columns form a basis. Normalize any such basis to I_r. The remaining retained column is all ones: a zero coefficient would make the r columns obtained by deleting that identity vector dependent. Thus every row signature has a one in the retained auxiliary position. To survive deletion of that auxiliary and one identity column, each row needs another one. Also, deletion of two identity columns requires their signatures to be distinct. There are exactly 2^(m−1)−1 available signatures, so the lower bound is m≥1+ceil(log2(r+1)). Taking these signatures in the Boolean identity chart attains the bound by the same unit-minor proof.

Set b=ceil(log2(r+1)). The unrestricted number of auxiliary columns is b if r≤2^b−b−1, and b+1 otherwise. Preserving the original bank therefore costs precisely one extra column in the first range and no extra in the second. Examples: rank four needs seven names from scratch or eight when preserving five; rank five needs nine either way; rank eight needs twelve from scratch or thirteen when retaining nine. There is no integrality surcharge at two erasures: the extra cost is entirely the binary nesting constraint.

Exact replay: for every r=1,…,64, use the first admissible signatures in increasing binary order in each model and check all 115,677 pairs of named deletions by the unit-minor cases. The formulas do not claim the analogous exact bound for three or more erasures.