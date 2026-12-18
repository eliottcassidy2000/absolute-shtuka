# Exact width budget for the missing four-name overlap

The [last anchored overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/72a2681f3a544c6c1e65a7394d1438b46f055edf/abstract-concepts/witt-cube-orbit-last-overlap-sharp-width.md) first hides at width seven for four same-parity names at mutual distance at least four. There is an exact tradeoff at every width and every even target distance.

Fix four labelled binary words of width n, all same parity, at mutual distance at least 2s, s>=1. Only their six pair distances are reported. Across pairs of labelled isometry classes with those same reports, the greatest possible difference in the weight of the XOR of all four words is
```
4 min(floor(n/4), n−3s),   provided n>=3s.
```
If n<3s no such four-word configuration exists. Equivalently j units of hidden overlap are achievable exactly when n>=4j+3 max(s−j,0). Here j is a nonnegative integer.

Translate the first word to zero. Two histograms with the same proper anchored XORs differ by an alternating shift of j copies of the four even columns against the four odd columns. Their shared columns remain unchanged. Each parity bank of four columns contributes distance two to *each* pair of the four words, so the j banks use width 4j and contribute 2j. If j<s, the shared columns must therefore supply distance at least 2(s−j) to each of the six pairs. One shared binary column contributes to at most four pairs, so requires at least 3(s−j) columns by summing all six distances. If j>=s no shared columns are needed. This proves necessity, including n>=3s at j=0.

For sufficiency take the two opposite parity banks, each repeated j times, and append max(s−j,0) copies of the three-column simplex with columns 011,101,110 on the three nonanchor names. Every pair gets distance two per simplex. Pad with common zero columns to reach width n. All pair distances are even and identical, and the missing XOR weight differs by 4j. This gives the whole allowed range, not just its endpoint. Solving the piecewise-linear width inequality gives the displayed maximum.

At separation four this means width 7 allows precisely one unit of ambiguity; width 8 already allows two units, and thereafter the maximal gap is 4 floor(n/4). At fixed width n the ambiguity is largest when the common part uses distance-efficient balanced cuts. This is an exact labelled cube statement and not a claim about equivalence under tournament vertex relabelling or arithmetic descent.
